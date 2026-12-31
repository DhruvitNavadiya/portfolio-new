/* The rules behind the interactive pieces in the case studies and posts. Test: node src/lib/demo-logic.test.ts */

export type Verdict = { kind: "written" | "overruled" | "ask"; value?: string; reason: string };

const isRealDate = (s: string) => {
  const [day, month, year] = s.split(" ");
  const d = new Date(`${month} ${day}, ${year} 12:00`);
  return d.getDate() === Number(day);
};

/** What each document says about one field, or null when it can’t be read */
export function decide(readings: (string | null)[]): Verdict {
  const read = readings.filter((r): r is string => r !== null);
  if (!read.length) return { kind: "ask", reason: "No document could be read, so there is nothing to compare." };
  const counts = new Map<string, number>();
  for (const r of read) counts.set(r, (counts.get(r) ?? 0) + 1);
  const [[value, votes], runnerUp] = [...counts].sort((a, b) => b[1] - a[1]);
  const against = read.length - votes;
  if (runnerUp?.[1] === votes) return { kind: "ask", reason: `${votes} against ${votes}. Neither value has a majority, so nothing is written.` };
  if (votes < 2) return { kind: "ask", value, reason: "Only one document could be read. That isn’t enough to write anything." };
  if (against > 1 || (against === 1 && votes < 3))
    return { kind: "ask", value, reason: `${votes} against ${against} is not a clear majority. The best guess is shown, but not written.` };
  if (!isRealDate(value))
    return { kind: "ask", value, reason: "The documents agree, but that date doesn’t exist. Agreement alone isn’t enough." };
  return against
    ? { kind: "overruled", value, reason: `${votes} documents agree. The one that differs is overruled, and the disagreement stays on record.` }
    : { kind: "written", value, reason: `${votes} documents agree and none disagree.` };
}

/** Seconds a second attempt takes once it has started */
export const BACKUP_TAKES = 0.8;

/** Ask again if the first answer hasn’t arrived after `wait` seconds, and use whichever comes back first */
export function hedge(first: number, wait: number) {
  const asksAgain = first > wait;
  const second = wait + BACKUP_TAKES;
  return { asksAgain, second, done: asksAgain ? Math.min(first, second) : first };
}

export const BUILDING = { aisles: 3, bays: 10, levels: ["A", "B", "C", "D"] };
export type Place = { aisle: number; bay: number; level: number };

export const placeCode = (p: Place) => `PAL.${p.aisle}.${p.bay}.${BUILDING.levels[p.level]}`;

/** Accepts PAL.2.7.C and loose forms such as "pal 2 7 c" or "2-7-c". Never corrects a code to a different place. */
export function findPlace(input: string): { place: Place } | { error: string } {
  const m = input.trim().toUpperCase().match(/^(?:PAL?)?[\s.-]*(\d{1,3})[\s.-]+(\d{1,3})[\s.-]*([A-Z])$/);
  if (!m) return { error: "A code has an aisle, a bay and a level, like PAL.2.7.C." };
  const place = { aisle: Number(m[1]), bay: Number(m[2]), level: BUILDING.levels.indexOf(m[3]) };
  const known = place.aisle >= 1 && place.aisle <= BUILDING.aisles && place.bay >= 1 && place.bay <= BUILDING.bays && place.level >= 0;
  return known
    ? { place }
    : { error: `PAL.${place.aisle}.${place.bay}.${m[3]} doesn’t exist here. There are ${BUILDING.aisles} aisles, ${BUILDING.bays} bays and levels A to D.` };
}

/** Sample stock: the same places are always empty */
export const hasStock = (p: Place) => (p.aisle * 7 + p.bay * 11 + p.level * 5) % 6 !== 0;
