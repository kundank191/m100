/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { RITU_SHARMA } from '@/data/rituSharma';
import {
  VANVEDA_FARM,
  adsResultLines,
  adsStory,
  campaignDays,
  campaignWindow,
  campaignWindowLong,
  closingStory,
  conversionLine,
  farmDek,
  farmFaqs,
  farmStudyTitle,
  formatCount,
  formatRs,
  leadsPerDay,
  profileActivityLines,
  profileResult,
  profileShape,
  profileStory,
  profileWindow,
  profileWindowLong,
  qualityStory,
} from '@/data/vanvedaFarm';

function Shot({
  shot,
  eager = false,
}: {
  shot: (typeof VANVEDA_FARM.shots)[number];
  eager?: boolean;
}) {
  return (
    <figure className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white">
      <img
        src={shot.src}
        srcSet={shot.srcSet}
        sizes="(max-width: 768px) 100vw, 720px"
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        loading={eager ? undefined : 'lazy'}
        decoding={eager ? undefined : 'async'}
        className="block w-full max-w-full h-auto"
      />
      <figcaption className="px-3 py-2 text-sm italic text-slate-500">{shot.caption}</figcaption>
    </figure>
  );
}

export default function VanvedaCaseStudy() {
  const campaign = VANVEDA_FARM.campaign;
  const profile = VANVEDA_FARM.profile;
  const [googleShot, adsShot] = VANVEDA_FARM.shots;
  const windowLabel = campaignWindow();
  const rows = [
    {
      metric: 'WhatsApp leads',
      result: `0 in September -> ${formatCount(campaign.conversations)}`,
      window: windowLabel,
    },
    {
      metric: 'Conversion to booking',
      result: conversionLine(),
      window: windowLabel,
    },
    {
      metric: 'Cost per WhatsApp lead',
      result: formatRs(campaign.costPerResult, 0),
      window: `${formatCount(campaignDays())} days`,
    },
    {
      metric: 'Amount spent',
      result: formatRs(campaign.spent, 0),
      window: windowLabel,
    },
    {
      metric: 'Pace',
      result: `~${formatCount(leadsPerDay())} leads a day`,
      window: `${formatCount(campaignDays())} days`,
    },
    {
      metric: 'People reached',
      result: `${formatCount(campaign.reach)} (from ${formatCount(campaign.impressions)} impressions)`,
      window: windowLabel,
    },
    {
      metric: 'Google interactions',
      result: `0 (Jul-Sep) -> ${formatCount(profile.interactions)}`,
      window: profileWindow(),
    },
  ];

  return (
    <article className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto overflow-x-clip">
      <Link
        href="/case-studies"
        className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-teal-400 hover:text-teal-300 mb-8"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        Case studies
      </Link>

      <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
        {farmStudyTitle()}
      </h1>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
        <img
          src={RITU_SHARMA.photo.src}
          width={28}
          height={28}
          alt=""
          className="h-7 w-7 rounded-full object-cover"
        />
        <a
          href={RITU_SHARMA.linkedin}
          className="font-medium text-white underline underline-offset-2 hover:text-teal-300"
          rel="noopener noreferrer"
          target="_blank"
        >
          {RITU_SHARMA.name}
        </a>
        <span className="h-1 w-1 rounded-full bg-slate-500" aria-hidden="true" />
        <time className="font-mono">through {VANVEDA_FARM.reportThrough}</time>
      </div>
      <p className="mt-4 mb-10 text-lg text-slate-300 leading-relaxed">{farmDek()}</p>

      <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">The client</h2>
      <div className="mt-4 space-y-3 text-base text-slate-300 leading-relaxed">
        <p>
          {VANVEDA_FARM.name} is a farm venue in {VANVEDA_FARM.place} that hosts events and functions. Like most
          venues, it earns on bookings, not on clicks or page views - so the number that matters is how many real
          enquiries turn into events.
        </p>
        <p>
          Mach100 ran the full engagement: the WhatsApp ad campaign and the Google Business Profile. The work was
          led by{' '}
          <a
            href={RITU_SHARMA.linkedin}
            className="font-medium text-white underline underline-offset-2 hover:text-teal-300"
            rel="noopener noreferrer"
            target="_blank"
          >
            {RITU_SHARMA.name}
          </a>
          .
        </p>
      </div>

      <h2 className="mt-12 text-xl sm:text-2xl font-bold font-display text-white tracking-tight">The challenge</h2>
      <div className="mt-4 space-y-3 text-base text-slate-300 leading-relaxed">
        <p>When we started, the venue was effectively invisible online.</p>
        <ul className="list-disc space-y-3 pl-5">
          <li>
            From July through September 2026, the Google listing recorded no calls and no visits. There was no
            recent activity to build on.
          </li>
          <li>
            The WhatsApp ad account was empty on {campaign.started}, the day the campaign began - no history.
          </li>
        </ul>
        <p>
          We were starting from zero on both fronts. That also meant the results below came entirely from the work,
          with nothing inherited.
        </p>
      </div>
      <Shot shot={googleShot} eager />

      <h2 className="mt-12 text-xl sm:text-2xl font-bold font-display text-white tracking-tight">What we did</h2>
      <div className="mt-6 space-y-8 text-base text-slate-300 leading-relaxed">
        <div>
          <h3 className="text-lg font-semibold text-white">
            1. Launch WhatsApp ads built for conversations, not clicks
          </h3>
          <p className="mt-3">{adsStory()}</p>
          <p className="mt-4">Over {formatCount(campaignDays())} days:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {adsResultLines().map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <Shot shot={adsShot} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">2. Build and maintain the Google Business Profile</h3>
          <p className="mt-3">{profileStory()}</p>
          <p className="mt-4">{profileResult()}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {profileActivityLines().map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-4">{profileShape()}</p>
          <p className="mt-4">
            The listing is{' '}
            <a
              href={VANVEDA_FARM.listingUrl}
              className="text-teal-400 underline underline-offset-2 hover:text-teal-300"
              rel="noopener noreferrer"
              target="_blank"
            >
              {VANVEDA_FARM.listingName}
            </a>
            .
          </p>
        </div>
      </div>

      <h2 className="mt-12 text-xl sm:text-2xl font-bold font-display text-white tracking-tight">The results</h2>
      <div className="mt-6 border-y border-white/15 text-sm">
        <div className="hidden sm:grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,1fr)] gap-3 py-2 text-xs font-mono uppercase tracking-wider text-slate-400">
          <div>Metric</div>
          <div>Result</div>
          <div>Window</div>
        </div>
        {rows.map((row) => (
          <div
            key={row.metric}
            className="grid grid-cols-1 gap-1 border-t border-white/10 py-3 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,1fr)] sm:gap-3"
          >
            <div className="font-semibold text-white">{row.metric}</div>
            <div className="text-slate-200">{row.result}</div>
            <div className="text-slate-400">{row.window}</div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
        Why these were high-quality leads
      </h2>
      <p className="mt-4 text-base text-slate-300 leading-relaxed">{qualityStory()}</p>

      <h2 className="mt-12 text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
        What this means for you
      </h2>
      <p className="mt-4 text-base text-slate-300 leading-relaxed">{closingStory()}</p>
      <Link
        href="/?topic=growth#contact"
        className="mt-8 inline-flex items-center rounded-full bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-teal-400/20 hover:bg-teal-300 transition-colors"
      >
        Book an audit
      </Link>

      <h2 className="mt-12 text-xl sm:text-2xl font-bold font-display text-white tracking-tight">FAQs</h2>
      <div className="mt-4 border-b border-white/15 text-base text-slate-300 leading-relaxed">
        {farmFaqs().map((item) => (
          <details key={item.question} className="group border-t border-white/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
              {item.question}
              <span className="font-mono text-slate-400 group-open:hidden" aria-hidden="true">+</span>
              <span className="hidden font-mono text-slate-400 group-open:inline" aria-hidden="true">-</span>
            </summary>
            <p className="pb-4">{item.answer}</p>
          </details>
        ))}
      </div>

      <p className="mt-10 text-sm italic text-slate-400 leading-relaxed">
        Sources: Meta Ads Manager (WhatsApp campaign), {campaignWindowLong()}. Google Business Profile
        interactions, {profileWindowLong()}.
      </p>
    </article>
  );
}
