export interface CityTarget {
  name: string;
  state: string;
  lat: number;
  lon: number;
}

export interface CurrentWeatherData {
  time?: string;
  temperature_2m?: number;
  apparent_temperature?: number;
  relative_humidity_2m?: number;
  precipitation?: number;
  weather_code?: number;
  surface_pressure?: number;
  wind_speed_10m?: number;
  wind_direction_10m?: number;
  visibility?: number;
}

export interface HourlyWeatherData {
  time?: string[];
  temperature_2m?: number[];
  precipitation_probability?: number[];
  precipitation?: number[];
  weather_code?: number[];
}

export interface DailyWeatherData {
  time?: string[];
  weather_code?: number[];
  temperature_2m_max?: number[];
  temperature_2m_min?: number[];
  sunrise?: string[];
  sunset?: string[];
  precipitation_sum?: number[];
  precipitation_probability_max?: number[];
  wind_speed_10m_max?: number[];
}

export interface WeatherResponse {
  current?: CurrentWeatherData;
  hourly?: HourlyWeatherData;
  daily?: DailyWeatherData;
}

export interface AirQualityCurrentData {
  pm10?: number | null;
  pm2_5?: number | null;
  nitrogen_dioxide?: number | null;
  ozone?: number | null;
}

export interface AirQualityResponse {
  current?: AirQualityCurrentData;
}

export interface GeocodingResult {
  id?: number;
  name: string;
  latitude: number;
  longitude: number;
  admin1?: string;
  admin2?: string;
}

export interface CPCBResult {
  aqi: number;
  label: string;
  pillClass: string;
  note: string;
}

export interface WeatherAlert {
  title: string;
  severity: string;
  valid: string;
  source: string;
  body: string;
  toneClass: string;
}

export interface MonsoonStatus {
  peakProb24: number;
  sumRain24: number;
  sumRain7d: number;
  badgeText: string;
  badgeClass: string;
  bannerClass: string;
  advisoryText: string;
}

export interface HeatwaveStatus {
  feelsLike: string;
  todayMax: string;
  weekPeak: string;
  badgeText: string;
  badgeClass: string;
  bannerClass: string;
  advisoryText: string;
  hotVal: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  isError: boolean;
}
