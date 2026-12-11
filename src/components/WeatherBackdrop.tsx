interface WeatherBackdropProps {
  isRain: boolean;
}

export function WeatherBackdrop({ isRain }: WeatherBackdropProps) {
  return (
    <div id="weather-bg-layer" className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
      <div
        id="bg-orb-primary"
        className={
          isRain
            ? 'weather-anim-drift absolute -top-32 -right-24 w-96 h-96 rounded-full bg-light-secondary/30 dark:bg-dark-secondary/20 blur-3xl'
            : 'weather-anim-sun absolute -top-32 -right-24 w-96 h-96 rounded-full bg-sky-bright/25 dark:bg-dark-secondary/15 blur-3xl'
        }
      />
      <div
        id="bg-orb-secondary"
        className="weather-anim-drift absolute top-64 -left-32 w-80 h-80 rounded-full bg-saffron/15 dark:bg-saffron/10 blur-3xl"
      />
      {isRain && (
        <div id="bg-rain-overlay" className="absolute inset-0 opacity-40">
          <div className="weather-anim-rain absolute top-12 left-[15%] w-0.5 h-16 bg-light-secondary/40 dark:bg-dark-secondary/40 rounded-full" />
          <div
            className="weather-anim-rain absolute top-24 left-[42%] w-0.5 h-20 bg-light-secondary/35 dark:bg-dark-secondary/35 rounded-full"
            style={{ animationDelay: '0.4s' }}
          />
          <div
            className="weather-anim-rain absolute top-8 left-[68%] w-0.5 h-14 bg-light-secondary/40 dark:bg-dark-secondary/40 rounded-full"
            style={{ animationDelay: '0.9s' }}
          />
          <div
            className="weather-anim-rain absolute top-32 left-[86%] w-0.5 h-18 bg-light-secondary/35 dark:bg-dark-secondary/35 rounded-full"
            style={{ animationDelay: '1.3s' }}
          />
        </div>
      )}
    </div>
  );
}
