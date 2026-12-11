import { HeatwaveStatus, MonsoonStatus } from '../types/weather';

interface IndiaMonitorsSectionProps {
  monsoon: MonsoonStatus | null;
  heatwave: HeatwaveStatus | null;
}

export function IndiaMonitorsSection({ monsoon, heatwave }: IndiaMonitorsSectionProps) {
  return (
    <section aria-label="Monsoon and Heatwave Monitors" className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
      {/* MONSOON TRACKER */}
      <article
        id="monsoon-tracker"
        className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl sm:p-2xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col justify-between gap-lg"
      >
        <div className="flex flex-wrap items-start justify-between gap-md">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-headline-md text-light-secondary dark:text-dark-secondary" aria-hidden="true">
              water_drop
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Monsoon Tracker
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Rainfall probability &amp; precipitation outlook
              </p>
            </div>
          </div>
          <span
            id="monsoon-status-badge"
            className={`px-md py-xs rounded-full font-body text-label-sm whitespace-nowrap ${
              monsoon
                ? monsoon.badgeClass
                : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
            }`}
          >
            {monsoon ? monsoon.badgeText : 'Evaluating...'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-md">
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              24h Peak Rain Prob
            </span>
            <span id="monsoon-prob-24h" className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              {monsoon ? `${monsoon.peakProb24}%` : '--%'}
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              24h Expected Rain
            </span>
            <span id="monsoon-mm-24h" className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              {monsoon ? `${monsoon.sumRain24.toFixed(1)} mm` : '-- mm'}
            </span>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              7-Day Total Rain
            </span>
            <span id="monsoon-mm-7d" className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              {monsoon ? `${monsoon.sumRain7d.toFixed(1)} mm` : '-- mm'}
            </span>
          </div>
        </div>

        <div
          id="monsoon-heavy-banner"
          className={`rounded-md px-lg py-md flex items-center gap-sm ${
            monsoon
              ? monsoon.bannerClass
              : 'bg-light-secondary-container/70 dark:bg-dark-secondary-container/60 text-light-on-secondary-container dark:text-dark-on-secondary-container'
          }`}
        >
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            umbrella
          </span>
          <p id="monsoon-advisory-text" className="font-body text-body-md">
            {monsoon ? monsoon.advisoryText : 'Evaluating 24-hour and 7-day monsoon precipitation thresholds...'}
          </p>
        </div>
      </article>

      {/* HEATWAVE MONITOR */}
      <article
        id="heatwave-monitor"
        className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl sm:p-2xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col justify-between gap-lg"
      >
        <div className="flex flex-wrap items-start justify-between gap-md">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-headline-md text-saffron" aria-hidden="true">
              thermostat
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Heatwave Monitor
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                High-temperature &amp; feels-like thermal watch
              </p>
            </div>
          </div>
          <span
            id="heatwave-status-badge"
            className={`px-md py-xs rounded-full font-body text-label-sm whitespace-nowrap ${
              heatwave ? heatwave.badgeClass : 'bg-aqi-good-container text-on-aqi-good-container'
            }`}
          >
            {heatwave ? heatwave.badgeText : 'Normal'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-md">
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              Feels-Like Temp
            </span>
            <span id="heat-feels-like" className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              {heatwave ? heatwave.feelsLike : '--°C'}
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              Today Max Temp
            </span>
            <span id="heat-today-max" className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              {heatwave ? heatwave.todayMax : '--°C'}
            </span>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              7-Day Peak High
            </span>
            <span id="heat-week-max" className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              {heatwave ? heatwave.weekPeak : '--°C'}
            </span>
          </div>
        </div>

        <div
          id="heatwave-alert-banner"
          className={`rounded-md px-lg py-md flex items-center gap-sm ${
            heatwave
              ? heatwave.bannerClass
              : 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-title-md text-saffron shrink-0" aria-hidden="true">
            wb_sunny
          </span>
          <p id="heatwave-advisory-text" className="font-body text-body-md">
            {heatwave ? heatwave.advisoryText : 'Monitoring IMD thermal comfort and heatwave thresholds (≥40°C).'}
          </p>
        </div>
      </article>
    </section>
  );
}
