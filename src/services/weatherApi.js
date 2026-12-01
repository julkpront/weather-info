/**
 * Llamadas a la API de OpenWeatherMap (5 day / 3 hour forecast).
 * Docs: https://openweathermap.org/forecast5
 */

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/forecast';

/**
 * Pide el pronóstico a la API.
 * @param {Object} params - { q: 'Madrid' } o { lat, lon }
 * @param {AbortSignal} [signal] - Para cancelar la petición si el componente cambia.
 * @returns {Promise<Object>} respuesta de la API ({ city, list })
 */
const fetchForecast = async (params, signal) => {
  if (!API_KEY) {
    throw new Error('Falta la API key: crea el archivo .env con VITE_WEATHER_API_KEY');
  }

  const query = new URLSearchParams({
    ...params,
    appid: API_KEY,
    units: 'metric', // grados Celsius
    lang: 'es', // descripciones en español
  });

  const res = await fetch(`${BASE_URL}?${query}`, { signal });

  if (res.status === 404) throw new Error('No se ha encontrado esa ciudad');
  if (res.status === 401) throw new Error('API key no válida (si es nueva, puede tardar hasta 2 h en activarse)');
  if (!res.ok) throw new Error('No se ha podido cargar el tiempo, inténtalo de nuevo');

  return res.json();
};

/**
 * Pronóstico de una ciudad por su nombre.
 * @param {string} city
 * @param {AbortSignal} [signal]
 */
export const getForecastByCity = (city, signal) => fetchForecast({ q: city }, signal);

/**
 * Pronóstico por coordenadas (geolocalización).
 * @param {number} lat
 * @param {number} lon
 * @param {AbortSignal} [signal]
 */
export const getForecastByCoords = (lat, lon, signal) => fetchForecast({ lat, lon }, signal);

/**
 * URL de la imagen oficial de OpenWeatherMap para un icono (ej: "10d").
 * @param {string} icon
 * @returns {string}
 */
export const getIconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;
