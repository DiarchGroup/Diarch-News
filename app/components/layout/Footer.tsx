import Link from 'next/link';
import { FiTwitter, FiFacebook, FiInstagram, FiYoutube, FiRss } from 'react-icons/fi';
import { sections } from '@/lib/mock-data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const primarySections = sections.slice(0, 6);
  const moreSections = sections.slice(6);

  const companyLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '/careers' },
    { label: 'Advertise', href: '/advertise' },
    { label: 'E-Paper', href: '/epaper' },
  ];

  return (
    <footer className="bg-[var(--color-surface-dark)] text-white mt-auto py-8">
      {/* Main footer */}
      <div className="container-news py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-1 -mt-2">
            <Link href="/" className="inline-block mb-4">
              <div className="flex items-center">
                <div className="flex flex-col items-center leading-none">
                  <span className="text-[0.5rem] font-bold tracking-[0.15em] text-[var(--color-brand-gold)] bg-[var(--color-brand-gold)]/10 px-2 py-0.5 rounded-t-sm">
                    DIARCH
                  </span>
                  <span className="text-2xl font-black text-[var(--color-brand-crimson)] -mt-0.5 font-display">
                    D
                  </span>
                  <span className="text-[0.5rem] font-bold tracking-[0.2em] text-white bg-[var(--color-brand-navy)] px-2 py-0.5 rounded-b-sm -mt-0.5">
                    NEWS
                  </span>
                </div>
                <div className="ml-1.5">
                  <span className="text-lg font-extrabold text-white tracking-tight">Diarch</span>
                  <span className="text-lg font-extrabold text-[var(--color-brand-crimson)] tracking-tight ml-0.5">News</span>
                </div>
              </div>
            </Link>
            <p className="text-sm text-[var(--color-brand-silver)] leading-relaxed mb-4">
              India&apos;s trusted source for breaking news, in-depth analysis, and comprehensive coverage across politics, business, technology, sports, and entertainment.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: FiTwitter, label: 'Twitter', href: '#' },
                { icon: FiFacebook, label: 'Facebook', href: '#' },
                { icon: FiInstagram, label: 'Instagram', href: '#' },
                { icon: FiYoutube, label: 'YouTube', href: '#' },
                { icon: FiRss, label: 'RSS Feed', href: '/feed.xml' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-brand-crimson)] transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Sections */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-brand-gold)] mb-4">
              Sections
            </h3>
            <ul className="space-y-2">
              {primarySections.map((s) => (
                <li key={s._id}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-sm text-[var(--color-brand-silver)] hover:text-white transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Sections */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-brand-gold)] mb-4">
              More Sections
            </h3>
            <ul className="space-y-2">
              {moreSections.map((s) => (
                <li key={s._id}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-sm text-[var(--color-brand-silver)] hover:text-white transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-brand-gold)] mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-brand-silver)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 mt-8 py-4 -mb-8">
        <div className="container-news flex flex-col sm:flex-row items-center justify-between py-4 gap-2">
          <p className="text-xs text-[var(--color-brand-silver)]">
            © {currentYear} Diarch News. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[var(--color-brand-silver)]">
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
