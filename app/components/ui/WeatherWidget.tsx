'use client';

import React, { useEffect, useState, useCallback, useRef, useSyncExternalStore } from 'react';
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

function subscribeEdition(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('editionchange', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('editionchange', callback);
  };
}

function getSavedEdition() {
  return window.localStorage.getItem('preferred-edition') || 'patna';
}

function getServerEdition() { return 'patna'; }

export default function WeatherWidget() {
  const pathname = usePathname();
  const savedEdition = useSyncExternalStore(subscribeEdition, getSavedEdition, getServerEdition);
  const parts = pathname.split('/');
  const editionIndex = parts.indexOf('edition');
  const slug = (editionIndex !== -1 && parts[editionIndex + 1]) || savedEdition;
  const lastFetch = useRef({ slug: '', time: 0 });
  const [result, setResult] = useState<{ slug: string; data: WeatherData | null } | null>(null);

  const fetchWeather = useCallback(async (signal: AbortSignal) => {
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(slug)}`, { signal });
      if (!res.ok) return;
      const json = await res.json();
      if (!signal.aborted && json?.data) {
        setResult({ slug, data: json.data });
      }
    } catch {
      // Keep showing last known data
    } finally {
      if (!signal.aborted) setResult(previous => previous?.slug === slug ? previous : { slug, data: previous?.data ?? null });
    }
  }, [slug]);

  // Fetch on mount + whenever city changes, then refresh every 5 min
  useEffect(() => {
    const controller = new AbortController();
    const refresh = () => {
      if (!document.hidden && window.matchMedia('(min-width: 640px)').matches &&
          (lastFetch.current.slug !== slug || Date.now() - lastFetch.current.time >= 5 * 60 * 1000)) {
        lastFetch.current = { slug, time: Date.now() };
        fetchWeather(controller.signal);
      }
    };
    refresh();
    const interval = setInterval(refresh, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', refresh);
    const media = window.matchMedia('(min-width: 640px)');
    media.addEventListener('change', refresh);
    return () => { controller.abort(); lastFetch.current = { slug: '', time: 0 }; clearInterval(interval); document.removeEventListener('visibilitychange', refresh); media.removeEventListener('change', refresh); };
  }, [fetchWeather, slug]);

  const weather = result?.slug === slug ? result.data : null;
  if (!weather) {
    return (
      <div className="hidden sm:flex items-center gap-2 text-white/50 text-xs pl-2 border-l border-white/10 animate-pulse select-none">
        <FiCloud className="w-4 h-4" />
        <span>Loading…</span>
      </div>
    );
  }


  return (
    <div
      className="hidden sm:flex items-center gap-2 text-white/80 hover:text-white transition-colors py-1 pl-2 border-l border-white/10 text-xs select-none cursor-default"
      title={`${weather.city}: ${weather.temp}°C ${weather.condition} | Humidity ${weather.humidity}% | Wind ${weather.windSpeed} km/h`}
    >
      {React.createElement(getWeatherIcon(weather.weatherCode), { className: 'w-4 h-4 text-[var(--color-brand-gold)]' })}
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
