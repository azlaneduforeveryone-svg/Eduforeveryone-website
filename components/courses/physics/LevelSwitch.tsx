"use client";
// Three-way switch: O Level 5054 / IGCSE Core / IGCSE Extended.
import { PHYSICS_LEVELS, type PhysicsLevel } from "@/lib/courses/physicsSyllabus";

export default function LevelSwitch({
  level,
  onChange,
  className = "",
}: {
  level: PhysicsLevel;
  onChange: (l: PhysicsLevel) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <p id="physics-level-label" className="text-xs font-bold uppercase tracking-wider text-efe-muted mb-2">
        I am studying
      </p>
      <div role="radiogroup" aria-labelledby="physics-level-label" className="flex flex-wrap gap-2">
        {PHYSICS_LEVELS.map((l) => {
          const active = l.id === level;
          return (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(l.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                active
                  ? "bg-efe-accent text-white border-efe-accent"
                  : "bg-efe-surface text-efe-fg border-efe-line hover:border-efe-accent"
              }`}
            >
              {l.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}
