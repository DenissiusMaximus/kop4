function formatLabel(key) {
  const [month, day] = key.split('/');
  return `${day.padStart(2, '0')}.${month.padStart(2, '0')}`;
}

export function timelineToPoints(timeline) {
  return Object.keys(timeline.cases).map((key) => ({
    date: formatLabel(key),
    cases: timeline.cases[key],
    deaths: timeline.deaths[key],
    recovered: timeline.recovered[key],
  }));
}
