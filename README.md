# 🌦️ Weather Info

Ejercicio para practicar **useEffect** y **asincronía** con React + Vite.

La app muestra el **pronóstico extendido (5 días, cada 3 horas)** de una ciudad usando la API
[5 day / 3 hour forecast de OpenWeatherMap](https://openweathermap.org/forecast5).

## ✨ Funcionalidades

- Pronóstico de **Madrid** por defecto.
- **Formulario** (input + botón) para buscar cualquier ciudad; la información se actualiza con la ciudad buscada.
- Cada día muestra sus próximas horas: **horario, temperatura y estado del tiempo** (Clear, Clouds, Rain...).
- **EXTRA 1:** imagen que ilustra el estado del tiempo de cada día (y de cada hora).
- **EXTRA 2:** en la primera carga se usa la **geolocalización** del usuario. Si no da permiso, se muestra Madrid.
- Mensajes de carga y de error (ciudad no encontrada, API key no válida...).
- Keys de las listas generadas con **[uuid](https://www.npmjs.com/package/uuid)**.

## 🧱 Componentes

| Componente | Qué hace |
| --- | --- |
| `Weather` | Vista principal. Guarda el estado, pide los datos con `useEffect` y pinta el resto. |
| `WeatherForm` | Formulario controlado con input de texto + botón "Buscar". |
| `WeatherList` | Recorre los días del pronóstico extendido y pinta una `WeatherCard` por cada uno. |
| `WeatherCard` | Información de un día: imagen, mínima/máxima y la lista de horas. |

```
src/
├── components/
│   ├── Weather.jsx
│   ├── WeatherForm.jsx
│   ├── WeatherList.jsx
│   └── WeatherCard.jsx
├── services/
│   └── weatherApi.js     # fetch a OpenWeatherMap
├── utils/
│   └── groupByDay.js     # agrupa los tramos de 3 h por días (+ uuid)
├── App.jsx
├── main.jsx
└── index.css
```

## 🔄 Cómo funciona (useEffect)

1. **Primer `useEffect`** (array de dependencias vacío `[]`): se ejecuta solo en la primera carga.
   Pide la geolocalización; si la consigue busca por coordenadas, si no busca Madrid.
2. **Segundo `useEffect`** (depende de `search`): cada vez que cambia lo que se busca, hace el `fetch`.
   Usa un `AbortController` para cancelar la petición anterior si se busca otra ciudad antes de que termine.
3. Los datos se agrupan por días en `groupByDay`, que es donde se crean los `uuid`
   (una sola vez por dato, no en cada render).

## 🚀 Instalación

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone <url-del-repo>
   cd weather-info
   npm install
   ```

2. Consigue una API key gratuita en [OpenWeatherMap](https://home.openweathermap.org/api_keys)
   (las claves nuevas pueden tardar hasta 2 horas en activarse).

3. Copia `.env.example` como `.env` y pon tu clave:

   ```
   VITE_WEATHER_API_KEY=tu_api_key_aqui
   ```

   > En Vite solo llegan al navegador las variables que empiezan por `VITE_`.
   > El archivo `.env` está en `.gitignore`: **no se sube a GitHub**.

4. Arranca el proyecto:

   ```bash
   npm run dev
   ```

   Abre http://localhost:5173

## 📜 Scripts

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de `dist/` |
| `npm run lint` | Revisa el código con oxlint |

## 🛠️ Tecnologías

React · Vite · uuid · OpenWeatherMap API · CSS
