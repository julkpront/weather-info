import { getIconUrl } from '../services/weatherApi';

/**
 * Tarjeta de un día: imagen del estado del tiempo (EXTRA 1) y sus próximas horas
 * (horario, temperatura y estado del tiempo).
 * @param {Object} props
 * @param {Object} props.day - Día ya agrupado por utils/groupByDay.
 */
const WeatherCard = ({ day }) => {
  return (
    <article className="weather-card">
      <header className="weather-card__header">
        <img src={getIconUrl(day.icon)} alt={day.main} width="80" height="80" />
        <div>
          <h3>{day.label}</h3>
          <p>
            {day.main} · {day.min}° / {day.max}°
          </p>
        </div>
      </header>

      <ul className="weather-card__hours">
        {day.hours.map((hour) => (
          <li key={hour.id}>
            <span className="hour">{hour.time}</span>
            <img src={getIconUrl(hour.icon)} alt={hour.description} width="40" height="40" />
            <span className="temp">{hour.temp}°C</span>
            <span className="main">{hour.main}</span>
          </li>
        ))}
      </ul>
    </article>
  );
};

export default WeatherCard;
