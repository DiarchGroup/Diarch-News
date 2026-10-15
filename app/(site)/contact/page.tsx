import type { Metadata } from 'next';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Contact Us',
  alternates: { canonical: '/contact' },
  description: 'Get in touch with the Diarch News editorial team. Reach us by phone or email.',
};

export default function ContactPage() {
  return (
    <div className="container-news py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-black text-[var(--color-text-primary)] mb-2">Contact Us</h1>
        <div className="w-12 h-1 bg-[var(--color-brand-crimson)] mb-8" />

        <p className="text-[var(--color-text-secondary)] text-lg mb-10">
          Have a news tip, story idea, or feedback? We&apos;d love to hear from you. Reach out to
          our editorial team using the details below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <a
            href="tel:+919229266955"
            className="group flex items-start gap-4 p-6 rounded-xl border border-[var(--color-border)] bg-white hover:border-[var(--color-brand-crimson)] transition-colors"
          >
            <div className="w-11 h-11 rounded-full bg-[var(--color-brand-crimson)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-brand-crimson)] transition-colors">
              <FiPhone className="w-5 h-5 text-[var(--color-brand-crimson)] group-hover:text-white transition-colors" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1">
                Phone
              </p>
              <p className="text-base font-semibold text-[var(--color-text-primary)]">
                +91 92292 66955
              </p>
            </div>
          </a>

          <a
            href="mailto:news@diarchnews.com"
            className="group flex items-start gap-4 p-6 rounded-xl border border-[var(--color-border)] bg-white hover:border-[var(--color-brand-crimson)] transition-colors"
          >
            <div className="w-11 h-11 rounded-full bg-[var(--color-brand-crimson)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-brand-crimson)] transition-colors">
              <FiMail className="w-5 h-5 text-[var(--color-brand-crimson)] group-hover:text-white transition-colors" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1">
                Email
              </p>
              <p className="text-base font-semibold text-[var(--color-text-primary)]">
                news@diarchnews.com
              </p>
            </div>
          </a>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-6 space-y-3">
          <div className="flex items-center gap-2">
            <FiMapPin className="w-4 h-4 text-[var(--color-brand-crimson)]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Editorial Office
            </h2>
          </div>
          <p className="text-[var(--color-text-secondary)]">Diarch News</p>
          <p className="text-[var(--color-text-secondary)]">Patna, Bihar, India</p>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-8">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
            News Tips & Whistleblowers
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            If you have confidential information or a news tip you&apos;d like to share securely,
            please email us at{' '}
            <a
              href="mailto:news@diarchnews.com"
              className="text-[var(--color-brand-crimson)] font-medium hover:underline"
            >
              news@diarchnews.com
            </a>
            . All tips are treated with strict confidentiality.
          </p>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-8">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
            Grievance Redressal
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-6">
            For any grievance or complaint regarding our content, reach our grievance officer using
            the details below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <a
              href="tel:+919031689412"
              className="group flex items-start gap-4 p-6 rounded-xl border border-[var(--color-border)] bg-white hover:border-[var(--color-brand-crimson)] transition-colors"
            >
              <div className="w-11 h-11 rounded-full bg-[var(--color-brand-crimson)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-brand-crimson)] transition-colors">
                <FiPhone className="w-5 h-5 text-[var(--color-brand-crimson)] group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1">
                  Grievance Phone
                </p>
                <p className="text-base font-semibold text-[var(--color-text-primary)]">
                  +91 90316 89412
                </p>
              </div>
            </a>

            <a
              href="mailto:diarchnews@gmail.com"
              className="group flex items-start gap-4 p-6 rounded-xl border border-[var(--color-border)] bg-white hover:border-[var(--color-brand-crimson)] transition-colors"
            >
              <div className="w-11 h-11 rounded-full bg-[var(--color-brand-crimson)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-brand-crimson)] transition-colors">
                <FiMail className="w-5 h-5 text-[var(--color-brand-crimson)] group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1">
                  Grievance Email
                </p>
                <p className="text-base font-semibold text-[var(--color-text-primary)] break-all">
                  diarchnews@gmail.com
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
