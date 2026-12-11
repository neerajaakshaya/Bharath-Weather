import { CityTarget, CPCBResult, WeatherResponse } from '../types/weather';
import { safeNum, wmoToInfo } from '../utils/weatherHelpers';

interface CurrentWeatherSectionProps {
  target: CityTarget;
  weather: WeatherResponse | null;
  cpcb: CPCBResult | null;
}

export function CurrentWeatherSection({ target, weather, cpcb }: CurrentWeatherSectionProps) {
  const cur = weather?.current;
  const daily = weather?.daily;
  const wInfo = wmoToInfo(cur?.weather_code);

  const cityTitle = target.state ? `${target.name}, ${target.state}` : target.name;
  const timeStr = cur?.time ? `${cur.time.replace('T', ' · ')} IST` : 'Awaiting live IST telemetry...';
  const obsLine = cur
    ? `${target.lat.toFixed(2)}°N, ${target.lon.toFixed(2)}°E · ${timeStr}`
    : 'Awaiting live IST telemetry...';

  const min0 = daily?.temperature_2m_min?.[0] ?? null;
  const max0 = daily?.temperature_2m_max?.[0] ?? null;
  const sr = daily?.sunrise?.[0] ? daily.sunrise[0].split('T')[1] : '--:--';
  const ss = daily?.sunset?.[0] ? daily.sunset[0].split('T')[1] : '--:--';

  return (
    <section id="current-weather" aria-label="Live Current Weather" className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
      <article className="lg:col-span-7 rounded-xl bg-gradient-to-br from-light-primary via-light-primary-container to-light-secondary text-light-on-primary p-xl sm:p-2xl shadow-[0_20px_48px_-12px_rgba(11,37,69,0.28)] flex flex-col justify-between gap-xl">
        <div className="flex flex-wrap items-start justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-title-md text-saffron" aria-hidden="true">
                location_on
              </span>
              <h1 id="live-city" className="font-headline text-display-lg-mobile sm:text-display-lg text-light-on-primary">
                {cityTitle}
              </h1>
            </div>
            <p id="live-obs-time" className="font-mono text-mono-sm text-light-on-primary tabular-nums">
              {obsLine}
            </p>
          </div>
          <span
            id="live-aqi-pill"
            className={`px-md py-xs rounded-full font-body text-label-sm whitespace-nowrap ${
              cpcb
                ? cpcb.pillClass
                : 'bg-light-primary/50 border border-light-surface-bright/25 text-light-on-primary'
            }`}
          >
            {cpcb ? `AQI ${cpcb.aqi} · ${cpcb.label}` : 'AQI --'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-xl py-sm">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-md">
              <span id="live-temp" className="font-headline text-display-xl-mobile sm:text-display-xl text-light-on-primary tabular-nums">
                {cur ? safeNum(cur.temperature_2m, 1, '°C') : '--°C'}
              </span>
              <span id="live-feels" className="font-body text-body-lg text-light-on-primary tabular-nums">
                {cur ? `Feels like ${safeNum(cur.apparent_temperature, 1, '°C')}` : 'Feels like --°C'}
              </span>
            </div>
            <p id="live-cond" className="font-headline text-headline-md text-light-on-primary">
              {cur ? wInfo.label : 'Loading condition...'}
            </p>
            <p id="live-minmax" className="font-mono text-mono-md text-light-on-primary tabular-nums">
              {cur ? `Min ${safeNum(min0, 1, '°C')} · Max ${safeNum(max0, 1, '°C')}` : 'Min --°C · Max --°C'}
            </p>
          </div>
          <span id="live-icon" className="material-symbols-outlined text-display-xl text-saffron" aria-hidden="true">
            {cur ? wInfo.icon : 'partly_cloudy_day'}
          </span>
        </div>

        <div className="rounded-md bg-light-primary/50 backdrop-blur-md border border-light-surface-bright/20 px-lg py-md flex flex-wrap items-center justify-between gap-md">
          <span id="live-rain-now" className="font-mono text-mono-sm text-light-on-primary tabular-nums">
            {cur ? `Rainfall: ${safeNum(cur.precipitation, 1, ' mm')}` : 'Rainfall: -- mm'}
          </span>
          <span id="live-sun-ist" className="font-mono text-mono-sm text-light-on-primary tabular-nums">
            Sunrise {sr} IST · Sunset {ss} IST
          </span>
        </div>
      </article>

      {/* Right 2x2 Telemetry */}
      <div className="lg:col-span-5 grid grid-cols-2 gap-lg items-stretch">
        <article className="rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col justify-between gap-md">
          <header className="flex items-center justify-between gap-sm">
            <h2 className="font-headline text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Humidity
            </h2>
            <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary" aria-hidden="true">
              humidity_percentage
            </span>
          </header>
          <p id="live-humidity" className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
            {cur?.relative_humidity_2m != null ? `${cur.relative_humidity_2m}%` : '--%'}
          </p>
        </article>

        <article className="rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col justify-between gap-md">
          <header className="flex items-center justify-between gap-sm">
            <h2 className="font-headline text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Wind
            </h2>
            <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary" aria-hidden="true">
              air
            </span>
          </header>
          <div>
            <p id="live-wind" className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
              {cur ? safeNum(cur.wind_speed_10m, 1, ' km/h') : '-- km/h'}
            </p>
            <p id="live-wind-dir" className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {cur?.wind_direction_10m != null ? `Bearing ${cur.wind_direction_10m}°` : '--°'}
            </p>
          </div>
        </article>

        <article className="rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col justify-between gap-md">
          <header className="flex items-center justify-between gap-sm">
            <h2 className="font-headline text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Pressure
            </h2>
            <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary" aria-hidden="true">
              speed
            </span>
          </header>
          <p id="live-pressure" className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
            {cur ? safeNum(cur.surface_pressure, 1, ' hPa') : '-- hPa'}
          </p>
        </article>

        <article className="rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col justify-between gap-md">
          <header className="flex items-center justify-between gap-sm">
            <h2 className="font-headline text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Visibility
            </h2>
            <span className="material-symbols-outlined text-saffron" aria-hidden="true">
              visibility
            </span>
          </header>
          <p id="live-visibility" className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
            {cur?.visibility != null ? `${(cur.visibility / 1000).toFixed(1)} km` : '-- km'}
          </p>
        </article>
      </div>
    </section>
  );
}
