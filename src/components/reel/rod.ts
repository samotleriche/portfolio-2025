import { Quaternion, Vector3 } from "three";

/**
 * The ribbon is treated as an elastic rod: instead of storing where each point
 * is, we store how much the ribbon turns at each point along its length.
 * Integrating those turns outward from one frame gives the shape. Fading the
 * turns to zero straightens it without ever stretching a frame.
 */

const SAMPLES = 1600;

/** Rounded frame proportions of the recordings, plus the gap between frames. */
export const FRAME = 1280 / 700;
export const GAP = 0.05;
export const PITCH = FRAME + GAP;

export type Knot = {
  length: number;
  /** Turn per unit length, in the ribbon's own axes. */
  turn: Float32Array;
  position: Float32Array;
  rotation: Float32Array;
};

type Curve = (t: number, out: Vector3) => Vector3;

/** A closed path that passes in front of and behind z = 0, where the name sits. */
export function weave(wide: boolean): Curve {
  return (t, out) => {
    const long = 2.9 * Math.sin(t) + 0.12 * Math.sin(3 * t);
    const short = 1.3 * Math.sin(2 * t + 0.35) + 0.3 * Math.cos(t);
    const depth = 0.85 * Math.cos(3 * t + 0.5);
    return wide ? out.set(long, short, depth) : out.set(short * 0.95, -long, depth);
  };
}

/** Samples a closed curve evenly and scales it to an exact length. */
export function tieKnot(curve: Curve, length: number, lean: number): Knot {
  const fine = SAMPLES * 6;
  const point = new Vector3();
  const previous = curve(0, new Vector3());
  const travelled = new Float32Array(fine + 1);
  for (let i = 1; i <= fine; i++) {
    curve((i / fine) * Math.PI * 2, point);
    travelled[i] = travelled[i - 1] + point.distanceTo(previous);
    previous.copy(point);
  }
  const total = travelled[fine];
  const scale = length / total;

  const points: Vector3[] = [];
  for (let i = 0, j = 0; i < SAMPLES; i++) {
    const target = (i / SAMPLES) * total;
    while (travelled[j + 1] < target) j++;
    const span = travelled[j + 1] - travelled[j];
    const t = (j + (target - travelled[j]) / span) / fine;
    points.push(curve(t * Math.PI * 2, new Vector3()).multiplyScalar(scale));
  }

  const tangents = points.map((_, i) =>
    points[(i + 1) % SAMPLES]
      .clone()
      .sub(points[(i + SAMPLES - 1) % SAMPLES])
      .normalize()
  );

  // Carry a normal around the loop without adding twist, then spread whatever
  // is left over evenly so the ends meet.
  const normals = [new Vector3(0, 0, 1)];
  normals[0].addScaledVector(tangents[0], -normals[0].dot(tangents[0])).normalize();
  const swing = new Quaternion();
  for (let i = 1; i <= SAMPLES; i++) {
    swing.setFromUnitVectors(tangents[i - 1], tangents[i % SAMPLES]);
    normals.push(normals[i - 1].clone().applyQuaternion(swing));
  }
  const side = new Vector3().crossVectors(tangents[0], normals[0]);
  const leftover = Math.atan2(
    normals[SAMPLES].dot(side),
    normals[SAMPLES].dot(normals[0])
  );

  const position = new Float32Array(SAMPLES * 3);
  const rotation = new Float32Array(SAMPLES * 4);
  const turn = new Float32Array(SAMPLES * 3);
  const rotations: Quaternion[] = [];
  const width = new Vector3();
  const normal = new Vector3();
  const q = new Quaternion();
  for (let i = 0; i < SAMPLES; i++) {
    const angle = lean - (leftover * i) / SAMPLES;
    normal.copy(normals[i]).applyQuaternion(q.setFromAxisAngle(tangents[i], angle));
    width.crossVectors(normal, tangents[i]);
    rotations.push(fromAxes(tangents[i], width, normal));
    if (i && rotations[i].dot(rotations[i - 1]) < 0) negate(rotations[i]);
    points[i].toArray(position, i * 3);
    rotations[i].toArray(rotation, i * 4);
  }
  const step = length / SAMPLES;
  for (let i = 0; i < SAMPLES; i++) {
    q.copy(rotations[i]).invert().multiply(rotations[(i + 1) % SAMPLES]);
    if (q.w < 0) negate(q);
    const k = 2 / step;
    turn[i * 3] = q.x * k;
    turn[i * 3 + 1] = q.y * k;
    turn[i * 3 + 2] = q.z * k;
  }
  return { length, turn, position, rotation };
}

function negate(q: Quaternion) {
  q.set(-q.x, -q.y, -q.z, -q.w);
}

