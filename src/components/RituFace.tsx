/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RITU_SHARMA } from '@/data/rituSharma';

function Portrait() {
  const photo = RITU_SHARMA.photo;
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-[2rem] bg-[#f5c400]">
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        className="h-auto w-full"
      />
    </div>
  );
}

function ProfileCopy() {
  return (
    <div>
      <div className="section-chip mb-4">
        <span>Who you work with</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
        {RITU_SHARMA.name}
      </h2>
      <p className="mt-2 text-sm font-mono text-slate-400">
        {RITU_SHARMA.role}
      </p>
      <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-xl">{RITU_SHARMA.lead}</p>
      <ul className="mt-8 space-y-3">
        {RITU_SHARMA.points.map((point) => (
          <li key={point.title} className="rounded-xl glass-panel px-4 py-3">
            <p className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-teal-400">{point.title}</p>
            <p className="mt-1 text-sm sm:text-base text-slate-300 leading-relaxed">{point.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-teal-400/20 hover:bg-teal-300 transition-colors"
        >
          Book an audit
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a
          href={RITU_SHARMA.linkedin}
          className="text-sm font-semibold text-teal-400 underline underline-offset-2 hover:text-teal-300"
          rel="noopener noreferrer"
          target="_blank"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

export default function RituFace({ compact = false }: { compact?: boolean }) {
  const grid = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
      <div className="lg:col-span-5 flex justify-center lg:justify-start">
        <Portrait />
      </div>
      <div className="lg:col-span-7">
        <ProfileCopy />
      </div>
    </div>
  );

  if (compact) {
    return <div className="mt-14 sm:mt-16">{grid}</div>;
  }

  return (
    <section id="team" className="relative py-16 sm:py-24 overflow-hidden bg-[#070b14] border-t border-white/5">
      <div className="absolute top-1/3 left-0 w-[280px] h-[280px] ambient-glow-cyan opacity-30 -z-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{grid}</div>
    </section>
  );
}
