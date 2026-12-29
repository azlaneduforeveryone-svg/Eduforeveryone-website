// Cambridge Physics: O Level 5054 and IGCSE 0625 in one course.
// Topic numbers and titles follow the official IGCSE 0625 subject content (2026 to 2028).
// The O Level 5054 number is shown when a student picks O Level. One topic (4.6 Uses of
// an oscilloscope) is in O Level only. Sources: 5054 syllabus 2026 to 2028 and
// 0625 syllabus 2026 to 2028 (2029 versions have the same content).
// Independent material: not produced or endorsed by Cambridge University Press & Assessment.
//
// Client-safe: metadata only. Notes, revision data and MCQs live in separate
// server-only files so they never land in a client bundle.

/** Which syllabus a student follows. */
import { attachTopicVideos } from "./topicVideos";

export type PhysicsLevel = "olevel" | "core" | "extended";

export const PHYSICS_LEVELS: { id: PhysicsLevel; label: string; short: string; code: string }[] = [
  { id: "olevel", label: "O Level Physics (5054)", short: "O Level 5054", code: "5054" },
  { id: "core", label: "IGCSE Physics Core (0625)", short: "IGCSE Core", code: "0625" },
  { id: "extended", label: "IGCSE Physics Extended (0625)", short: "IGCSE Extended", code: "0625" },
];

export interface PhysicsTopicMeta {
  /** IGCSE 0625 number, e.g. "1.5.2" (O Level only topics use their O Level number). Data key. */
  topic: string;
  /** URL slug from the title, e.g. "turning-effect-of-forces". */
  slug: string;
  /** Storage and Firestore doc id, e.g. "p0625-1.5.2". */
  topicId: string;
  section: number;
  topicTitle: string;
  /** O Level 5054 number(s), or null if the topic is not in O Level. */
  oLevel: string | null;
  /**
   * IGCSE 0625: "core" = all Core (no Supplement statements), "part" = Core with some
   * Supplement content, "extended" = Supplement only, "none" = not in IGCSE (O Level only).
   */
  igcse: "core" | "part" | "extended" | "none";
  videoId?: string;
}

export interface PhysicsSectionMeta {
  number: number;
  title: string;
  description: string;
  topics: PhysicsTopicMeta[];
}

const t = (
  topic: string,
  section: number,
  topicTitle: string,
  slug: string,
  oLevel: string | null,
  igcse: PhysicsTopicMeta["igcse"]
): PhysicsTopicMeta => ({ topic, slug, topicId: `p0625-${topic}`, section, topicTitle, oLevel, igcse });

