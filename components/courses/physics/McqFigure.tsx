import { imageSize } from "@/lib/courses/imageSize";

// The figure for a diagram-based Physics practice question (graph, diagram or circuit symbols).
export default function McqFigure({ figure }: { figure?: { src: string; alt: string } }) {
  if (!figure) return null;
  return (
    <figure className="rounded-xl border border-efe-line bg-white p-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={figure.src} alt={figure.alt} {...imageSize(figure.src)} loading="lazy" className="w-full h-auto max-h-[420px] object-contain mx-auto" />
    </figure>
  );
}
