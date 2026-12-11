/**
 * Preprosto shranjevanje v localStorage. Nadomešča zaledni del, dokler
 * aplikacija ni povezana z REST API-jem in podatkovno bazo.
 */
const PREFIX = 'tournamentpro:';

export function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveState<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Shranjevanje ni na voljo (npr. zasebni način) – podatki ostanejo le v pomnilniku.
  }
}

export function clearState(): void {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ni kaj počistiti.
  }
}

export function nextId(items: { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