export const PHYSICS_SECTIONS: PhysicsSectionMeta[] = [
  { number: 1, title: "Motion, forces and energy", description: "Measurement, motion, mass and weight, density, forces, momentum, energy, work, power and pressure.", topics: [
    t("1.1", 1, "Physical quantities and measurement techniques", "physical-quantities-and-measurement", "1.1", "part"),
    t("1.2", 1, "Motion", "motion", "1.2", "part"),
    t("1.3", 1, "Mass and weight", "mass-and-weight", "1.3", "part"),
    t("1.4", 1, "Density", "density", "1.4", "part"),
    t("1.5.1", 1, "Effects of forces", "effects-of-forces", "1.5.1 to 1.5.4", "part"),
    t("1.5.2", 1, "Turning effect of forces", "turning-effect-of-forces", "1.5.5", "part"),
    t("1.5.3", 1, "Centre of gravity", "centre-of-gravity", "1.5.6", "core"),
    t("1.6", 1, "Momentum", "momentum", "1.6", "extended"),
    t("1.7.1", 1, "Energy", "energy", "1.7.1", "part"),
    t("1.7.2", 1, "Work", "work", "1.7.2", "core"),
    t("1.7.3", 1, "Energy resources", "energy-resources", "1.7.3 and 1.7.4", "part"),
    t("1.7.4", 1, "Power", "power", "1.7.5", "core"),
    t("1.8", 1, "Pressure", "pressure", "1.8", "part"),
  ]},
  { number: 2, title: "Thermal physics", description: "The particle model, gases, thermal expansion, specific heat capacity, changes of state and thermal energy transfer.", topics: [
    t("2.1.1", 2, "States of matter", "states-of-matter", "2.1.1", "core"),
    t("2.1.2", 2, "Particle model", "particle-model", "2.1.2", "part"),
    t("2.1.3", 2, "Gases and the absolute scale of temperature", "gases-and-absolute-temperature", "2.1.2 and 2.2.1", "part"),
    t("2.2.1", 2, "Thermal expansion of solids, liquids and gases", "thermal-expansion", "2.2.1", "part"),
    t("2.2.2", 2, "Specific heat capacity", "specific-heat-capacity", "2.2.2", "part"),
    t("2.2.3", 2, "Melting, boiling and evaporation", "melting-boiling-and-evaporation", "2.2.3", "part"),
    t("2.3.1", 2, "Conduction", "conduction", "2.3.1", "part"),
    t("2.3.2", 2, "Convection", "convection", "2.3.2", "core"),
    t("2.3.3", 2, "Radiation", "radiation", "2.3.3", "part"),
    t("2.3.4", 2, "Consequences of thermal energy transfer", "consequences-of-thermal-energy-transfer", "2.3.4", "part"),
  ]},
  { number: 3, title: "Waves", description: "Wave properties, reflection, refraction, lenses, dispersion, the electromagnetic spectrum and sound.", topics: [
    t("3.1", 3, "General properties of waves", "general-properties-of-waves", "3.1", "part"),
    t("3.2.1", 3, "Reflection of light", "reflection-of-light", "3.2.1", "part"),
    t("3.2.2", 3, "Refraction of light", "refraction-of-light", "3.2.2", "part"),
    t("3.2.3", 3, "Thin lenses", "thin-lenses", "3.2.3", "part"),
    t("3.2.4", 3, "Dispersion of light", "dispersion-of-light", "3.2.4", "part"),
    t("3.3", 3, "Electromagnetic spectrum", "electromagnetic-spectrum", "3.3", "part"),
    t("3.4", 3, "Sound", "sound", "3.4", "part"),
  ]},
  { number: 4, title: "Electricity and magnetism", description: "Magnetism, charge, current, voltage, resistance, circuits, electrical safety and electromagnetic effects.", topics: [
    t("4.1", 4, "Simple magnetism and magnetic fields", "magnetism-and-magnetic-fields", "4.1", "part"),
    t("4.2.1", 4, "Electric charge", "electric-charge", "4.2.1", "part"),
    t("4.2.2", 4, "Electric current", "electric-current", "4.2.2", "part"),
    t("4.2.3", 4, "Electromotive force and potential difference", "emf-and-potential-difference", "4.2.3", "part"),
    t("4.2.4", 4, "Resistance", "resistance", "4.2.4", "part"),
    t("4.2.5", 4, "Electrical energy and electrical power", "electrical-energy-and-power", "4.4.1", "core"),
    t("4.3.1", 4, "Circuit diagrams and circuit components", "circuit-diagrams-and-components", "4.3.1", "part"),
    t("4.3.2", 4, "Series and parallel circuits", "series-and-parallel-circuits", "4.3.2", "part"),
    t("4.3.3", 4, "Action and use of circuit components", "action-and-use-of-circuit-components", "4.3.3", "part"),
    t("4.4", 4, "Electrical safety", "electrical-safety", "4.4.2", "core"),
    t("4.5.1", 4, "Electromagnetic induction", "electromagnetic-induction", "4.5.1", "part"),
    t("4.5.2", 4, "The a.c. generator", "ac-generator", "4.5.2", "extended"),
    t("4.5.3", 4, "Magnetic effect of a current", "magnetic-effect-of-a-current", "4.5.3", "part"),
    t("4.5.4", 4, "Force on a current-carrying conductor", "force-on-a-current-carrying-conductor", "4.5.4", "part"),
    t("4.5.5", 4, "The d.c. motor", "dc-motor", "4.5.5", "part"),
    t("4.5.6", 4, "The transformer", "transformer", "4.5.6", "part"),
    t("4.6", 4, "Uses of an oscilloscope", "uses-of-an-oscilloscope", "4.6", "none"),
  ]},
  { number: 5, title: "Nuclear physics", description: "The atom and nucleus, radioactivity, half-life, fission and fusion, and safety.", topics: [
    t("5.1.1", 5, "The atom", "the-atom", "5.1.1", "part"),
    t("5.1.2", 5, "The nucleus", "the-nucleus", "5.1.2 and 5.2.4", "part"),
    t("5.2.1", 5, "Detection of radioactivity", "detection-of-radioactivity", "5.2.1", "part"),
    t("5.2.2", 5, "The three types of nuclear emission", "three-types-of-nuclear-emission", "5.2.2", "part"),
    t("5.2.3", 5, "Radioactive decay", "radioactive-decay", "5.2.3", "part"),
    t("5.2.4", 5, "Half-life", "half-life", "5.2.5", "part"),
    t("5.2.5", 5, "Safety precautions", "radiation-safety-precautions", "5.2.6", "part"),
  ]},
  { number: 6, title: "Space physics", description: "The Earth, the Solar System, the Sun, the life of stars and the Universe.", topics: [
    t("6.1.1", 6, "The Earth", "the-earth", "6.1.1", "part"),
    t("6.1.2", 6, "The Solar System", "the-solar-system", "6.1.2", "part"),
    t("6.2.1", 6, "The Sun as a star", "the-sun-as-a-star", "6.2.1", "part"),
    t("6.2.2", 6, "Stars", "stars", "6.2.2", "part"),
    t("6.2.3", 6, "The Universe", "the-universe", "6.2.3", "part"),
  ]},
];

