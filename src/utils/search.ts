export function normalizeVi(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesSearch(
  query: string,
  ...fields: Array<string | undefined | null>
): boolean {
  const cleanQuery = normalizeVi(query);
  if (!cleanQuery) return true;

  const normalizedHaystack = fields
    .filter((f): f is string => Boolean(f))
    .map((f) => normalizeVi(f))
    .join(' ');

  if (!normalizedHaystack) return false;

  const tokens = cleanQuery.split(' ').filter(Boolean);
  return tokens.every((token) => normalizedHaystack.includes(token));
}
