import { useEffect, useState } from 'react';
import WeatherForm from './WeatherForm';
import WeatherList from './WeatherList';
import { getForecastByCity, getForecastByCoords } from '../services/weatherApi';
import { groupByDay } from '../utils/groupByDay';

const DEFAULT_CITY = 'Madrid';

/**
 * Vista principal: gestiona qué se busca, pide los datos y pinta formulario + lista.
 */
const Weather = () => {
  // Qué queremos consultar: null (esperando la geolocalización), { city } o { lat, lon }.
  // Si el navegador no tiene geolocalización, empezamos directamente con Madrid.
  const [search, setSearch] = useState(() =>
    navigator.geolocation ? null : { city: DEFAULT_CITY }
  );
  const [cityName, setCityName] = useState('');
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 1º useEffect (solo en la primera carga): EXTRA 2 → geolocalización.
  // Si el navegador no la tiene o el usuario la rechaza, usamos Madrid.
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setSearch({ lat: coords.latitude, lon: coords.longitude }),
      () => setSearch({ city: DEFAULT_CITY }),
      { timeout: 8000 }
    );
  }, []);

  // 2º useEffect: cada vez que cambia "search", pedimos el pronóstico.
  useEffect(() => {
    if (!search) return;

    // Si se busca otra ciudad antes de que termine la anterior, cancelamos la vieja
    const controller = new AbortController();

    const loadForecast = async () => {
      setLoading(true);
      setError('');
      try {
        const data = search.city
          ? await getForecastByCity(search.city, controller.signal)
          : await getForecastByCoords(search.lat, search.lon, controller.signal);

        setCityName(`${data.city.name}, ${data.city.country}`);
        setDays(groupByDay(data));
      } catch (err) {
        if (err.name === 'AbortError') return; // cancelada a propósito: no es un error
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadForecast();

    // Limpieza: se ejecuta antes del siguiente efecto o al desmontar
    return () => controller.abort();
  }, [search]);

  const handleSearch = (city) => setSearch({ city });

  return (
    <main className="weather">
      <h1>Weather Info</h1>
      <WeatherForm onSearch={handleSearch} loading={loading} />

      {loading && <p className="status">Cargando el tiempo...</p>}
      {error && <p className="status status--error">{error}</p>}

      {!loading && !error && (
        <>
          <h2>Pronóstico de {cityName}</h2>
          <WeatherList days={days} />
        </>
      )}
    </main>
  );
};

export default Weather;
