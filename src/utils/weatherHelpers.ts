import {
  CityTarget,
  CPCBResult,
  HeatwaveStatus,
  MonsoonStatus,
  WeatherAlert,
  WeatherResponse,
} from '../types/weather';

export const POPULAR_CITIES: CityTarget[] = [
  { name: 'Hyderabad', state: 'Telangana', lat: 17.385, lon: 78.4867 },
  { name: 'Mumbai', state: 'Maharashtra', lat: 19.076, lon: 72.8777 },
  { name: 'Delhi', state: 'NCT Delhi', lat: 28.6139, lon: 77.209 },
  { name: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lon: 77.5946 },
  { name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lon: 80.2707 },
  { name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lon: 88.3639 },
  { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
  { name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lon: 75.7873 },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.6868, lon: 83.2185 },
];

export function safeNum(val: number | null | undefined, digits = 1, unit = ''): string {
  if (val === null || val === undefined || Number.isNaN(Number(val))) {
    return 'N/A';
  }
  return `${Number(val).toFixed(digits)}${unit}`;
}

export function wmoToInfo(code?: number | null): { label: string; icon: string } {
  if (code === 0) return { label: 'Clear Sky', icon: 'sunny' };
  if (code !== undefined && code !== null && code <= 2) return { label: 'Partly Cloudy', icon: 'partly_cloudy_day' };
  if (code === 3) return { label: 'Overcast', icon: 'cloud' };
  if (code === 45 || code === 48) return { label: 'Mist / Fog', icon: 'foggy' };
  if (code !== undefined && code !== null && code >= 51 && code <= 57) return { label: 'Drizzle', icon: 'rainy' };
  if (code !== undefined && code !== null && code >= 61 && code <= 67) return { label: 'Rain', icon: 'rainy' };
  if (code !== undefined && code !== null && code >= 80 && code <= 82) return { label: 'Rain Showers', icon: 'rainy' };
  if (code !== undefined && code !== null && code >= 95) return { label: 'Thunderstorm', icon: 'thunderstorm' };
  return { label: 'Cloudy', icon: 'cloud' };
}

export function isRainyCode(code?: number | null): boolean {
  if (code === undefined || code === null) return false;
  return (code >= 51 && code <= 67) || (code >= 80 && code <= 99);
}

function calcSubIndex(val: number | null | undefined, bps: [number, number, number, number][]): number {
  if (val === null || val === undefined || Number.isNaN(val)) return 0;
  for (const [cLow, cHigh, iLow, iHigh] of bps) {
    if (val <= cHigh) {
      return Math.round(((iHigh - iLow) / (cHigh - cLow)) * (val - cLow) + iLow);
    }
  }
  return 500;
}

export function computeCPCB(pm25?: number | null, pm10?: number | null): CPCBResult {
  const bp25: [number, number, number, number][] = [
    [0, 30, 0, 50],
    [30, 60, 51, 100],
    [60, 90, 101, 200],
    [90, 120, 201, 300],
    [120, 250, 301, 400],
    [250, 500, 401, 500],
  ];
  const bp10: [number, number, number, number][] = [
    [0, 50, 0, 50],
    [50, 100, 51, 100],
    [100, 250, 101, 200],
    [250, 350, 201, 300],
    [350, 430, 301, 400],
    [430, 800, 401, 500],
  ];
  const aqi = Math.max(calcSubIndex(pm25, bp25), calcSubIndex(pm10, bp10));

  if (aqi <= 50) {
    return {
      aqi,
      label: 'Good',
      pillClass: 'bg-aqi-good-container text-on-aqi-good-container',
      note: 'Minimal impact; clean ambient air. Ideal for outdoor activity.',
    };
  }
  if (aqi <= 100) {
    return {
      aqi,
      label: 'Satisfactory',
      pillClass: 'bg-light-secondary-container text-light-on-secondary-container',
      note: 'Minor breathing discomfort to sensitive people.',
    };
  }
  if (aqi <= 200) {
    return {
      aqi,
      label: 'Moderate',
      pillClass: 'bg-aqi-moderate-container text-on-aqi-moderate-container',
      note: 'Breathing discomfort to people with lung, asthma, or heart conditions.',
    };
  }
  if (aqi <= 300) {
    return {
      aqi,
      label: 'Poor',
      pillClass: 'bg-saffron-soft text-on-saffron-soft',
      note: 'Breathing discomfort on prolonged outdoor exposure; limit exertion.',
    };
  }
  if (aqi <= 400) {
    return {
      aqi,
      label: 'Very Poor',
      pillClass: 'bg-light-tertiary-container text-light-on-tertiary-container',
      note: 'Respiratory illness risk on prolonged exposure; wear N95 outdoors.',
    };
  }
  return {
    aqi,
    label: 'Severe',
    pillClass: 'bg-light-error-container text-light-on-error-container',
    note: 'Affects healthy people; avoid outdoor exertion and keep windows shut.',
  };
}

