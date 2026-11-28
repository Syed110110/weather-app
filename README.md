# Weather App

A simple Weather Information App built with React, Vite, and plain CSS. It lets users search for any city and view its current weather conditions using the free Open-Meteo API.

## Features

- Search weather by city name (click **Search** or press **Enter**)
- Shows city name, country, temperature (°C), humidity, wind speed, condition text, and weather emoji icon
- Loading indicator while fetching weather data
- Friendly error messages for empty input, invalid city names, and network issues
- Responsive, centered card design

## Technologies Used

- React
- Vite
- Plain CSS
- Open-Meteo Geocoding & Forecast APIs (built-in `fetch`)

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Live Demo

- Live Vercel Link: https://cloudly-weather-app.vercel.app
