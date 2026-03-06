export function getRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T;
}

export function isNewRichest(playerCredits: number, richest: { credits: number } | null | undefined): boolean {
  if (!richest) return true;
  return playerCredits > richest.credits;
}
