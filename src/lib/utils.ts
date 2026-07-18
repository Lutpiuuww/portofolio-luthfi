// Simple class name utility - no external dependencies

type ClassValue = string | number | boolean | undefined | null | ClassValue[];

function toVal(mix: ClassValue): string {
  if (typeof mix === "string") return mix;
  if (typeof mix === "number") return String(mix);
  if (Array.isArray(mix)) {
    let str = "";
    for (const item of mix) {
      const val = toVal(item);
      if (val) str += (str ? " " : "") + val;
    }
    return str;
  }
  return "";
}

export function cn(...inputs: ClassValue[]): string {
  let str = "";
  for (const input of inputs) {
    const val = toVal(input);
    if (val) str += (str ? " " : "") + val;
  }
  return str;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
