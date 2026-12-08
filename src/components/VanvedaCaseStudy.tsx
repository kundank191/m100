/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Link from 'next/link';
import {
  FARM_NOTES,
  VANVEDA_FARM,
  farmHeadlines,
  farmSummary,
  formatCount,
  formatRs,
} from '@/data/vanvedaFarm';

export default function VanvedaCaseStudy() {
  const headlines = farmHeadlines();

  return (
    <article className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-[#070b14]">
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] ambient-glow-cyan opacity-20 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-mono font-bold text-teal-400 uppercase tracking-widest block mb-4">
            Farm venues in India
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight leading-[1.1]">
            {VANVEDA_FARM.name}
          </h1>
          <p className="mt-5 text-base text-slate-300 leading-relaxed">{farmSummary()}</p>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            We started the listing and the ad account from scratch. The listing we maintain is{' '}
            <a
              href={VANVEDA_FARM.listingUrl}
              className="text-teal-400 hover:text-teal-300"
              rel="noopener noreferrer"
              target="_blank"
            >
              {VANVEDA_FARM.listingName}
            </a>
            .
          </p>
        </div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 border-b border-white/10">
          {headlines.map((item) => (
            <div key={item.unit} className="border-t border-white/10 py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <p className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-none">
                {item.stat}
              </p>
              <p className="mt-2 text-base font-semibold text-white">{item.unit}</p>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 sm:mt-16 max-w-3xl">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">How to read this</h2>
          <div className="mt-4 border-b border-white/10">
            {FARM_NOTES.map((note) => (
              <p key={note} className="border-t border-white/10 py-4 text-base text-slate-300 leading-relaxed">
                {note}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
            WhatsApp campaign by ad set
          </h2>
          <p className="mt-3 max-w-3xl text-base text-slate-300 leading-relaxed">
            {VANVEDA_FARM.campaign.name}. Result type: {VANVEDA_FARM.campaign.result}.
          </p>
          <div className="mt-6 overflow-x-auto border-t border-white/10">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <th className="py-3 pr-4 font-bold">Ad set</th>
                  <th className="py-3 pr-4 font-bold">Status</th>
                  <th className="py-3 pr-4 font-bold">Conversations</th>
                  <th className="py-3 pr-4 font-bold">Cost</th>
                  <th className="py-3 pr-4 font-bold">Daily budget</th>
                  <th className="py-3 pr-4 font-bold">Spent</th>
                  <th className="py-3 pr-4 font-bold">Impressions</th>
                  <th className="py-3 pr-4 font-bold">Reach</th>
                  <th className="py-3 font-bold">Schedule</th>
                </tr>
              </thead>
              <tbody>
                {VANVEDA_FARM.adSets.map((set) => (
                  <tr key={set.id} className="border-b border-white/10 text-slate-300">
                    <th className="py-3 pr-4 font-semibold text-white" scope="row">
                      {set.name}
                    </th>
                    <td className="py-3 pr-4">{set.on ? 'On' : 'Off'}</td>
                    <td className="py-3 pr-4 font-mono">{formatCount(set.conversations)}</td>
                    <td className="py-3 pr-4 font-mono">{formatRs(set.costPerResult, 2)}</td>
                    <td className="py-3 pr-4 font-mono">{formatRs(set.dailyBudget, 0)}</td>
                    <td className="py-3 pr-4 font-mono">{formatRs(set.spent, 2)}</td>
                    <td className="py-3 pr-4 font-mono">{formatCount(set.impressions)}</td>
                    <td className="py-3 pr-4 font-mono">{formatCount(set.reach)}</td>
                    <td className="py-3 whitespace-nowrap">{set.schedule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">Screenshots</h2>
          <div className="mt-6 space-y-8">
            {VANVEDA_FARM.shots.map((shot) => (
              <figure key={shot.src}>
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="w-full h-auto rounded-xl border border-white/10 bg-white"
                />
                <figcaption className="mt-3 text-sm text-slate-400 leading-relaxed">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Link
            href="/?topic=growth#contact"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-white/5 hover:bg-teal-50 transition-colors"
          >
            Book an audit
          </Link>
          <Link href="/#proof" className="text-sm font-semibold text-teal-400 hover:text-teal-300">
            All case studies
          </Link>
        </div>
      </div>
    </article>
  );
}