function fromAxes(x: Vector3, y: Vector3, z: Vector3) {
  const trace = x.x + y.y + z.z;
  const q = new Quaternion();
  if (trace > 0) {
    const s = 0.5 / Math.sqrt(trace + 1);
    return q.set((y.z - z.y) * s, (z.x - x.z) * s, (x.y - y.x) * s, 0.25 / s);
  }
  if (x.x > y.y && x.x > z.z) {
    const s = 2 * Math.sqrt(1 + x.x - y.y - z.z);
    return q.set(0.25 * s, (y.x + x.y) / s, (z.x + x.z) / s, (y.z - z.y) / s);
  }
  if (y.y > z.z) {
    const s = 2 * Math.sqrt(1 + y.y - x.x - z.z);
    return q.set((y.x + x.y) / s, 0.25 * s, (z.y + y.z) / s, (z.x - x.z) / s);
  }
  const s = 2 * Math.sqrt(1 + z.z - x.x - y.y);
  return q.set((z.x + x.z) / s, (z.y + y.z) / s, 0.25 * s, (x.y - y.x) / s);
}

const wrap = (value: number, size: number) => ((value % size) + size) % size;

/** Where the knot is, and which way the ribbon faces, at a distance along it. */
export function poseOnKnot(knot: Knot, at: number, p: Vector3, q: Quaternion) {
  const f = (wrap(at, knot.length) / knot.length) * SAMPLES;
  const i = Math.floor(f) % SAMPLES;
  p.fromArray(knot.position, i * 3);
  q.fromArray(knot.rotation, i * 4);
  const j = (i + 1) % SAMPLES;
  const k = f - Math.floor(f);
  p.lerp(scratchP.fromArray(knot.position, j * 3), k);
  q.slerp(scratchQ.fromArray(knot.rotation, j * 4), k);
}
const scratchP = new Vector3();
const scratchQ = new Quaternion();

const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (v: number) => {
  const t = clamp(v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export type Shape = {
  /** Distance along the ribbon that stays put, usually the frame in front. */
  focus: number;
  /** 0 is tied, 1 is unwound. */
  unwound: number;
  /** How far the film has run through the knot. */
  run: number;
  /** Scroll speed. Makes the loose ribbon flutter. */
  flutter: number;
  time: number;
};

/**
 * Integrates the ribbon outward from the focus, writing position (xyz) then
 * rotation (xyzw) rows, ready for a two-row float texture.
 */
export function layRibbon(knot: Knot, shape: Shape, steps: number, out: Float32Array) {
  const ds = knot.length / steps;
  const row = (steps + 1) * 4;
  const { focus, unwound, run, flutter, time } = shape;

  const walk = (direction: 1 | -1) => {
    let px = 0, py = 0, pz = 0;
    let qx = 0, qy = 0, qz = 0, qw = 1;
    let s = focus;
    let i = direction > 0 ? Math.ceil(focus / ds) : Math.ceil(focus / ds) - 1;
    for (; i >= 0 && i <= steps; i += direction) {
      const next = i * ds;
      const h = next - s;
      const mid = s + h / 2;
      const away = Math.abs(mid - focus) / PITCH;

      // Unwinding starts at the frame in front and works outward.
      const loose = smooth(unwound * 1.7 - (away / 10) * 0.7);
      const f = Math.floor((wrap(mid + run, knot.length) / knot.length) * SAMPLES) % SAMPLES;
      const tight = 1 - loose;
      const coil = 0.12 + 0.3 * smooth((away - 0.5) / 1.5) - 0.34 * smooth((away - 2) / 3);
      const open = smooth((away - 0.42) / 0.5);
      const wave = Math.sin(mid * 0.9 - time * 2.2);
      const rx = (knot.turn[f * 3] * tight + loose * open * flutter * 0.5 * wave) * h * 0.5;
      const ry = (knot.turn[f * 3 + 1] * tight + loose * open * coil) * h * 0.5;
      const rz = (knot.turn[f * 3 + 2] * tight + loose * open * 0.03 * wave) * h * 0.5;

      // Half the turn, step forward along the ribbon, then the other half.
      for (let half = 0; half < 2; half++) {
        const x = rx * 0.5, y = ry * 0.5, z = rz * 0.5;
        const nx = qx + (qw * x + qy * z - qz * y);
        const ny = qy + (qw * y + qz * x - qx * z);
        const nz = qz + (qw * z + qx * y - qy * x);
        const nw = qw - (qx * x + qy * y + qz * z);
        const n = 1 / Math.hypot(nx, ny, nz, nw);
        qx = nx * n; qy = ny * n; qz = nz * n; qw = nw * n;
        if (half === 0) {
          px += h * (1 - 2 * (qy * qy + qz * qz));
          py += h * 2 * (qx * qy + qw * qz);
          pz += h * 2 * (qx * qz - qw * qy);
        }
      }
      const o = i * 4;
      out[o] = px; out[o + 1] = py; out[o + 2] = pz;
      out[row + o] = qx; out[row + o + 1] = qy; out[row + o + 2] = qz; out[row + o + 3] = qw;
      s = next;
    }
  };
  walk(1);
  walk(-1);
}
