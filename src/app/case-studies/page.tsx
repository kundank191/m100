/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, farmLead, VANVEDA_FARM } from '@/data/vanvedaFarm';
import { breadcrumbJsonLd } from '@/lib/site';

const TITLE = 'Case studies';
const DESCRIPTION = `Client work we can show. ${VANVEDA_FARM.name} is the hero customer. ${farmLead()}`;

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Mach100` },
  description: DESCRIPTION,
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/case-studies',
  },
};

export default function CaseStudiesPage() {
  const crumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Case studies', path: '/case-studies' },
  ]);

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <div className="section-chip mb-4">
        <span>Client work</span>
      </div>
      <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight mb-3">
        Case studies
      </h1>
      <p className="text-slate-400 text-base max-w-2xl mb-8 sm:mb-10 leading-relaxed">
        Engagements we can show in full. Open a card for the numbers and the account screenshots.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CASE_STUDIES.map((study) => {
          const cover = study.shots[0];
          return (
            <Link
              key={study.id}
              href={study.href}
              className="text-left rounded-2xl glass-panel glass-panel-hover overflow-hidden group block"
            >
              <div className="bg-white">
                <img
                  src={cover.src}
                  srcSet={cover.srcSet}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  width={cover.width}
                  height={cover.height}
                  alt=""
                  className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {study.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono text-teal-400/90">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-lg font-bold font-display text-white group-hover:text-teal-300 transition-colors mb-2">
                  {study.name}
                </h2>
                <p className="text-base text-slate-400 leading-relaxed mb-4">{farmLead()}</p>
                <span className="inline-flex items-center gap-1 text-teal-400 text-[11px] font-semibold">
                  Read
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
