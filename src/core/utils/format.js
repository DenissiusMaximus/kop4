export function formatNumber(value) {
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString('uk-UA');
}

export function formatDate(timestamp) {
  if (!timestamp) return '—';
  return new Date(timestamp).toLocaleString('uk-UA');
}
