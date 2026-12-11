import { useState } from 'react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#live-home', label: 'Home' },
  { href: '#current-weather', label: 'Current Weather' },
  { href: '#hourly-forecast', label: 'Hourly Forecast' },
  { href: '#daily-forecast', label: '7-Day Forecast' },
  { href: '#monsoon-tracker', label: 'Monsoon Updates' },
  { href: '#air-quality', label: 'Air Quality' },
  { href: '#about', label: 'About' },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#live-home');

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/85 dark:bg-dark-surface-container-low/85 backdrop-blur-md border-b border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-[0_4px_20px_-6px_rgba(11,37,69,0.06)]">
      <div className="max-w-[1360px] mx-auto px-lg sm:px-xl py-md flex items-center justify-between gap-lg">
        {/* BHARAT WEATHER Logo */}
        <a
          href="#live-home"
          onClick={() => handleLinkClick('#live-home')}
          className="flex items-center gap-md shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-sm"
        >
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-light-primary to-light-secondary flex items-center justify-center shadow-sm relative overflow-hidden">
            <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="19" cy="12" r="5" fill="#F97316" />
              <path
                d="M8 22.5C8 19.4624 10.4624 17 13.5 17C14.111 17 14.699 17.0994 15.249 17.283C16.121 15.344 18.068 14 20.333 14C23.463 14 26 16.537 26 19.667C26 22.612 23.688 25 20.778 25H13.5C10.4624 25 8 23.8807 8 22.5Z"
                fill="#FFFFFF"
                fillOpacity="0.95"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tracking-tight leading-none whitespace-nowrap">
              BHARAT WEATHER
            </span>
            <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary mt-xs leading-none whitespace-nowrap">
              LIVE API · OPEN-METEO INDIA
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-xs">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={
                  isActive
                    ? 'px-md py-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0'
                    : 'px-md py-sm rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-body text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0'
                }
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Utility, Theme Toggle & Mobile Menu Trigger */}
        <div className="flex items-center gap-sm shrink-0">
          <div className="hidden sm:flex items-center gap-xs px-md py-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <span id="live-status-dot" className="w-2 h-2 rounded-full bg-aqi-good" aria-hidden="true" />
            <span id="live-status-text" className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap">
              LIVE · IST
            </span>
          </div>
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark and light theme"
            aria-pressed={isDark}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary cursor-pointer"
          >
            <span id="theme-toggle-icon" className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <button
            id="mobile-nav-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md px-lg py-md"
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 sm:grid-cols-4 gap-xs">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={
                    isActive
                      ? 'px-md py-sm rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-md'
                      : 'px-md py-sm rounded-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-body text-label-md'
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