export function evaluateMonsoon(w: WeatherResponse | null): MonsoonStatus {
  const hourly = w?.hourly;
  const daily = w?.daily;
  const hProbs = hourly?.precipitation_probability ?? [];
  const hRain = hourly?.precipitation ?? [];
  const dRain = daily?.precipitation_sum ?? [];

  const peakProb24 = hProbs.length ? Math.max(...hProbs.map((v) => v || 0)) : 0;
  const sumRain24 = hRain.reduce((acc, v) => acc + (v || 0), 0);
  const sumRain7d = dRain.reduce((acc, v) => acc + (v || 0), 0);

  if (sumRain24 >= 15 || peakProb24 >= 70) {
    return {
      peakProb24,
      sumRain24,
      sumRain7d,
      badgeText: 'Heavy Rain Alert',
      badgeClass: 'bg-light-error-container text-light-on-error-container',
      bannerClass: 'bg-light-error-container text-light-on-error-container',
      advisoryText: `Heavy rainfall potential (${sumRain24.toFixed(1)} mm expected in 24h, ${peakProb24}% peak probability). Monitor low-lying drainage.`,
    };
  }

  if (sumRain24 >= 2 || peakProb24 >= 35) {
    return {
      peakProb24,
      sumRain24,
      sumRain7d,
      badgeText: 'Active Showers',
      badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
      bannerClass: 'bg-light-secondary-container/80 text-light-on-secondary-container',
      advisoryText: `Moderate monsoon/shower activity forecast (${sumRain24.toFixed(1)} mm over 24h). Carry rain gear during peak hours.`,
    };
  }

  return {
    peakProb24,
    sumRain24,
    sumRain7d,
    badgeText: 'Dry Outlook',
    badgeClass: 'bg-aqi-good-container text-on-aqi-good-container',
    bannerClass: 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface',
    advisoryText: `Minimal rainfall expected (${sumRain24.toFixed(1)} mm in next 24h). Clear or dry intervals dominate.`,
  };
}

export function evaluateHeatwave(w: WeatherResponse | null): HeatwaveStatus {
  const cur = w?.current;
  const daily = w?.daily;
  const max0 = daily?.temperature_2m_max?.[0] ?? null;
  const dMaxArr = daily?.temperature_2m_max ?? [];
  const weekPeakVal = dMaxArr.length ? Math.max(...dMaxArr.map((v) => v ?? -99)) : null;

  const feelsLike = safeNum(cur?.apparent_temperature, 1, '°C');
  const todayMax = safeNum(max0, 1, '°C');
  const weekPeak = weekPeakVal !== null && weekPeakVal > -99 ? `${weekPeakVal.toFixed(1)}°C` : 'N/A';

  const hotVal = Math.max(cur?.apparent_temperature ?? -99, max0 ?? -99);

  if (hotVal >= 45) {
    return {
      feelsLike,
      todayMax,
      weekPeak,
      hotVal,
      badgeText: 'Severe Heatwave',
      badgeClass: 'bg-light-error-container text-light-on-error-container',
      bannerClass: 'bg-light-error-container text-light-on-error-container',
      advisoryText: `Severe heat conditions (${hotVal.toFixed(1)}°C peak/feels-like). Avoid direct sun 12:00–16:00 IST and hydrate frequently.`,
    };
  }

  if (hotVal >= 40) {
    return {
      feelsLike,
      todayMax,
      weekPeak,
      hotVal,
      badgeText: 'Heatwave Watch',
      badgeClass: 'bg-saffron-soft text-on-saffron-soft',
      bannerClass: 'bg-saffron-soft text-on-saffron-soft',
      advisoryText: `Unusually hot conditions reaching ${hotVal.toFixed(1)}°C (IMD plains heatwave threshold ≥40°C). Limit afternoon exertion.`,
    };
  }

  if (hotVal >= 35) {
    return {
      feelsLike,
      todayMax,
      weekPeak,
      hotVal,
      badgeText: 'Warm / Elevated',
      badgeClass: 'bg-aqi-moderate-container text-on-aqi-moderate-container',
      bannerClass: 'bg-aqi-moderate-container text-on-aqi-moderate-container',
      advisoryText: `Warm daytime conditions (${hotVal.toFixed(1)}°C). Stay hydrated during peak afternoon hours.`,
    };
  }

  return {
    feelsLike,
    todayMax,
    weekPeak,
    hotVal,
    badgeText: 'Normal',
    badgeClass: 'bg-aqi-good-container text-on-aqi-good-container',
    bannerClass: 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface',
    advisoryText: `Thermal comfort is within normal range (${feelsLike} feels-like). No heatwave risk.`,
  };
}

