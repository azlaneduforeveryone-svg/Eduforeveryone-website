"use client";
// The student's chosen syllabus (O Level 5054, IGCSE Core or IGCSE Extended),
// remembered in this browser. Shared by the Physics hub and topic pages.
import { useCallback, useEffect, useState } from "react";
import type { PhysicsLevel } from "./physicsSyllabus";

const KEY = "efe-physics-level";
const EVENT = "efe-physics-level-change";

function read(): PhysicsLevel {
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === "olevel" || v === "core" || v === "extended") return v;
  } catch {
    // storage blocked: fall back to the default
  }
  return "olevel";
}

export function usePhysicsLevel(): [PhysicsLevel, (l: PhysicsLevel) => void] {
  const [level, setLevelState] = useState<PhysicsLevel>("olevel");

  useEffect(() => {
    setLevelState(read());
    const sync = () => setLevelState(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setLevel = useCallback((l: PhysicsLevel) => {
    setLevelState(l);
    try {
      window.localStorage.setItem(KEY, l);
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return [level, setLevel];
}
