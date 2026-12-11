import { HourlyWeatherData } from '../types/weather';
import { safeNum, wmoToInfo } from '../utils/weatherHelpers';

interface HourlyForecastSectionProps {
  hourly?: HourlyWeatherData;
}

export function HourlyForecastSection({ hourly }: HourlyForecastSectionProps) {
  const hTimes = hourly?.time ?? [];

  return (
    <section
      id="hourly-forecast"
      aria-label="Live 24-Hour Hourly Forecast"
      className="rounded-xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl sm:p-2xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col gap-lg"
    >
      <div>
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Live 24-Hour Forecast (IST)
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Hourly temperature (°C), rain probability (%), and rainfall (mm) from Open-Meteo
        </p>
      </div>

      <div id="live-hourly-track" className="hourly-scroll flex gap-md overflow-x-auto pb-md snap-x snap-mandatory">
        {hTimes.map((t, i) => {
          const hhmm = t.split('T')[1] || t;
          const info = wmoToInfo(hourly?.weather_code ? hourly.weather_code[i] : 0);
          const isNow = i === 0;
          const prob = hourly?.precipitation_probability ? hourly.precipitation_probability[i] : 0;
          const mm = hourly?.precipitation ? hourly.precipitation[i] : 0;
          const temp = hourly?.temperature_2m ? hourly.temperature_2m[i] : null;

          return (
            <div
              key={t}
              className={`snap-start shrink-0 w-32 rounded-lg p-md flex flex-col items-center gap-xs text-center ${
                isNow
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-saffron'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/40 dark:border-dark-outline-variant/40'
              }`}
            >
              <span className="font-mono text-mono-sm tabular-nums">{hhmm} IST</span>
              <span
                className={`material-symbols-outlined text-headline-md ${
                  isNow ? 'text-saffron' : 'text-light-secondary dark:text-dark-secondary'
                }`}
                aria-hidden="true"
              >
                {info.icon}
              </span>
              <span className="font-headline text-title-md tabular-nums">{safeNum(temp, 1, '°C')}</span>
              <span className="font-mono text-mono-sm tabular-nums">
                {prob ?? 0}% · {safeNum(mm, 1, ' mm')}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
