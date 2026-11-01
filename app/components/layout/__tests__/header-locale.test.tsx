import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Header from '../Header';
import { usePathname } from 'next/navigation';

jest.mock('next/navigation', () => ({ usePathname: jest.fn() }));
jest.mock('../../ui/ThemeContext', () => ({ useTheme: () => ({ theme: 'light', toggleTheme: () => {} }) }));
jest.mock('../../ui/MarketTicker', () => () => null);
jest.mock('../../ui/WeatherWidget', () => () => null);
jest.mock('../../ui/SearchOverlay', () => () => null);
jest.mock('../MegaMenu', () => () => null);
jest.mock('../EditionSelector', () => () => null);

it.each([
  ['/', '/hindi/bihar'], ['/hindi', '/hindi/bihar'], ['/hindi/bihar', '/hindi/bihar'],
  ['/hindi/bihar/story', '/hindi/bihar'], ['/english', '/bihar'], ['/bihar', '/bihar'],
  ['/bihar/story', '/bihar'],
])('renders the correct edition links for %s', (path, href) => {
  (usePathname as jest.Mock).mockReturnValue(path);
  const html = renderToStaticMarkup(<Header />);
  const nav = html.match(/<nav[^>]*aria-label="Main navigation"[\s\S]*?<\/nav>/)?.[0];
  expect(nav).toContain(`href="${href}"`);
});
