/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Link from 'next/link';
import { PROOF_ITEMS } from '@/data/proofData';
import { VANVEDA_FARM, farmLead } from '@/data/vanvedaFarm';
import RituFace from '@/components/RituFace';

const ENGINEERING = [
  {
    label: 'DoorDash',
    text: 'AI-driven automated workflows on enterprise logistics and food delivery, and financial data pipelines handling high transaction volume.',
  },
  {
    label: 'Mylo',
    text: 'Recommendation engines, personalization pipelines, and the A/B testing setup behind the move from 20 to 1,000+ daily orders and from 100K to 250K daily active users.',
  },
];

export default function About() {
  const cover = VANVEDA_FARM.shots[0];

  return (
    <section id="about" className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-[#070b14]">
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] ambient-glow-cyan opacity-20 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-mono font-bold text-teal-400 uppercase tracking-widest block mb-4">
            About
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight leading-[1.1]">
            More customers, and less daily manual work
          </h1>
          <p className="mt-5 text-base text-slate-300 leading-relaxed">
            We run Google and Meta ads and fix the pages so more visitors become buyers. We also build the systems
            that reply to leads and handle rent, ledgers, payouts, and the daily work.
          </p>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Led by an Ex-DoorDash engineer who took Mylo from 20 to 1,000+ orders a day. Ritu Sharma leads the ads.
            Live in production, not a slide deck.
          </p>
        </div>

        <RituFace compact />

        <div className="mt-14 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">Achievements</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 border-b border-white/10">
            {PROOF_ITEMS.map((item) => (
              <article key={item.id} className="border-t border-white/10 py-6 sm:px-6 sm:odd:pl-0 sm:even:pr-0">
                <p className="text-sm font-mono font-bold uppercase tracking-[0.14em] text-slate-400">{item.kicker}</p>
                <p className="mt-3 text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-none">
                  {item.stat}
                </p>
                <p className="mt-2 text-base font-semibold text-white">{item.unit}</p>
                <p className="mt-3 text-base text-slate-300 leading-relaxed">{item.detail}</p>
              </article>
            ))}
          </div>
          <Link
            href={VANVEDA_FARM.href}
            className="mt-8 flex flex-col sm:flex-row sm:items-center overflow-hidden rounded-2xl glass-panel glass-panel-hover"
          >
            <img
              src={cover.src}
              alt=""
              width={cover.width}
              height={cover.height}
              className="w-full sm:w-72 h-auto bg-white"
            />
            <span className="p-6">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-teal-400">
                Hero customer
              </span>
              <span className="mt-2 block text-xl font-bold font-display text-white">{VANVEDA_FARM.name}</span>
              <span className="mt-2 block text-base text-slate-300 leading-relaxed">{farmLead()}</span>
              <span className="mt-4 inline-flex text-sm font-semibold text-teal-400">Read the case study</span>
            </span>
          </Link>
        </div>

        <div className="mt-14 sm:mt-16 max-w-3xl">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
            Where the engineering comes from
          </h2>
          <div className="mt-4 border-b border-white/10">
            {ENGINEERING.map((item) => (
              <div key={item.label} className="border-t border-white/10 py-5">
                <h3 className="text-sm font-mono font-bold uppercase tracking-[0.14em] text-white">{item.label}</h3>
                <p className="mt-2 text-base text-slate-300 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <Link
            href="/#contact"
            className="mt-8 inline-flex items-center rounded-full bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-teal-400/20 hover:bg-teal-300 transition-colors"
          >
            Book an audit
          </Link>
        </div>
      </div>
    </section>
  );
}
