export type Badge = { label: string; emoji: string };

/** Badges earned from total activity hours and achievement points. */
export function badgesFor(hours: number, points: number, target = 60): Badge[] {
  const b: Badge[] = [];
  if (hours >= 10) b.push({ label: "Getting Started", emoji: "🌱" });
  if (hours >= 30) b.push({ label: "Halfway Hero", emoji: "⚡" });
  if (hours >= target) b.push({ label: "Requirement Done", emoji: "🎓" });
  if (hours >= 100) b.push({ label: "Century Club", emoji: "💯" });
  if (points >= 50) b.push({ label: "Achiever", emoji: "🏅" });
  if (points >= 150) b.push({ label: "Campus Legend", emoji: "🏆" });
  return b;
}
