import { NextRequest, NextResponse } from 'next/server';

interface WeatherResult {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

// City coordinates for all editions
const CITY_COORDS: Record<string, { lat: number; lon: number; label: string }> = {
  delhi:       { lat: 28.6139, lon: 77.2090, label: 'Delhi/NCR' },
  mumbai:      { lat: 19.0760, lon: 72.8777, label: 'Mumbai' },
  kolkata:     { lat: 22.5726, lon: 88.3639, label: 'Kolkata' },
  chennai:     { lat: 13.0827, lon: 80.2707, label: 'Chennai' },
  bengaluru:   { lat: 12.9716, lon: 77.5946, label: 'Bengaluru' },
  hyderabad:   { lat: 17.3850, lon: 78.4867, label: 'Hyderabad' },
  ahmedabad:   { lat: 23.0225, lon: 72.5714, label: 'Ahmedabad' },
  pune:        { lat: 18.5204, lon: 73.8567, label: 'Pune' },
  patna:       { lat: 25.6093, lon: 85.1376, label: 'Patna' },
  lucknow:     { lat: 26.8467, lon: 80.9462, label: 'Lucknow' },
  jaipur:      { lat: 26.9124, lon: 75.7873, label: 'Jaipur' },
  chandigarh:  { lat: 30.7333, lon: 76.7794, label: 'Chandigarh' },
  bhopal:      { lat: 23.2599, lon: 77.4126, label: 'Bhopal' },
  bhubaneswar: { lat: 20.2961, lon: 85.8245, label: 'Bhubaneswar' },
  guwahati:    { lat: 26.1445, lon: 91.7362, label: 'Guwahati' },
};

// WMO Weather interpretation codes → human-readable conditions
function wmoCodeToCondition(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code === 1) return 'Mostly Clear';
  if (code === 2) return 'Partly Cloudy';
  if (code === 3) return 'Overcast';
  if (code >= 45 && code <= 48) return 'Foggy';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code >= 56 && code <= 57) return 'Freezing Drizzle';
  if (code >= 61 && code <= 63) return 'Rain';
  if (code === 65) return 'Heavy Rain';
  if (code >= 66 && code <= 67) return 'Freezing Rain';
  if (code >= 71 && code <= 75) return 'Snowfall';
  if (code === 77) return 'Snow Grains';
  if (code >= 80 && code <= 82) return 'Rain Showers';
  if (code >= 85 && code <= 86) return 'Snow Showers';
  if (code === 95) return 'Thunderstorm';
  if (code >= 96 && code <= 99) return 'Thunderstorm with Hail';
  return 'Unknown';
}

// In-memory cache per city (5 min TTL)
const cache = new Map<string, { data: WeatherResult; ts: number }>();
const CACHE_TTL = 5 * 60 * 1000;

async function fetchWeatherForCity(slug: string): Promise<WeatherResult | null> {
  const coords = CITY_COORDS[slug];
  if (!coords) return null;

  // Check cache
  const cached = cache.get(slug);
  if (cached && Date.now() - cached.ts < CACHE_TTL) {
    return cached.data;
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia%2FKolkata`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;

    const json = await res.json();
    const current = json?.current;
    if (!current) return null;

    const result: WeatherResult = {
      city: coords.label,
      temp: Math.round(current.temperature_2m),
      condition: wmoCodeToCondition(current.weather_code),
      humidity: Math.round(current.relative_humidity_2m),
      windSpeed: Math.round(current.wind_speed_10m),
      weatherCode: current.weather_code,
    };

    cache.set(slug, { data: result, ts: Date.now() });
    return result;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('city') || 'patna';
  const normalizedSlug = slug.toLowerCase().trim();

  if (!CITY_COORDS[normalizedSlug]) {
    return NextResponse.json(
      { error: `Unknown city: ${slug}. Valid cities: ${Object.keys(CITY_COORDS).join(', ')}` },
      { status: 400 }
    );
  }

  const weather = await fetchWeatherForCity(normalizedSlug);

  if (!weather) {
    return NextResponse.json({ error: 'Failed to fetch weather data' }, { status: 502 });
  }

  return NextResponse.json({ data: weather });
}
