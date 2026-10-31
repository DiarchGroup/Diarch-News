import { NextResponse } from 'next/server';

export interface MarketDataItem {
  name: string;
  symbol: string;
  value: number;
  changeAmount: number;
  changePercent: number;
}

// In-memory cache to avoid hammering upstream APIs
let cachedData: MarketDataItem[] | null = null;
let cacheTimestamp = 0;
const CACHE_DURATION_MS = 3 * 60 * 1000; // 3 minutes

async function fetchYahooQuote(ticker: string): Promise<{ price: number; change: number; changePercent: number } | null> {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?range=1d&interval=1d`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;

    const json = await res.json();
    const meta = json?.chart?.result?.[0]?.meta;
    if (!meta) return null;

    const price = meta.regularMarketPrice ?? 0;
    const prevClose = meta.chartPreviousClose ?? meta.previousClose ?? price;
    const change = price - prevClose;
    const changePercent = prevClose ? (change / prevClose) * 100 : 0;

    return { price, change, changePercent };
  } catch {
    return null;
  }
}

async function fetchBitcoin(): Promise<{ price: number; change: number; changePercent: number } | null> {
  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true',
      { signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return null;

    const json = await res.json();
    const price = json?.bitcoin?.usd ?? 0;
    const changePercent = json?.bitcoin?.usd_24h_change ?? 0;
    const change = price * (changePercent / 100);

    return { price, change, changePercent };
  } catch {
    return null;
  }
}

async function fetchUsdInr(): Promise<{ price: number; change: number; changePercent: number } | null> {
  try {
    // Use Yahoo for USD/INR as well
    return await fetchYahooQuote('USDINR=X');
  } catch {
    return null;
  }
}

// Indian 24K retail gold trades above international spot due to
// import duty (~6%) + GST (3%) + local premium. Tune against a local
// retail rate (e.g. GoodReturns / Google) if it drifts.
const INDIA_GOLD_PREMIUM = 1.18;

async function fetchGoldIndia(usdInrPromise: ReturnType<typeof fetchUsdInr>): Promise<{ price: number; change: number; changePercent: number } | null> {
  try {
    // MCX Gold futures on Yahoo
    const result = await fetchYahooQuote('GC=F');
    if (!result) return null;

    // International gold is in USD per troy ounce. Convert to INR per 10g.
    // 1 troy oz = 31.1035g → 10g factor = 10 / 31.1035
    const usdInr = await usdInrPromise;
    const exchangeRate = usdInr?.price ?? 95.72;
    const pricePerGram = (result.price / 31.1035) * exchangeRate * INDIA_GOLD_PREMIUM;
    const pricePer10g = Math.round(pricePerGram * 10);

    const prevPrice = (result.price - result.change);
    const prevPer10g = Math.round(((prevPrice / 31.1035) * exchangeRate * INDIA_GOLD_PREMIUM) * 10);
    const change = pricePer10g - prevPer10g;
    const changePercent = prevPer10g ? (change / prevPer10g) * 100 : 0;

    return { price: pricePer10g, change, changePercent };
  } catch {
    return null;
  }
}

// Hardcoded fallbacks based on latest known values (May 2026)
const FALLBACK_DATA: MarketDataItem[] = [
  { name: 'NIFTY 50', symbol: '', value: 23719.30, changeAmount: 124.50, changePercent: 0.53 },
  { name: 'SENSEX', symbol: '', value: 75415.35, changeAmount: 358.40, changePercent: 0.48 },
  { name: 'NIFTY BANK', symbol: '', value: 49245.80, changeAmount: -88.30, changePercent: -0.18 },
  { name: 'GOLD (24K/10g)', symbol: '₹', value: 159060, changeAmount: -210, changePercent: -0.13 },
  { name: 'BITCOIN', symbol: '$', value: 77000, changeAmount: 1450, changePercent: 1.92 },
  { name: 'USD/INR', symbol: '₹', value: 95.72, changeAmount: 0.04, changePercent: 0.04 },
];

async function fetchAllMarketData(): Promise<{ data: MarketDataItem[]; complete: boolean }> {
  const usdInrPromise = fetchUsdInr();
  const [nifty, sensex, niftyBank, gold, btc, usdInr] = await Promise.all([
    fetchYahooQuote('^NSEI'),
    fetchYahooQuote('^BSESN'),
    fetchYahooQuote('^NSEBANK'),
    fetchGoldIndia(usdInrPromise),
    fetchBitcoin(),
    usdInrPromise,
  ]);

  const results: MarketDataItem[] = [];

  const push = (
    name: string,
    symbol: string,
    fetched: { price: number; change: number; changePercent: number } | null,
    fallbackIndex: number,
  ) => {
    if (fetched && fetched.price > 0) {
      results.push({
        name,
        symbol,
        value: Number(fetched.price.toFixed(2)),
        changeAmount: Number(fetched.change.toFixed(2)),
        changePercent: Number(fetched.changePercent.toFixed(2)),
      });
    } else {
      results.push(FALLBACK_DATA[fallbackIndex]);
    }
  };

  push('NIFTY 50', '', nifty, 0);
  push('SENSEX', '', sensex, 1);
  push('NIFTY BANK', '', niftyBank, 2);
  push('GOLD (24K/10g)', '₹', gold, 3);
  push('BITCOIN', '$', btc, 4);
  push('USD/INR', '₹', usdInr, 5);

  return { data: results, complete: [nifty, sensex, niftyBank, gold, btc, usdInr].every(item => item && item.price > 0) };
}

export async function GET() {
  const now = Date.now();

  // Return cached data if fresh
  if (cachedData && now - cacheTimestamp < CACHE_DURATION_MS) {
    return NextResponse.json({ data: cachedData, cached: true, updatedAt: new Date(cacheTimestamp).toISOString() }, { headers: { 'Cache-Control': `public, max-age=0, s-maxage=${Math.max(1, Math.floor((CACHE_DURATION_MS - (now - cacheTimestamp)) / 1000))}` } });
  }

  try {
    const { data, complete } = await fetchAllMarketData();
    if (complete) {
      cachedData = data;
      cacheTimestamp = now;
    }
    return NextResponse.json({ data, cached: false, updatedAt: new Date(now).toISOString() }, complete ? { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=180' } } : undefined);
  } catch {
    // If everything fails, return fallback
    return NextResponse.json({ data: cachedData ?? FALLBACK_DATA, cached: true, updatedAt: new Date(cacheTimestamp || now).toISOString() });
  }
}
