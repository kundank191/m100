/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { VANVEDA_FARM, farmProof } from '@/data/vanvedaFarm';
import ProfileThroughNovember from '@/components/ProfileThroughNovember';

export default function HeroCustomer() {
  const proof = farmProof();

  return (
    <section id="hero-customer" className="relative py-16 sm:py-24 overflow-hidden bg-[#070b14] border-t border-white/5">
      <div className="absolute top-1/4 right-0 w-[280px] h-[280px] ambient-glow-cyan opacity-30 -z-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <figure className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-white shadow-xl shadow-black/10">
            <div className="px-4 pt-4 sm:px-6 sm:pt-5">
              <p className="text-sm font-semibold text-slate-900">Google calls and visits</p>
              <p className="mt-1 text-xs text-slate-700">July to November 2026</p>
            </div>
            <ProfileThroughNovember />
            <figcaption className="px-3 py-2 text-[11px] text-slate-500 font-mono bg-[#070b14]">
              Nothing in July, August, and September. Then up through November. December is only 1-8 December, so it is left off.
            </figcaption>
          </figure>

          <div className="lg:col-span-5">
            <div className="section-chip mb-4">
              <span>Hero customer</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
              {VANVEDA_FARM.name}
            </h2>
            <p className="mt-2 text-sm font-mono text-slate-400">Farm venue, {VANVEDA_FARM.place}</p>
            <p className="mt-8 text-5xl sm:text-6xl font-extrabold font-display tracking-tight leading-none text-white">
              {proof.stat}
            </p>
            <p className="mt-3 text-lg font-semibold text-white tracking-tight">{proof.unit}</p>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">{proof.detail}</p>

            <Link
              href={VANVEDA_FARM.href}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-teal-400/20 hover:bg-teal-300 transition-colors"
            >
              Read the case study
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
