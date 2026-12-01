import { useState } from 'react';

/**
 * Formulario controlado: input de texto + botón para buscar una ciudad.
 * @param {Object} props
 * @param {(city: string) => void} props.onSearch - Se llama con la ciudad escrita.
 * @param {boolean} props.loading - Desactiva el botón mientras se carga.
 */
const WeatherForm = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); // que no recargue la página
    const value = city.trim();
    if (!value) return;
    onSearch(value);
    setCity('');
  };

  return (
    <form className="weather-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="city"
        placeholder="Busca una ciudad (ej: Barcelona)"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        aria-label="Ciudad"
      />
      <button type="submit" disabled={loading || !city.trim()}>
        Buscar
      </button>
    </form>
  );
};

export default WeatherForm;
