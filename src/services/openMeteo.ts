import { AirQualityResponse, GeocodingResult, WeatherResponse } from '../types/weather';

export async function fetchWeatherAndAirQuality(
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<{ weather: WeatherResponse; airQuality: AirQualityResponse | null }> {
  const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,visibility&hourly=temperature_2m,precipitation_probability,precipitation,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&forecast_hours=24&timezone=Asia%2FKolkata&wind_speed_unit=kmh&precipitation_unit=mm&temperature_unit=celsius`;
  const aUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5,nitrogen_dioxide,ozone&timezone=Asia%2FKolkata`;

  const [wRes, aRes] = await Promise.all([
    fetch(wUrl, { signal }),
    fetch(aUrl, { signal }),
  ]);

  if (!wRes.ok) {
    throw new Error(`Weather API error (${wRes.status})`);
  }

  const weather: WeatherResponse = await wRes.json();
  const airQuality: AirQualityResponse | null = aRes.ok ? await aRes.json() : null;

  return { weather, airQuality };
}

export async function searchIndianCities(
  query: string,
  count = 6,
  signal?: AbortSignal
): Promise<GeocodingResult[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query
  )}&count=${count}&language=en&format=json&countryCode=IN`;

  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Geocoding failed (${res.status})`);
  }

  const data = await res.json();
  return Array.isArray(data.results) ? data.results : [];
}
