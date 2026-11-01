'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

interface MarketItem {
  name: string;
  symbol: string;
  value: number;
  changeAmount: number;
  changePercent: number;
}

const REFRESH_INTERVAL_MS = 3 * 60 * 1000; // Re-fetch every 3 minutes

export default function MarketTicker() {
  const lastFetch = useRef(0);
  const [marketData, setMarketData] = useState<MarketItem[]>([]);
  const [isLive, setIsLive] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchMarketData = useCallback(async () => {
    try {
      const res = await fetch('/api/market');
      if (!res.ok) { setMarketData([]); setIsLive(false); return; }
      const json = await res.json();
      if (json?.data?.length) {
        setMarketData(json.data);
        setIsLive(true);
        setLastUpdated(json.updatedAt);
      } else { setMarketData([]); setIsLive(false); }
    } catch {
      setMarketData([]);
      setIsLive(false);
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const refresh = () => {
      if (!document.hidden && media.matches && Date.now() - lastFetch.current >= REFRESH_INTERVAL_MS) {
        lastFetch.current = Date.now();
        fetchMarketData();
      }
    };
    refresh();
    const interval = setInterval(refresh, REFRESH_INTERVAL_MS);
    document.addEventListener('visibilitychange', refresh);
    media.addEventListener('change', refresh);
    return () => { clearInterval(interval); document.removeEventListener('visibilitychange', refresh); media.removeEventListener('change', refresh); };
  }, [fetchMarketData]);

  const formatNumber = (num: number, isGold: boolean) => {
    return isGold
      ? num.toLocaleString('en-IN', { maximumFractionDigits: 0 })
      : num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  if (marketData.length === 0) return null;

  return (
    <div className="hidden md:flex flex-1 overflow-hidden h-full items-center bg-black/10 dark:bg-white/5 border-x border-white/10 mx-4 max-w-2xl relative">
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[var(--color-surface-dark)] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[var(--color-surface-dark)] to-transparent z-10 pointer-events-none" />

      {/* Tiny live indicator */}
      {isLive && (
        <div className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex items-center gap-1" title={lastUpdated ? `Updated: ${new Date(lastUpdated).toLocaleTimeString()}` : ''}>
          <span className="badge-live-pulse" style={{ width: 5, height: 5 }} />
        </div>
      )}

      <div className="market-ticker-animate whitespace-nowrap flex items-center gap-12 pl-4">
        {/* Render twice for continuous scrolling */}
        {[...marketData, ...marketData].map((item, i) => {
          const isPositive = item.changePercent >= 0;
          const formattedValue = formatNumber(item.value, item.name.includes('GOLD'));
          const formattedChangeAmount = formatNumber(Math.abs(item.changeAmount), item.name.includes('GOLD'));

          return (
            <div key={i} className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold text-[var(--color-brand-silver)]">
              <span className="text-white hover:text-[var(--color-brand-gold)] transition-colors cursor-pointer">{item.name}</span>
              <span className="text-white/80">
                {item.symbol}
                {formattedValue}
              </span>
              <span className={`inline-flex items-center gap-0.5 ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isPositive ? <FiTrendingUp className="w-2.5 h-2.5" /> : <FiTrendingDown className="w-2.5 h-2.5" />}
                {isPositive ? '+' : '-'}
                {item.symbol}
                {formattedChangeAmount} ({isPositive ? '+' : ''}{item.changePercent}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
