// One JSON line per event, so logs can be searched by event name.
// Never pass student text, emails or tokens here.
type Level = "info" | "warn" | "error";

export function log(level: Level, event: string, fields: Record<string, string | number | boolean | undefined> = {}) {
  console[level](JSON.stringify({ event, ...fields }));
}

export function errorText(e: unknown): string {
  return (e instanceof Error ? `${e.name}: ${e.message}` : String(e)).slice(0, 300);
}
