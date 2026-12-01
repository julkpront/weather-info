import WeatherCard from './WeatherCard';

/**
 * Recorre los días del pronóstico extendido y pinta una WeatherCard por cada uno.
 * @param {Object} props
 * @param {Array<Object>} props.days
 */
const WeatherList = ({ days }) => {
  if (days.length === 0) return null;

  return (
    <section className="weather-list">
      {days.map((day) => (
        <WeatherCard key={day.id} day={day} />
      ))}
    </section>
  );
};

export default WeatherList;
