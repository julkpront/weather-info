import { v4 as uuidv4 } from 'uuid';

/**
 * Pasa los segundos de la API a una fecha "local" de la ciudad buscada.
 * La API da la hora en UTC (dt) y la diferencia horaria de la ciudad (timezone, en segundos).
 * Sumándolas y leyendo con getUTC* obtenemos la hora local de ESA ciudad,
 * sin que influya la zona horaria del ordenador.
 * @param {number} dt - Segundos UTC.
 * @param {number} timezone - Desfase de la ciudad en segundos.
 * @returns {Date}
 */
const toCityDate = (dt, timezone) => new Date((dt + timezone) * 1000);

/**
 * Devuelve el valor que más se repite de una lista.
 * @param {string[]} values
 * @returns {string}
 */
const mostFrequent = (values) => {
  const counts = {};
  values.forEach((value) => {
    counts[value] = (counts[value] || 0) + 1;
  });
  return Object.keys(counts).reduce((a, b) => (counts[b] > counts[a] ? b : a));
};

/**
 * Agrupa los tramos de 3 horas de la API por días.
 * Las keys (uuid) se crean AQUÍ, una vez al recibir los datos, y no en cada render.
 * @param {Object} data - Respuesta de la API ({ city, list }).
 * @returns {Array<Object>} un objeto por día: { id, label, min, max, main, icon, hours[] }
 */
export const groupByDay = (data) => {
  const { timezone } = data.city;
  const days = {};

  data.list.forEach((item) => {
    const date = toCityDate(item.dt, timezone);
    const dayKey = date.toISOString().slice(0, 10); // "2026-11-30"

    if (!days[dayKey]) {
      days[dayKey] = { id: uuidv4(), date, hours: [] };
    }

    days[dayKey].hours.push({
      id: uuidv4(),
      time: date.toISOString().slice(11, 16), // "15:00"
      temp: Math.round(item.main.temp),
      main: item.weather[0].main, // "Clear", "Clouds", "Rain"...
      description: item.weather[0].description, // "cielo claro"...
      icon: item.weather[0].icon, // "01d"...
    });
  });

  return Object.values(days).map((day) => {
    const temps = day.hours.map((hour) => hour.temp);
    // El estado del día es el que más se repite en sus horas
    const main = mostFrequent(day.hours.map((hour) => hour.main));
    const icon = day.hours.find((hour) => hour.main === main).icon;

    return {
      id: day.id,
      label: day.date.toLocaleDateString('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC', // la fecha ya está pasada a la hora de la ciudad
      }),
      min: Math.min(...temps),
      max: Math.max(...temps),
      main,
      icon: icon.replace('n', 'd'), // imagen del día siempre en versión "de día"
      hours: day.hours,
    };
  });
};
