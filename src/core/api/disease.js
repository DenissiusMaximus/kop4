const BASE_URL = 'https://disease.sh/v3/covid-19';

export const NOT_FOUND_MESSAGE = 'Не знайдено';

export const globalUrl = `${BASE_URL}/all`;
export const countriesUrl = `${BASE_URL}/countries`;

export function countryUrl(iso) {
  return `${BASE_URL}/countries/${encodeURIComponent(iso)}`;
}

export function historyUrl(iso) {
  return `${BASE_URL}/historical/${encodeURIComponent(iso)}`;
}

export function fetchJson(url) {
  return fetch(url).then((response) => {
    if (response.status === 404) throw new Error(NOT_FOUND_MESSAGE);
    if (!response.ok) throw new Error(`Помилка запиту: ${response.status}`);
    return response.json();
  });
}
