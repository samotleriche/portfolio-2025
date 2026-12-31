import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, DataTexture, DoubleSide,
  FloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, PerspectiveCamera,
  PlaneGeometry, Quaternion, RGBAFormat, Scene, ShaderMaterial, Texture,
  TextureLoader, Vector3, VideoTexture, WebGLRenderer,
} from "three";
import type { Project } from "@/lib/site";
import { FRAME, GAP, PITCH, layRibbon, poseOnKnot, smooth, tieKnot, weave, type Knot } from "./rod";
import { drawHeading } from "./type";

export type Ground = number | "house" | "theme";

type Parts = {
  canvas: HTMLCanvasElement;
  /** The section with the name. */
  hero: HTMLElement;
  /** The tall section whose scroll drives the showcase. */
  stage: HTMLElement;
  /** The closing section, where the ribbon ties itself back up. */
  close: HTMLElement;
};

type Options = {
  projects: readonly Project[];
  /** How many frames get their own stop. */
  stops: number;
  onGround: (ground: Ground) => void;
  isPaused: () => boolean;
};

const SEGMENTS = 36;
const THICK = 0.012;

const ribbonVertex = /* glsl */ `
  uniform sampler2D uRod;
  uniform float uStart;
  uniform float uStep;
  attribute vec3 face;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vFace;
  varying float vAlong;
  varying float vDepth;

  vec3 turn(vec4 q, vec3 v) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
  }

  void main() {
    float s = uStart + position.x * ${FRAME.toFixed(5)};
    float f = s / uStep;
    int i = int(floor(f));
    float k = fract(f);
    vec3 p = mix(texelFetch(uRod, ivec2(i, 0), 0).xyz, texelFetch(uRod, ivec2(i + 1, 0), 0).xyz, k);
    vec4 a = texelFetch(uRod, ivec2(i, 1), 0);
    vec4 b = texelFetch(uRod, ivec2(i + 1, 1), 0);
    vec4 q = normalize(mix(a, dot(a, b) < 0.0 ? -b : b, k));
    vec4 view = modelViewMatrix * vec4(p + turn(q, vec3(0.0, position.y, position.z)), 1.0);
    vNormal = normalize(normalMatrix * turn(q, face));
    vFace = face;
    vUv = uv;
    vAlong = s;
    vDepth = view.z;
    gl_Position = projectionMatrix * view;
  }
`;

const ribbonFragment = /* glsl */ `
  uniform sampler2D uFront;
  uniform sampler2D uBack;
  uniform vec3 uGround;
  uniform float uReveal;
  uniform float uFocus;
  uniform float uReach;
  uniform float uRelief;
  uniform float uDistance;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vFace;
  varying float vAlong;
  varying float vDepth;

  void main() {
    if (vAlong > uReveal || abs(vAlong - uFocus) > uReach) discard;
    vec3 n = normalize(vNormal);
    vec3 color;
    if (vFace.z > 0.5) color = texture2D(uFront, vUv).rgb;
    else if (vFace.z < -0.5) color = texture2D(uBack, vec2(1.0 - vUv.x, vUv.y)).rgb;
    else color = uGround * 0.55;

    // A frame that faces you head on keeps its true colour. Only turned
    // surfaces pick up shade and sheen.
    float facing = abs(n.z);
    float shade = mix(0.62, 1.0, smoothstep(0.0, 0.8, facing));
    vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
    float sheen = pow(max(0.0, dot(r, normalize(vec3(-0.45, 0.75, 0.35)))), 14.0);
    float far = smoothstep(0.0, uDistance, -vDepth - uDistance * 3.5);
    color = color * mix(1.0, shade, uRelief) + sheen * 0.34 * uRelief;
    color *= 1.0 - 0.45 * far * uRelief;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const typeVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const typeFragment = /* glsl */ `
  uniform sampler2D uMask;
  uniform vec3 uInk;
  varying vec2 vUv;
  void main() {
    float a = texture2D(uMask, vUv).a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(uInk, a);
  }
