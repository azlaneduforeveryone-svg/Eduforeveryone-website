import sizes from "./imageSizes.json";

/** Width and height for a course diagram, or nothing if it is not listed yet. */
export function imageSize(src: string): { width?: number; height?: number } {
  const s = (sizes as unknown as Record<string, [number, number] | undefined>)[src];
  return s ? { width: s[0], height: s[1] } : {};
}
