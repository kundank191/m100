/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Metadata } from 'next';
import VanvedaCaseStudy from '@/components/VanvedaCaseStudy';
import { VANVEDA_FARM, farmDek, farmFaqs, farmStudyTitle } from '@/data/vanvedaFarm';
import { breadcrumbJsonLd, SITE_NAME, SITE_URL } from '@/lib/site';

const TITLE = farmStudyTitle();
const DESCRIPTION = farmDek();

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Mach100` },
  description: DESCRIPTION,
  alternates: { canonical: VANVEDA_FARM.href },
  openGraph: {
    type: 'article',
    title: TITLE,
    description: DESCRIPTION,
    url: VANVEDA_FARM.href,
    images: [{ url: VANVEDA_FARM.shots[0].src, alt: VANVEDA_FARM.shots[0].alt }],
  },
};

export default function VanvedaFarmPage() {
  const crumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Case studies', path: '/case-studies' },
    { name: VANVEDA_FARM.name, path: VANVEDA_FARM.href },
  ]);
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: farmFaqs().map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: [`${SITE_URL}${VANVEDA_FARM.shots[0].src}`],
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${VANVEDA_FARM.href}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <VanvedaCaseStudy />
    </>
  );
}
