import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { buildFacts } from '../../core/country/facts.js';
import { useCountry } from '../../core/country/useCountry.js';
import { useCountryHistory } from '../../core/country/useCountryHistory.js';
import { useCounter } from '../../core/hooks/useCounter.js';
import { useDebounce } from '../../core/hooks/useDebounce.js';
import Counter from '../components/Counter/Counter.jsx';
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx';
import Widget from '../components/Widget/Widget.jsx';
import CountryFacts from './CountryFacts/CountryFacts.jsx';
import HistoryChart from './HistoryChart/HistoryChart.jsx';

export default function CountryPage() {
  const { iso } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const days = useCounter(30, { min: 5, max: 365, step: 5 });
  const debouncedDays = useDebounce(days.value, 400);
  const { country, loading, error, notFound } = useCountry(iso);
  const history = useCountryHistory(iso, debouncedDays);

  function goBack() {
    navigate(location.key === 'default' ? '/' : -1);
  }

  if (notFound) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-semibold">Країну не знайдено</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Код «{iso}» відсутній у базі disease.sh</p>
        <Link to="/" className="mt-6 inline-block text-blue-600 hover:underline dark:text-blue-400">
          До списку країн
        </Link>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-white dark:border-slate-600 dark:hover:bg-slate-800"
        onClick={goBack}
      >
        ← Назад
      </button>
      <StatusMessage loading={loading} error={error}>
        {country && (
          <>
            <div className="flex items-center gap-4">
              <img src={country.flag} alt={country.name} className="h-10 w-14 rounded object-cover" />
              <h1 className="text-3xl font-bold">{country.name}</h1>
            </div>
            <Widget title="Показники">
              <CountryFacts facts={buildFacts(country)} />
            </Widget>
          </>
        )}
      </StatusMessage>
      <Widget title="Динаміка по днях">
        <div className="mb-4">
          <Counter
            label="Днів для графіка"
            value={days.value}
            onIncrement={days.increment}
            onDecrement={days.decrement}
            onReset={days.reset}
          />
        </div>
        <StatusMessage
          loading={history.loading}
          error={history.error}
          empty={history.points.length === 0}
          emptyText="Історичних даних немає"
        >
          <HistoryChart points={history.points} />
        </StatusMessage>
      </Widget>
    </>
  );
}
