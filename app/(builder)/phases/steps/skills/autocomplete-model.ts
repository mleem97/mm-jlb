export function highlightedSuggestion(suggestions: readonly string[], index: number) {
  return Number.isInteger(index) && index >= 0 ? suggestions.at(index) : undefined;
}

export function filterSkillSuggestions(
  suggestions: readonly string[],
  existingNames: readonly string[],
  input: string,
) {
  const query = input.trim().toLowerCase();
  if (!query) return [];
  const existing = new Set(existingNames.map((name) => name.toLowerCase()));
  return suggestions.filter((name) =>
    name.toLowerCase().includes(query) && !existing.has(name.toLowerCase()),
  );
}
