export function sortCountries(countries, key, direction) {
  const factor = direction === 'asc' ? 1 : -1;

  return [...countries].sort((a, b) => {
    const left = a[key];
    const right = b[key];
    if (typeof left === 'string') return left.localeCompare(right, 'uk') * factor;
    return ((left ?? 0) - (right ?? 0)) * factor;
  });
}
