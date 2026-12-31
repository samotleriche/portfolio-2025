const categoryLabels: Record<string, string> = {
  software: "Software",
  finance: "Finance",
  misc: "Notes",
  technology: "Technology",
  design: "Design",
  personal: "Personal",
};

export function formatCategory(category: string) {
  return categoryLabels[category] ?? category;
}

export function formatDate(iso: string) {
  const date = new Date(`${iso.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Long names are set narrow and short names wide, so each fills its line.
 * Names over ten letters break in two, so their longer half sets the width.
 */
export function nameWidth(name: string) {
  const longestWord = Math.max(...name.split(" ").map((word) => word.length));
  const letters =
    name.length > 10 ? Math.max(longestWord, Math.ceil(name.length / 2)) : name.length;
  const width = Math.round(Math.min(140, Math.max(50, 815 / letters)));
  return { "--wdth": `${width}%` } as React.CSSProperties;
}