`;

/** One frame of film: front, back, and two thin edges. */
function frameGeometry() {
  const position: number[] = [];
  const uv: number[] = [];
  const face: number[] = [];
  const index: number[] = [];
  const sides = [
    { a: [-0.5, THICK], b: [0.5, THICK], n: [0, 0, 1] },
    { a: [0.5, -THICK], b: [-0.5, -THICK], n: [0, 0, -1] },
    { a: [0.5, THICK], b: [0.5, -THICK], n: [0, 1, 0] },
    { a: [-0.5, -THICK], b: [-0.5, THICK], n: [0, -1, 0] },
  ];
  for (const { a, b, n } of sides) {
    const base = position.length / 3;
    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS;
      for (const [y, z] of [a, b]) {
        position.push(u, y, z);
        uv.push(u, y + 0.5);
        face.push(...n);
      }
      if (i < SEGMENTS) {
        const o = base + i * 2;
        index.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  geometry.setAttribute("face", new BufferAttribute(new Float32Array(face), 3));
  geometry.setIndex(index);
  return geometry;
}

/** The back of the film carries the project's name in its own colours. */
function backTexture(project: Project, family: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 560;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = project.ground;
  ctx.fillRect(0, 0, 1024, 560);
  ctx.fillStyle = project.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const name = project.name.toUpperCase();
  ctx.font = `900 ultra-condensed 100px ${family}`;
  const size = Math.min(620, (900 / ctx.measureText(name).width) * 100);
  ctx.font = `900 ultra-condensed ${size}px ${family}`;
  const box = ctx.measureText(name);
  ctx.translate(512, 280);
  ctx.scale(1, Math.min(1.5, 440 / box.actualBoundingBoxAscent));
  ctx.fillText(name, 0, box.actualBoundingBoxAscent / 2);
  return new CanvasTexture(canvas);
}

function mipmapped<T extends Texture>(texture: T, renderer: WebGLRenderer) {
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return texture;
}

export function mountReel(parts: Parts, options: Options) {
  const { canvas, hero, stage, close } = parts;
  const { projects, stops, onGround, isPaused } = options;
  const heroTitle = hero.querySelector<HTMLElement>("[data-type]")!;
  const closeTitle = close.querySelector<HTMLElement>("[data-type]")!;

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 10, 20000);
  const loader = new TextureLoader();
  const family = getComputedStyle(heroTitle).fontFamily;

  const count = projects.length;
  const length = count * PITCH;
  const steps = count * 40;
  const rodData = new Float32Array((steps + 1) * 2 * 4);
  const rod = new DataTexture(rodData, steps + 1, 2, RGBAFormat, FloatType);

  const shared = {
    uRod: { value: rod },
    uStep: { value: length / steps },
    uReveal: { value: 0 },
    uRelief: { value: 1 },
    uFocus: { value: 0 },
    uReach: { value: 1 },
    uDistance: { value: 1000 },
  };
  const geometry = frameGeometry();
  const ribbon = new Mesh();
  ribbon.frustumCulled = false;
  const frames = projects.map((project, i) => {
    // The printed back stands in on the front until the picture arrives.
    const back = mipmapped(backTexture(project, family), renderer);
    const poster = mipmapped(
      loader.load(project.poster!, () => {
        if (material.uniforms.uFront.value === back) material.uniforms.uFront.value = poster;
      }),
      renderer
    );
    const material: ShaderMaterial = new ShaderMaterial({
      vertexShader: ribbonVertex,
      fragmentShader: ribbonFragment,
      side: DoubleSide,
      uniforms: {
        ...shared,
        uStart: { value: i * PITCH + GAP / 2 },
        uFront: { value: back as Texture },
        uBack: { value: back },
        uGround: { value: new Color().setStyle(project.ground, "") },
      },
    });
    const mesh = new Mesh(geometry, material);
    mesh.frustumCulled = false;
    ribbon.add(mesh);
    return { project, material, poster, video: undefined as HTMLVideoElement | undefined, film: undefined as VideoTexture | undefined };
  });
  ribbon.geometry.dispose();
  scene.add(ribbon);

  const headings = [heroTitle, closeTitle].map((element) => {
    const uniforms = { uMask: { value: null as Texture | null }, uInk: { value: new Color() } };
    const mesh = new Mesh(
      new PlaneGeometry(1, 1),
      new ShaderMaterial({
        vertexShader: typeVertex, fragmentShader: typeFragment,
        uniforms, transparent: true, depthWrite: false,
      })
    );
    // Drawn after the ribbon, so depth testing decides which strands pass in
    // front of each letter.
    mesh.renderOrder = 1;
    scene.add(mesh);
    return { element, mesh, uniforms };
  });

  let vw = 1, vh = 1, distance = 1;
  let knot: Knot;
  let wide: boolean | undefined;
  const layout = { stageTop: 0, step: 1, heroMid: 0, closeTop: 0, closeMid: 0, closeHeight: 0 };

  function measure() {
    vw = canvas.clientWidth;
    vh = canvas.clientHeight;
    distance = vh / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.aspect = vw / vh;
    camera.position.z = distance;
    camera.near = distance * 0.05;
    camera.far = distance * 6;
    camera.updateProjectionMatrix();
    shared.uDistance.value = distance * 0.3;
    renderer.setPixelRatio(Math.min(devicePixelRatio, vw < 700 ? 2 : 1.75));
    renderer.setSize(vw, vh, false);

    const isWide = vw > vh;
    if (isWide !== wide) {
      wide = isWide;
      knot = tieKnot(weave(isWide), length, LEAN);
    }
    const y = scrollY;
    const top = (element: Element) => element.getBoundingClientRect().top + y;
    layout.stageTop = top(stage);
    layout.step = Math.max(1, (stage.offsetHeight - vh) / Math.max(1, stops - 1));
    const title = heroTitle.getBoundingClientRect();
    layout.heroMid = title.top + y + title.height / 2;
    const closing = closeTitle.getBoundingClientRect();
    layout.closeTop = top(close);
    layout.closeMid = closing.top + y + closing.height / 2;
    layout.closeHeight = close.offsetHeight;

    for (const heading of headings) {
      heading.uniforms.uMask.value?.dispose();
      const { image, width, height } = drawHeading(heading.element, renderer.getPixelRatio());
      const texture = new CanvasTexture(image);
      texture.minFilter = LinearFilter;
      texture.generateMipmaps = false;
      heading.uniforms.uMask.value = texture;
      heading.mesh.scale.set(width, height, 1);
    }
  }

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const drag = { active: false, x: 0, y: 0, vx: 0, vy: 0 };
  let shown = scrollY;
  let speed = 0;
  // Opens with the saturated featured work crossing in front of the name.
  let run = 6 * PITCH;
  let clock = 0;
  let born = 0;
  let last = 0;
  let ground: Ground | undefined;
  let handle = 0;

  const anchorP = new Vector3();
  const anchorQ = new Quaternion();
  const view = new Quaternion();
  const spin = new Quaternion();
  const still = new Quaternion();
  const AXIS_X = new Vector3(1, 0, 0);
  const AXIS_Y = new Vector3(0, 1, 0);

  function film(active: Set<number>) {
    frames.forEach((frame, i) => {
      if (!active.has(i) || isPaused()) {
        frame.video?.pause();
        return;
      }
      if (!frame.video) {
        const video = document.createElement("video");
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.src = frame.project.video!;
        video.addEventListener("playing", () => {
          frame.film ??= mipmapped(new VideoTexture(video), renderer);
          frame.material.uniforms.uFront.value = frame.film;
        }, { once: true });
        frame.video = video;
      }
      if (frame.video.paused) frame.video.play().catch(() => {});
    });
  }

  function setGround(next: Ground) {
    if (next === ground) return;
    ground = next;
    onGround(next);
  }

  function render(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const paused = isPaused();
    if (!paused) clock += dt;
    born += dt;

    const y = scrollY;
    const before = shown;
    shown += (y - shown) * (1 - Math.exp(-dt * 10));
    speed += ((shown - before) / dt / vh - speed) * (1 - Math.exp(-dt * 6));

    const closing = y + vh * 0.5 > layout.closeTop;
    const stageEnd = layout.stageTop + layout.step * (stops - 1);
    const past = shown > stageEnd + vh * 0.8 && !closing;
    canvas.style.visibility = past ? "hidden" : "visible";

    const raw = (shown - layout.stageTop) / layout.step;
    const stop = Math.min(stops - 1, Math.max(0, raw));
    // Rest on each frame, then travel to the next.
    const whole = Math.floor(stop);
    const at = whole + smooth((stop - whole - 0.18) / 0.64);
    const near = Math.round(at);

    if (closing) setGround("house");
    else if (y + vh * 0.42 < layout.stageTop) setGround("house");
    else if (y > stageEnd + vh * 0.55) setGround("theme");
    else setGround(near);

    if (past) return film(new Set());

    const unwind = closing ? 0 : Math.min(1, Math.max(0, shown / layout.stageTop));
    const e = smooth(unwind * 1.05);
    if (!paused) run += dt * (0.14 + 2.4 * Math.exp(-born * 1.6)) * (1 - Math.min(1, unwind * 3));

    const intro = 1 - Math.pow(1 - Math.min(1, born / 2.4), 3);
    shared.uReveal.value = paused ? length + 1 : intro * (length + 1);
    const focus = (closing ? 0.5 : at + 0.5) * PITCH;
    // Once it is flat, only the frames beside the current one are needed.
    shared.uFocus.value = focus;
    shared.uReach.value = length + (2.1 * PITCH - length) * smooth((unwind - 0.55) / 0.45);
    layRibbon(knot, { focus, unwound: unwind, run, flutter: Math.max(-1, Math.min(1, speed * 0.35)), time: clock }, steps, rodData);
    rod.needsUpdate = true;

    pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 5));
    pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 5));
    if (!drag.active) {
      const settle = Math.exp(-dt * 1.4);
      drag.vx *= settle;
      drag.vy *= settle;
    }

    // Tied: hang the ribbon on the knot, tilted toward the pointer.
    const full = wide ? Math.min(vw * 0.128, vh * 0.22) : Math.min(vw * 0.255, vh * 0.13);
    const span = closing ? full * 0.8 : full;
    poseOnKnot(knot, focus + run, anchorP, anchorQ);
    view.setFromAxisAngle(AXIS_Y, drag.vx + pointer.x * 0.28 + Math.sin(clock * 0.31) * 0.12);
    spin.setFromAxisAngle(AXIS_X, drag.vy + pointer.y * 0.2 + Math.cos(clock * 0.27) * 0.08);
    view.multiply(spin);
    anchorP.applyQuaternion(view).multiplyScalar(span);
    anchorQ.premultiply(view);
    const middle = closing ? layout.closeMid : layout.heroMid;
    anchorP.y += vh / 2 - (middle - (closing ? y : shown * 0.35));

    // Unwound: the frame in front is flat, centred, and at true colour.
    const box = frameBox(vw, vh);
    const size = span + (box.height - span) * e;
    const leaving = closing ? 0 : Math.max(0, shown - stageEnd) * 1.35;
    ribbon.position.set(
      anchorP.x * (1 - e),
      anchorP.y * (1 - e) + (vh / 2 - box.top - box.height / 2) * e + leaving,
      anchorP.z * (1 - e)
    );
    still.setFromAxisAngle(AXIS_Y, pointer.x * 0.05).multiply(spin.setFromAxisAngle(AXIS_X, pointer.y * 0.035));
    ribbon.quaternion.copy(anchorQ).slerp(still, e);
    ribbon.scale.setScalar(size);

    for (const { element, mesh, uniforms } of headings) {
      const rect = element.getBoundingClientRect();
      mesh.visible = rect.bottom > -vh * 0.2 && rect.top < vh * 1.2;
      if (!mesh.visible) continue;
      mesh.position.set(rect.left + rect.width / 2 - vw / 2, vh / 2 - rect.top - rect.height / 2, 0);
      const ink = getComputedStyle(element).getPropertyValue("--ink");
      uniforms.uInk.value.setStyle(ink.trim() || "#fff", "");
    }

    film(new Set(unwind < 0.5 ? [0, 2] : [near, Math.min(count - 1, near + 1)]));
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    render(now);
    handle = requestAnimationFrame(tick);
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      pointer.tx = (event.clientX / vw) * 2 - 1;
      pointer.ty = (event.clientY / vh) * 2 - 1;
    }
    if (!drag.active) return;
    drag.vx += (event.clientX - drag.x) * 0.006;
    if (event.pointerType === "mouse") drag.vy += (event.clientY - drag.y) * 0.004;
    drag.x = event.clientX;
    drag.y = event.clientY;
  };
  const onDown = (event: PointerEvent) => {
    if ((event.target as Element).closest("a, button, input, textarea")) return;
    drag.active = true;
    drag.x = event.clientX;
    drag.y = event.clientY;
  };
  const onUp = () => { drag.active = false; };
  addEventListener("pointermove", onPointer, { passive: true });
  hero.addEventListener("pointerdown", onDown);
  addEventListener("pointerup", onUp);
  addEventListener("pointercancel", onUp);

  const resize = new ResizeObserver(measure);
  resize.observe(document.body);
  resize.observe(canvas);
  measure();
  handle = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(handle);
    resize.disconnect();
    removeEventListener("pointermove", onPointer);
    hero.removeEventListener("pointerdown", onDown);
    removeEventListener("pointerup", onUp);
    removeEventListener("pointercancel", onUp);
    for (const { video, film: texture, poster, material } of frames) {
      video?.pause();
      video?.removeAttribute("src");
      texture?.dispose();
      poster.dispose();
      material.uniforms.uBack.value.dispose();
      material.dispose();
    }
    for (const { mesh, uniforms } of headings) {
      uniforms.uMask.value?.dispose();
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    geometry.dispose();
    rod.dispose();
    renderer.dispose();
  };
}

/** How far the ribbon leans toward the viewer while it is tied. */
const LEAN = -0.4;

/**
 * Where the front frame rests. The project page lays its film out with the same
 * numbers in CSS (.film-box), so opening a project keeps the picture in place.
 */
export function frameBox(vw: number, vh: number) {
  const width = vw > vh ? Math.min(vw * 0.64, vh * 0.54 * FRAME) : Math.min(vw * 0.88, vh * 0.5 * FRAME);
  const height = width / FRAME;
  return { width, height, top: vw > vh ? vh * 0.115 : vh * 0.2 };
}