export function evaluateWeatherAlerts(
  w: WeatherResponse | null,
  cpcb: CPCBResult | null,
  monsoon: MonsoonStatus,
  heatwave: HeatwaveStatus
): WeatherAlert[] {
  const cur = w?.current;
  if (!cur) return [];

  const alerts: WeatherAlert[] = [];

  if ((cur.weather_code ?? 0) >= 95) {
    alerts.push({
      title: 'Thunderstorm & Lightning Warning',
      severity: 'Orange · Alert',
      valid: 'Valid: Next 6h (IST)',
      source: 'IMD / NDMA SACHET Threshold',
      body: 'Convective thunderstorm activity detected. Stay indoors and avoid open water or tall trees.',
      toneClass: 'bg-saffron-soft text-on-saffron-soft',
    });
  }

  if (monsoon.sumRain24 >= 15 || (cur.precipitation ?? 0) >= 5) {
    alerts.push({
      title: 'Heavy Rainfall Advisory',
      severity: 'Orange · Alert',
      valid: 'Valid: Next 24h (IST)',
      source: 'IMD Rainfall Threshold',
      body: `Active/expected rainfall ${Math.max(cur.precipitation || 0, monsoon.sumRain24).toFixed(1)} mm. Watch for localized waterlogging.`,
      toneClass: 'bg-light-secondary-container text-light-on-secondary-container',
    });
  }

  if (heatwave.hotVal >= 40) {
    alerts.push({
      title: 'Heatwave Warning',
      severity: heatwave.hotVal >= 45 ? 'Red · Warning' : 'Orange · Alert',
      valid: 'Valid: 11:00–17:00 IST',
      source: 'IMD Thermal Threshold',
      body: `Peak/feels-like temperature at ${heatwave.hotVal.toFixed(1)}°C. Follow heat-action hydration precautions.`,
      toneClass: 'bg-light-error-container text-light-on-error-container',
    });
  }

  if ((cur.wind_speed_10m ?? 0) >= 30) {
    alerts.push({
      title: 'High Wind / Squall Advisory',
      severity: 'Yellow · Watch',
      valid: 'Valid: Next 12h (IST)',
      source: 'IMD Wind Threshold',
      body: `Sustained winds at ${cur.wind_speed_10m?.toFixed(1)} km/h. Secure loose outdoor items.`,
      toneClass: 'bg-aqi-moderate-container text-on-aqi-moderate-container',
    });
  }

  if (cur.visibility !== undefined && cur.visibility !== null && cur.visibility < 2000) {
    alerts.push({
      title: 'Low Visibility Fog Alert',
      severity: 'Yellow · Watch',
      valid: 'Valid: Early Morning IST',
      source: 'IMD Visibility Threshold',
      body: `Visibility reduced to ${(cur.visibility / 1000).toFixed(1)} km. Drive with fog lights.`,
      toneClass: 'bg-aqi-moderate-container text-on-aqi-moderate-container',
    });
  }

  if (cpcb && cpcb.aqi >= 201) {
    alerts.push({
      title: `CPCB Air Quality Alert (${cpcb.label})`,
      severity: cpcb.aqi >= 401 ? 'Red · Severe' : 'Orange · Poor',
      valid: 'Valid: Current Hour IST',
      source: 'CPCB NAQI',
      body: `NAQI is ${cpcb.aqi}. ${cpcb.note}`,
      toneClass: cpcb.pillClass,
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      title: 'No Severe Weather Alerts',
      severity: 'Green · Normal',
      valid: 'Valid: Next 24h (IST)',
      source: 'IMD / NDMA SACHET Thresholds',
      body: 'Conditions are stable with no active IMD-threshold rain, thunderstorm, heatwave, or cyclone warnings.',
      toneClass: 'bg-aqi-good-container text-on-aqi-good-container',
    });
  }

  return alerts;
}
