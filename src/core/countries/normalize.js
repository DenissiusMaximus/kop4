export function normalizeCountry(raw) {
  return {
    iso: raw.countryInfo.iso2,
    name: raw.country,
    flag: raw.countryInfo.flag,
    continent: raw.continent,
    cases: raw.cases,
    todayCases: raw.todayCases,
    deaths: raw.deaths,
    todayDeaths: raw.todayDeaths,
    recovered: raw.recovered,
    todayRecovered: raw.todayRecovered,
    active: raw.active,
    critical: raw.critical,
    tests: raw.tests,
    population: raw.population,
    casesPerOneMillion: raw.casesPerOneMillion,
    deathsPerOneMillion: raw.deathsPerOneMillion,
    updated: raw.updated,
  };
}

export function normalizeCountries(list) {
  return list.filter((raw) => raw.countryInfo.iso2).map(normalizeCountry);
}
