import { FormEvent, useEffect, useRef, useState } from 'react';
import { searchIndianCities } from '../services/openMeteo';
import { CityTarget, GeocodingResult } from '../types/weather';
import { POPULAR_CITIES } from '../utils/weatherHelpers';

interface SearchSectionProps {
  currentTarget: CityTarget;
  isLoading: boolean;
  loadingText: string;
  errorText: string | null;
  onSelectTarget: (target: CityTarget, notify?: boolean) => void;
  onUseMyLocation: () => void;
  onRefresh: () => void;
  onRetry: () => void;
  onSearchError: (msg: string) => void;
}

export function SearchSection({
  currentTarget,
  isLoading,
  loadingText,
  errorText,
  onSelectTarget,
  onUseMyLocation,
  onRefresh,
  onRetry,
  onSearchError,
}: SearchSectionProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [noResultsQuery, setNoResultsQuery] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      setNoResultsQuery(null);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const results = await searchIndianCities(trimmed, 6, controller.signal);
        if (results.length === 0) {
          setSuggestions([]);
          setNoResultsQuery(trimmed);
          setShowSuggestions(true);
        } else {
          setSuggestions(results);
          setNoResultsQuery(null);
          setShowSuggestions(true);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setShowSuggestions(false);
        }
      }
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    try {
      const results = await searchIndianCities(trimmed, 1);
      if (results.length === 0) {
        onSearchError(`No Indian location found matching "${trimmed}".`);
        return;
      }
      const r = results[0];
      setShowSuggestions(false);
      onSelectTarget(
        {
          name: r.name,
          state: r.admin1 || 'India',
          lat: r.latitude,
          lon: r.longitude,
        },
        true
      );
    } catch {
      onSearchError('Unable to search Indian cities right now. Please check your connection.');
    }
  };

  const handlePickSuggestion = (r: GeocodingResult) => {
    setShowSuggestions(false);
    setQuery(r.name);
    onSelectTarget(
      {
        name: r.name,
        state: r.admin1 || 'India',
        lat: r.latitude,
        lon: r.longitude,
      },
      true
    );
  };

  return (
    <section aria-label="Live City Search and Location Controls" className="flex flex-col gap-lg">
      {/* Live Geocoding Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-md">
        <div ref={containerRef} className="relative flex-1 lg:max-w-2xl">
          <form
            id="city-search-form"
            onSubmit={handleSubmit}
            role="search"
            className="flex items-center gap-sm w-full rounded-full bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border border-light-outline-variant/50 dark:border-dark-outline-variant/50 px-lg py-sm shadow-[0_10px_28px_-6px_rgba(11,37,69,0.10)] focus-within:border-light-secondary dark:focus-within:border-dark-secondary focus-within:ring-2 focus-within:ring-sky-bright/30"
          >
            <span className="material-symbols-outlined text-headline-sm text-light-secondary dark:text-dark-secondary shrink-0" aria-hidden="true">
              search
            </span>
            <input
              id="city-search-input"
              type="search"
              autoComplete="off"
              aria-label="Search Indian cities"
              placeholder="Search Indian cities..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                if (suggestions.length > 0 || noResultsQuery) {
                  setShowSuggestions(true);
                }
              }}
              className="w-full border-0 bg-transparent p-xs font-body text-body-lg text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Fetch live city weather"
              className="inline-flex items-center justify-center gap-xs px-lg py-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-md hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors duration-state-change shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>Forecast</span>
            </button>
          </form>

          {/* Live Geocoding Autocomplete Dropdown */}
          {showSuggestions && (
            <ul
              id="search-suggestions"
              role="listbox"
              aria-label="Indian city search results"
              className="absolute left-0 right-0 mt-sm rounded-md bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-[0_16px_36px_-8px_rgba(11,37,69,0.16)] p-sm z-30 flex flex-col gap-xs max-h-80 overflow-y-auto"
            >
              {noResultsQuery ? (
                <li className="px-md py-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No Indian city found for "{noResultsQuery}".
                </li>
              ) : (
                suggestions.map((r, idx) => (
                  <li
                    key={r.id ?? `${r.name}-${r.latitude}-${idx}`}
                    role="option"
                    aria-selected={false}
                    onClick={() => handlePickSuggestion(r)}
                    className="px-md py-sm rounded-sm hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high cursor-pointer flex items-center justify-between gap-md"
                  >
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {r.name}
                      {r.admin2 ? `, ${r.admin2}` : ''} · {r.admin1 || 'India'}
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums whitespace-nowrap">
                      {r.latitude.toFixed(2)}°N, {r.longitude.toFixed(2)}°E
                    </span>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>

        {/* Geolocation + Refresh Buttons */}
        <div className="flex flex-wrap items-center gap-sm">
          <button
            id="geo-btn"
            type="button"
            onClick={onUseMyLocation}
            className="inline-flex items-center gap-sm px-xl py-md rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-body text-label-lg shadow-sm hover:bg-light-primary dark:hover:bg-dark-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              my_location
            </span>
            <span>Use My Location</span>
          </button>
          <button
            id="refresh-btn"
            type="button"
            onClick={onRefresh}
            aria-label="Refresh live weather data"
            className="inline-flex items-center gap-xs px-lg py-md rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant/50 dark:border-dark-outline-variant/50 text-light-primary dark:text-dark-primary font-body text-label-lg shadow-sm hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              refresh
            </span>
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Popular Indian City Shortcuts */}
      <div className="flex flex-wrap items-center gap-sm" role="group" aria-label="Popular Indian cities">
        <span className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mr-xs">
          Popular Cities:
        </span>
        {POPULAR_CITIES.map((city) => {
          const isActive =
            currentTarget.name === city.name &&
            Math.abs(currentTarget.lat - city.lat) < 0.01 &&
            Math.abs(currentTarget.lon - city.lon) < 0.01;
          return (
            <button
              key={city.name}
              type="button"
              onClick={() => onSelectTarget(city, true)}
              aria-pressed={isActive}
              className={
                isActive
                  ? 'city-chip inline-flex items-center gap-xs px-lg py-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-light-primary dark:border-dark-primary font-body text-label-md shadow-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer'
                  : 'city-chip inline-flex items-center gap-xs px-lg py-sm rounded-full bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low border border-light-outline-variant/50 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface font-body text-label-md shadow-sm hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer'
              }
            >
              {city.name}
            </button>
          );
        })}
      </div>

      {/* Loading State Banner & Skeleton Strip */}
      {isLoading && (
        <div id="loading-banner" role="status" aria-live="polite" className="flex flex-col gap-md">
          <div className="rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container px-lg py-md flex items-center gap-md">
            <span className="material-symbols-outlined animate-spin" aria-hidden="true">
              progress_activity
            </span>
            <span id="loading-text" className="font-body text-body-md">
              {loadingText}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-md" aria-hidden="true">
            <div className="h-16 rounded-md bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70 animate-pulse" />
            <div className="h-16 rounded-md bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70 animate-pulse" />
            <div className="h-16 rounded-md bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70 animate-pulse" />
            <div className="h-16 rounded-md bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70 animate-pulse" />
          </div>
        </div>
      )}

      {/* Error State Banner */}
      {errorText && (
        <div
          id="error-banner"
          role="alert"
          className="rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container px-lg py-md flex flex-wrap items-center justify-between gap-md"
        >
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined" aria-hidden="true">
              error
            </span>
            <span id="error-text" className="font-body text-body-md">
              {errorText}
            </span>
          </div>
          <button
            id="error-retry-btn"
            type="button"
            onClick={onRetry}
            className="px-md py-xs rounded-full bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-body text-label-md whitespace-nowrap cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}
    </section>
  );
}
