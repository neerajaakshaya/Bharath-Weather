import { AirQualityResponse, CPCBResult, DailyWeatherData } from '../types/weather';
import { safeNum, wmoToInfo } from '../utils/weatherHelpers';

interface DailyAndAqiSectionProps {
  daily?: DailyWeatherData;
  airQuality: AirQualityResponse | null;
  cpcb: CPCBResult | null;
}

export function DailyAndAqiSection({ daily, airQuality, cpcb }: DailyAndAqiSectionProps) {
  const dTimes = daily?.time ?? [];
  const aCur = airQuality?.current;
  const hasAqiData = Boolean(aCur && (aCur.pm2_5 != null || aCur.pm10 != null));

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
      {/* 7-Day Daily Forecast */}
      <article
        id="daily-forecast"
        className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl sm:p-2xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col gap-lg"
      >
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Live 7-Day Daily Forecast
        </h2>
        <div id="live-daily-list" className="flex flex-col divide-y divide-light-outline-variant/30 dark:divide-dark-outline-variant/30">
          {dTimes.map((dt, i) => {
            const info = wmoToInfo(daily?.weather_code ? daily.weather_code[i] : 0);
            const dMax = daily?.temperature_2m_max ? daily.temperature_2m_max[i] : null;
            const dMin = daily?.temperature_2m_min ? daily.temperature_2m_min[i] : null;
            const dProb = daily?.precipitation_probability_max ? daily.precipitation_probability_max[i] : 0;
            const dMm = daily?.precipitation_sum ? daily.precipitation_sum[i] : 0;
            const dWind = daily?.wind_speed_10m_max ? daily.wind_speed_10m_max[i] : null;

            return (
              <div key={dt} className="py-md flex flex-wrap items-center justify-between gap-md">
                <span className="w-28 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {i === 0 ? 'Today' : dt}
                </span>
                <div className="flex items-center gap-sm w-36">
                  <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                    {info.icon}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {info.label}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
                  {dProb ?? 0}% · {safeNum(dMm, 1, ' mm')}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {safeNum(dWind, 1, ' km/h')}
                </span>
                <span className="font-headline text-title-md text-light-primary dark:text-dark-primary tabular-nums">
                  {safeNum(dMin, 1, '°')} / {safeNum(dMax, 1, '°')}
                </span>
              </div>
            );
          })}
        </div>
      </article>

      {/* Live Air Quality (CPCB) */}
      <article
        id="air-quality"
        className="lg:col-span-5 rounded-xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl sm:p-2xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col justify-between gap-lg"
      >
        <div className="flex items-start justify-between gap-md">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Air Quality Monitor (CPCB)
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Real-time Open-Meteo Air Quality API
            </p>
          </div>
          <span
            id="live-aqi-cat"
            className={`px-md py-xs rounded-full font-body text-label-md whitespace-nowrap ${
              cpcb
                ? cpcb.pillClass
                : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
            }`}
          >
            {cpcb ? cpcb.label : '--'}
          </span>
        </div>

        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-lg flex items-center justify-between gap-md">
          <span id="live-aqi-num" className="font-headline text-display-lg text-light-primary dark:text-dark-primary tabular-nums">
            {cpcb ? cpcb.aqi : hasAqiData ? '--' : 'N/A'}
          </span>
          <p id="live-aqi-note" className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface max-w-xs text-pretty">
            {cpcb
              ? cpcb.note
              : airQuality
              ? 'Air quality telemetry unavailable for this coordinate.'
              : 'Fetching particulate telemetry...'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-md">
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              PM2.5
            </span>
            <span id="live-pm25" className="font-headline text-title-md text-light-primary dark:text-dark-primary tabular-nums">
              {aCur ? safeNum(aCur.pm2_5, 1, ' µg/m³') : '-- µg/m³'}
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              PM10
            </span>
            <span id="live-pm10" className="font-headline text-title-md text-light-primary dark:text-dark-primary tabular-nums">
              {aCur ? safeNum(aCur.pm10, 1, ' µg/m³') : '-- µg/m³'}
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              NO₂
            </span>
            <span id="live-no2" className="font-headline text-title-md text-light-primary dark:text-dark-primary tabular-nums">
              {aCur ? safeNum(aCur.nitrogen_dioxide, 1, ' µg/m³') : '-- µg/m³'}
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              O₃
            </span>
            <span id="live-o3" className="font-headline text-title-md text-light-primary dark:text-dark-primary tabular-nums">
              {aCur ? safeNum(aCur.ozone, 1, ' µg/m³') : '-- µg/m³'}
            </span>
          </div>
        </div>

        {/* CPCB Health Guidance Scale */}
        <div className="rounded-md border border-light-outline-variant/40 dark:border-dark-outline-variant/40 p-md flex flex-col gap-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            CPCB NAQI Health Guidance
          </span>
          <div className="flex flex-wrap gap-xs">
            <span className="px-sm py-xs rounded-sm bg-aqi-good-container text-on-aqi-good-container font-mono text-mono-sm">
              0–50 Good
            </span>
            <span className="px-sm py-xs rounded-sm bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm">
              51–100 Satisfactory
            </span>
            <span className="px-sm py-xs rounded-sm bg-aqi-moderate-container text-on-aqi-moderate-container font-mono text-mono-sm">
              101–200 Moderate
            </span>
            <span className="px-sm py-xs rounded-sm bg-saffron-soft text-on-saffron-soft font-mono text-mono-sm">
              201–300 Poor
            </span>
            <span className="px-sm py-xs rounded-sm bg-light-tertiary-container text-light-on-tertiary-container font-mono text-mono-sm">
              301–400 Very Poor
            </span>
            <span className="px-sm py-xs rounded-sm bg-light-error-container text-light-on-error-container font-mono text-mono-sm">
              401+ Severe
            </span>
          </div>
        </div>
      </article>
    </section>
  );
}
