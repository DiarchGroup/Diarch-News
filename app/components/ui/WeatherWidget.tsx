'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import {
  FiSun, FiCloud, FiCloudRain, FiCloudLightning,
  FiWind, FiCloudSnow, FiDroplet, FiCloudDrizzle,
} from 'react-icons/fi';

interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

// Map WMO weather codes to icons
function getWeatherIcon(code: number): React.ComponentType<{ className?: string }> {
  if (code === 0 || code === 1) return FiSun;
  if (code === 2 || code === 3) return FiCloud;
  if (code >= 45 && code <= 48) return FiWind;         // fog
  if (code >= 51 && code <= 57) return FiCloudDrizzle;  // drizzle
  if (code >= 61 && code <= 67) return FiCloudRain;     // rain
  if (code >= 71 && code <= 77) return FiCloudSnow;     // snow
  if (code >= 80 && code <= 82) return FiCloudRain;     // showers
  if (code >= 85 && code <= 86) return FiCloudSnow;     // snow showers
  if (code >= 95) return FiCloudLightning;              // thunderstorm
  return FiCloud;
}

function resolveEditionSlug(pathname: string): string {
  // Try extracting from /edition/<slug> in the URL
  const parts = pathname.split('/');
  const editionIdx = parts.indexOf('edition');
  if (editionIdx !== -1 && parts[editionIdx + 1]) {
    return parts[editionIdx + 1];
  }

  // Fall back to localStorage preference
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem('preferred-edition');
    if (saved) return saved;
  }

  return 'patna'; // default edition
}

export default function WeatherWidget() {
  const pathname = usePathname();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [slug, setSlug] = useState('patna');
  const [isLoading, setIsLoading] = useState(true);

  // Resolve which city edition to show weather for
  useEffect(() => {
    setSlug(resolveEditionSlug(pathname));
  }, [pathname]);

  // Also listen for edition changes via localStorage (cross-tab or same-page)
  useEffect(() => {
    const handleStorage = () => {
      const saved = window.localStorage.getItem('preferred-edition');
      if (saved && saved !== slug) {
        setSlug(saved);
      }
    };

    // Poll localStorage every 2s because same-page changes don't fire the storage event
    const poll = setInterval(handleStorage, 2000);
    window.addEventListener('storage', handleStorage);
    return () => {
      clearInterval(poll);
      window.removeEventListener('storage', handleStorage);
    };
  }, [slug]);

  const fetchWeather = useCallback(async () => {
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(slug)}`);
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data) {
        setWeather(json.data);
      }
    } catch {
      // Keep showing last known data
    } finally {
      setIsLoading(false);
    }
  }, [slug]);

  // Fetch on mount + whenever city changes, then refresh every 5 min
  useEffect(() => {
    setIsLoading(true);
    fetchWeather();
    const interval = setInterval(fetchWeather, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchWeather]);

  if (isLoading || !weather) {
    return (
      <div className="hidden sm:flex items-center gap-2 text-white/50 text-xs pl-2 border-l border-white/10 animate-pulse select-none">
        <FiCloud className="w-4 h-4" />
        <span>Loading…</span>
      </div>
    );
  }

  const Icon = getWeatherIcon(weather.weatherCode);

  return (
    <div
      className="hidden sm:flex items-center gap-2 text-white/80 hover:text-white transition-colors py-1 pl-2 border-l border-white/10 text-xs select-none cursor-default"
      title={`${weather.city}: ${weather.temp}°C ${weather.condition} | Humidity ${weather.humidity}% | Wind ${weather.windSpeed} km/h`}
    >
      <Icon className="w-4 h-4 text-[var(--color-brand-gold)]" />
      <span className="font-semibold">{weather.temp}°C</span>
      <span className="opacity-70">{weather.condition}</span>
      <span className="hidden xl:inline-block opacity-40">|</span>
      <span className="hidden xl:inline-flex items-center gap-1 opacity-70">
        <FiDroplet className="w-3 h-3 text-sky-400" />
        {weather.humidity}%
      </span>
    </div>
  );
}
