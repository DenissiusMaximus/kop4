import { formatNumber } from '../utils/format.js';

function share(part, total) {
  return total > 0 ? ((part / total) * 100).toFixed(1) : '0.0';
}

export function buildKpis(stats) {
  return [
    {
      id: 'cases',
      title: 'Усього випадків',
      value: formatNumber(stats.cases),
      change: `${share(stats.cases, stats.population)}% населення`,
      tone: 'neutral',
    },
    {
      id: 'recovered',
      title: 'Одужало',
      value: formatNumber(stats.recovered),
      change: `${share(stats.recovered, stats.cases)}% випадків`,
      tone: 'good',
    },
    {
      id: 'deaths',
      title: 'Смерті',
      value: formatNumber(stats.deaths),
      change: `${share(stats.deaths, stats.cases)}% випадків`,
      tone: 'bad',
    },
    {
      id: 'active',
      title: 'Активні випадки',
      value: formatNumber(stats.active),
      change: `${share(stats.active, stats.cases)}% випадків`,
      tone: 'neutral',
    },
  ];
}
