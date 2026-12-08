import { useNavigate } from 'react-router';
import { ALL_CONTINENTS } from '../../core/countries/continents.js';
import { buildKpis } from '../../core/countries/kpi.js';
import { useContinentFilter } from '../../core/countries/useContinentFilter.js';
import { useCountries } from '../../core/countries/useCountries.js';
import { useCountrySort } from '../../core/countries/useCountrySort.js';
import { useFiltersContext } from '../../core/filters/useFiltersContext.js';
import FilteredList from '../components/FilteredList/FilteredList.jsx';
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx';
import Widget from '../components/Widget/Widget.jsx';
import CountriesTable from './CountriesTable/CountriesTable.jsx';
import FiltersForm from './FiltersForm/FiltersForm.jsx';
import KpiRow from './KpiRow/KpiRow.jsx';

const EMPTY_TEXT = 'Нічого не знайдено за фільтрами';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { register, filters, resetFilters } = useFiltersContext();
  const { countries, stats, loading, error } = useCountries(filters);
  const { sorted, sortKey, direction, toggleSort } = useCountrySort(countries, filters.sort);
  const { continent, setContinent, continents, filtered } = useContinentFilter(countries);
  const isEmpty = countries.length === 0;

  return (
    <>
      <Widget title="Фільтри">
        <FiltersForm register={register} onReset={resetFilters} />
      </Widget>
      <Widget title="Статистика за фільтрами">
        <StatusMessage loading={loading} error={error} empty={isEmpty} emptyText={EMPTY_TEXT}>
          <KpiRow items={buildKpis(stats)} />
        </StatusMessage>
      </Widget>
      <Widget title="Країни за континентом">
        <StatusMessage loading={loading} error={error} empty={isEmpty} emptyText={EMPTY_TEXT}>
          <div className="max-h-72 overflow-auto">
            <FilteredList
              items={filtered}
              categories={continents}
              category={continent}
              allValue={ALL_CONTINENTS}
              onCategoryChange={setContinent}
            />
          </div>
        </StatusMessage>
      </Widget>
      <Widget title="Країни">
        <StatusMessage loading={loading} error={error} empty={isEmpty} emptyText={EMPTY_TEXT}>
          <CountriesTable
            countries={sorted}
            sortKey={sortKey}
            direction={direction}
            onSort={toggleSort}
            onSelect={(iso) => navigate(`/country/${iso}`)}
          />
        </StatusMessage>
      </Widget>
    </>
  );
}
