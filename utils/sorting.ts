export function sortZtoA(names: string[]): string[] {
  return names.sort((a, b) => b.localeCompare(a));
}
