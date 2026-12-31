/**
 * Draws a DOM heading into a canvas, letter by letter, exactly where the
 * browser laid it out. The heading stays in the page for selection, search and
 * screen readers. Only its paint is swapped, so the ribbon can pass through it.
 */
export function drawHeading(element: HTMLElement, ratio: number) {
  const box = element.getBoundingClientRect();
  const width = Math.max(1, box.width);
  const height = Math.max(1, box.height);
  const image = document.createElement("canvas");
  image.width = Math.ceil(width * ratio);
  image.height = Math.ceil(height * ratio);
  const ctx = image.getContext("2d")!;
  ctx.scale(image.width / width, image.height / height);
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "alphabetic";

  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const style = getComputedStyle(node.parentElement!);
    ctx.font = `${style.fontWeight} ${stretchName(style.fontStretch)} ${style.fontSize} ${style.fontFamily}`;
    const metrics = ctx.measureText("H");
    const text = node.textContent ?? "";
    for (let i = 0; i < text.length; i++) {
      if (!text[i].trim()) continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const letter = range.getBoundingClientRect();
      const content = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
      const baseline = letter.top - box.top + (letter.height - content) / 2 + metrics.fontBoundingBoxAscent;
      const glyph = style.textTransform === "uppercase" ? text[i].toUpperCase() : text[i];
      ctx.fillText(glyph, letter.left - box.left, baseline);
    }
  }
  return { image, width, height };
}

/** Canvas takes width as a keyword, so headings use widths that have one. */
const widths: Record<string, string> = {
  "50%": "ultra-condensed",
  "62.5%": "extra-condensed",
  "75%": "condensed",
  "87.5%": "semi-condensed",
  "100%": "normal",
  "112.5%": "semi-expanded",
  "125%": "expanded",
  "150%": "extra-expanded",
};

function stretchName(value: string) {
  return widths[value] ?? "normal";
}