// Lesson videos live in topicVideos.ts.
attachTopicVideos(PHYSICS_SECTIONS);

export const ALL_PHYSICS_TOPICS: PhysicsTopicMeta[] = PHYSICS_SECTIONS.flatMap((s) => s.topics);

export function getPhysicsTopicBySlug(slug: string): PhysicsTopicMeta | undefined {
  return ALL_PHYSICS_TOPICS.find((x) => x.slug === slug);
}

export function getPhysicsTopicByCode(topic: string): PhysicsTopicMeta | undefined {
  return ALL_PHYSICS_TOPICS.find((x) => x.topic === topic);
}

/** Is this topic in the given syllabus? */
export function inLevel(topic: PhysicsTopicMeta, level: PhysicsLevel): boolean {
  if (level === "olevel") return topic.oLevel !== null;
  if (level === "core") return topic.igcse === "core" || topic.igcse === "part";
  return topic.igcse !== "none";
}

/** Topic number as printed in the student's own syllabus. */
export function numberFor(topic: PhysicsTopicMeta, level: PhysicsLevel): string {
  return level === "olevel" ? topic.oLevel ?? topic.topic : topic.topic;
}

/** Topics in this syllabus, in order. */
export function topicsForLevel(level: PhysicsLevel): PhysicsTopicMeta[] {
  return ALL_PHYSICS_TOPICS.filter((x) => inLevel(x, level));
}

/** Previous and next topic in the full list (used for page links and SEO). */
export function getAdjacentPhysicsTopics(slug: string): { prev: PhysicsTopicMeta | null; next: PhysicsTopicMeta | null } {
  const i = ALL_PHYSICS_TOPICS.findIndex((x) => x.slug === slug);
  return {
    prev: i > 0 ? ALL_PHYSICS_TOPICS[i - 1] : null,
    next: i >= 0 && i < ALL_PHYSICS_TOPICS.length - 1 ? ALL_PHYSICS_TOPICS[i + 1] : null,
  };
}
