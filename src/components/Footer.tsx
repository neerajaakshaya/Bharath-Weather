export function Footer() {
  return (
    <footer
      id="about"
      className="mt-2xl border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container"
    >
      <div className="max-w-[1360px] mx-auto px-lg sm:px-xl py-2xl grid grid-cols-1 md:grid-cols-12 gap-xl items-start">
        <div className="md:col-span-6 flex flex-col gap-md">
          <div className="flex items-center gap-sm">
            <span className="w-3 h-3 rounded-full bg-saffron" aria-hidden="true" />
            <span className="font-headline text-headline-sm text-light-on-primary">BHARAT WEATHER</span>
          </div>
          <p className="font-body text-body-md text-light-on-primary-container max-w-prose text-pretty">
            Bharat Weather is a real-time Indian weather forecasting application powered by Open-Meteo Forecast, Air Quality, and Geocoding APIs—using Indian measurement conventions (°C, km/h, mm, hPa, IST) with CPCB NAQI and IMD/NDMA SACHET threshold monitoring.
          </p>
        </div>
        <div className="md:col-span-3 flex flex-col gap-sm">
          <h3 className="font-headline text-title-md text-light-on-primary">Forecast Modules</h3>
          <a href="#current-weather" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors">
            Current Weather
          </a>
          <a href="#hourly-forecast" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors">
            Hourly Forecast
          </a>
          <a href="#daily-forecast" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors">
            7-Day Forecast
          </a>
          <a href="#monsoon-tracker" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors">
            Monsoon Tracker
          </a>
        </div>
        <div className="md:col-span-3 flex flex-col gap-sm">
          <h3 className="font-headline text-title-md text-light-on-primary">India Advisories</h3>
          <a href="#heatwave-monitor" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors">
            Heatwave Monitor
          </a>
          <a href="#alerts-section" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors">
            Weather Alerts
          </a>
          <a href="#air-quality" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors">
            Air Quality (CPCB)
          </a>
          <span className="font-mono text-mono-sm text-light-on-primary-container pt-sm">© 2026 Bharat Weather · IST</span>
        </div>
      </div>
    </footer>
  );
}
