/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import HeroCTAs from '@/components/HeroCTAs';
import { PROOF_ITEMS } from '@/data/proofData';
import { VANVEDA_FARM } from '@/data/vanvedaFarm';

/**
 * Server Component - H1 and copy ship in initial HTML for fast LCP.
 */
export default function Hero() {
  return (
    <header id="hero-header" className="relative overflow-hidden pt-32 sm:pt-40 pb-12 sm:pb-16">
      <div
        className="absolute inset-0 -z-20 bg-[#070b14]"
        aria-hidden="true"
        style={{ backgroundColor: 'var(--page-bg, #070b14)' }}
      />
      <div className="absolute inset-0 cyber-grid opacity-20 -z-10 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-1/4 left-1/4 w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] ambient-glow-cyan opacity-45 -z-10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <p
            id="hero-eyebrow"
            className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.14em] uppercase text-teal-400/90 mb-4"
          >
            For Growing Businesses
          </p>

          <h1
            id="hero-heading"
            className="text-center text-[calc(2.25rem*1.05)] sm:text-[calc(3rem*1.05)] lg:text-[calc(3.75rem*1.05)] font-extrabold font-sans tracking-tight text-white leading-[1.1] mb-8"
          >
            <span className="block">More Enquiries.</span>
            <span className="block">More Bookings.</span>
            <span className="block">More Customers.</span>
          </h1>

          <p
            id="hero-subheadline"
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed font-normal"
          >
            We make sure the right people find you, choose you, and book you.
          </p>

          <HeroCTAs />

          <dl className="mt-12 grid grid-cols-3 max-w-lg mx-auto">
            {[
              {
                value: PROOF_ITEMS.find((item) => item.id === 'astrocoach')?.stat ?? '',
                label: 'more leads',
                name: 'AstroCoach',
              },
              {
                value: PROOF_ITEMS.find((item) => item.id === 'valkyre')?.stat ?? '',
                label: 'purchase ROAS',
                name: 'Valkyre',
              },
              {
                value: `${VANVEDA_FARM.campaign.conversionPercent}%`,
                label: 'of enquiries booked',
                name: VANVEDA_FARM.name,
              },
            ].map((stat, index) => (
              <div key={stat.name} className={index > 0 ? 'border-l border-white/10 px-2 sm:px-5' : 'px-2 sm:px-5'}>
                <dd className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">{stat.value}</dd>
                <dt className="mt-1 text-[11px] sm:text-xs leading-snug text-slate-400">
                  {stat.label}
                  <span className="mt-1 block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-teal-400/90">
                    {stat.name}
                  </span>
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}
