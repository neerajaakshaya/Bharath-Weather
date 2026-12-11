import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertsSection } from './components/AlertsSection';
import { CurrentWeatherSection } from './components/CurrentWeatherSection';
import { DailyAndAqiSection } from './components/DailyAndAqiSection';
import { Footer } from './components/Footer';
import { HourlyForecastSection } from './components/HourlyForecastSection';
import { IndiaMonitorsSection } from './components/IndiaMonitorsSection';
import { Navbar } from './components/Navbar';
import { SearchSection } from './components/SearchSection';
import { ToastContainer } from './components/ToastContainer';
import { WeatherBackdrop } from './components/WeatherBackdrop';
import { fetchWeatherAndAirQuality } from './services/openMeteo';
import { AirQualityResponse, CityTarget, ToastMessage, WeatherResponse } from './types/weather';
import {
  computeCPCB,
  evaluateHeatwave,
  evaluateMonsoon,
  evaluateWeatherAlerts,
  isRainyCode,
  POPULAR_CITIES,
} from './utils/weatherHelpers';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bharat_weather_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [currentTarget, setCurrentTarget] = useState<CityTarget>(POPULAR_CITIES[0]);
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingText, setLoadingText] = useState<string>('Fetching live weather & air quality data in IST...');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const toastIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('bharat_weather_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore sandboxed storage error
    }
  }, [isDark]);

  const showToast = useCallback((message: string, isError = false) => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, isError }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      showToast(`Switched to ${next ? 'Dark' : 'Light'} theme`);
      return next;
    });
  }, [showToast]);

  const loadWeatherForTarget = useCallback(
    async (target: CityTarget, notify = false) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setCurrentTarget(target);
      setErrorText(null);
      setIsLoading(true);
      setLoadingText(`Fetching live weather & air quality for ${target.name} (IST)...`);

      try {
        const { weather: wJson, airQuality: aJson } = await fetchWeatherAndAirQuality(
          target.lat,
          target.lon,
          controller.signal
        );
        setWeather(wJson);
        setAirQuality(aJson);
        if (notify) {
          showToast(`Updated live IST forecast for ${target.name}`);
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        const msg = `Could not fetch live weather for ${target.name}: ${(err as Error).message || 'Network error'}.`;
        setErrorText(msg);
        showToast(msg, true);
      } finally {
        if (abortControllerRef.current === controller) {
          setIsLoading(false);
        }
      }
    },
    [showToast]
  );

  useEffect(() => {
    loadWeatherForTarget(POPULAR_CITIES[0], false);
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [loadWeatherForTarget]);

  const handleUseMyLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      const msg = 'Geolocation is not supported by this browser.';
      setErrorText(msg);
      showToast(msg, true);
      return;
    }
    setErrorText(null);
    setIsLoading(true);
    setLoadingText('Detecting your coordinates...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        loadWeatherForTarget(
          {
            name: 'Your Current Location',
            state: 'India',
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          },
          true
        );
      },
      () => {
        setIsLoading(false);
        const msg = 'Location permission denied or unavailable. Please search or pick an Indian city.';
        setErrorText(msg);
        showToast(msg, true);
      },
      { timeout: 6000 }
    );
  }, [loadWeatherForTarget, showToast]);

  const handleSearchError = useCallback(
    (msg: string) => {
      setErrorText(msg);
      showToast(msg, true);
    },
    [showToast]
  );

  const cpcb = useMemo(() => {
    const cur = airQuality?.current;
    if (!cur || (cur.pm2_5 == null && cur.pm10 == null)) return null;
    return computeCPCB(cur.pm2_5, cur.pm10);
  }, [airQuality]);

  const monsoon = useMemo(() => (weather ? evaluateMonsoon(weather) : null), [weather]);
  const heatwave = useMemo(() => (weather ? evaluateHeatwave(weather) : null), [weather]);
  const alerts = useMemo(() => {
    if (!weather || !monsoon || !heatwave) return [];
    return evaluateWeatherAlerts(weather, cpcb, monsoon, heatwave);
  }, [weather, cpcb, monsoon, heatwave]);

  const isRain = isRainyCode(weather?.current?.weather_code);

  return (
    <>
      <a
        href="#live-home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-lg focus:py-sm focus:rounded-full focus:bg-light-primary focus:text-light-on-primary focus:font-body focus:text-label-lg focus:shadow-lg"
      >
        Skip to weather dashboard
      </a>

      <WeatherBackdrop isRain={isRain} />
      <ToastContainer toasts={toasts} />
      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main id="live-home" className="max-w-[1360px] mx-auto px-lg sm:px-xl py-xl sm:py-2xl flex flex-col gap-2xl">
        <SearchSection
          currentTarget={currentTarget}
          isLoading={isLoading}
          loadingText={loadingText}
          errorText={errorText}
          onSelectTarget={loadWeatherForTarget}
          onUseMyLocation={handleUseMyLocation}
          onRefresh={() => loadWeatherForTarget(currentTarget, true)}
          onRetry={() => loadWeatherForTarget(currentTarget, true)}
          onSearchError={handleSearchError}
        />

        <CurrentWeatherSection target={currentTarget} weather={weather} cpcb={cpcb} />

        <IndiaMonitorsSection monsoon={monsoon} heatwave={heatwave} />

        <AlertsSection alerts={alerts} />

        <HourlyForecastSection hourly={weather?.hourly} />

        <DailyAndAqiSection daily={weather?.daily} airQuality={airQuality} cpcb={cpcb} />
      </main>

      <Footer />
    </>
  );
}
