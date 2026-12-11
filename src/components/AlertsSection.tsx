import { WeatherAlert } from '../types/weather';

interface AlertsSectionProps {
  alerts: WeatherAlert[];
}

export function AlertsSection({ alerts }: AlertsSectionProps) {
  const topSeverity = alerts.length > 0 ? alerts[0].severity : 'Evaluating...';

  return (
    <section
      id="alerts-section"
      aria-label="Weather Alerts and Advisories"
      className="rounded-xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-md border border-light-surface-bright dark:border-dark-outline-variant/40 p-xl shadow-[0_12px_32px_-8px_rgba(11,37,69,0.08)] flex flex-col gap-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-saffron" aria-hidden="true">
            warning
          </span>
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Weather Alerts &amp; Official Advisories
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Evaluated against IMD / NDMA SACHET &amp; CPCB severity thresholds in IST
            </p>
          </div>
        </div>
        <span
          id="alert-level-badge"
          className="px-md py-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-body text-label-sm whitespace-nowrap"
        >
          {topSeverity}
        </span>
      </div>

      <div id="alerts-container" className="grid grid-cols-1 md:grid-cols-2 gap-md">
        {alerts.map((al) => (
          <div key={al.title} className={`rounded-md ${al.toneClass} p-lg flex flex-col gap-xs`}>
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <span className="font-headline text-title-md">{al.title}</span>
              <span className="font-mono text-mono-sm opacity-90">{al.severity}</span>
            </div>
            <p className="font-body text-body-md">{al.body}</p>
            <span className="font-mono text-mono-sm opacity-80 pt-xs">
              {al.valid} · {al.source}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
