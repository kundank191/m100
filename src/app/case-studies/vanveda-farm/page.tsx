/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Metadata } from 'next';
import VanvedaCaseStudy from '@/components/VanvedaCaseStudy';
import { breadcrumbJsonLd } from '@/lib/site';

const TITLE = 'Vanveda Farm case study';
const DESCRIPTION =
  'Vanveda Farm in Gurgaon: 633 WhatsApp conversations at Rs 45.71, and 449 Google Business Profile interactions, from an empty profile and a new ad account.';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Mach100` },
  description: DESCRIPTION,
  alternates: { canonical: '/case-studies/vanveda-farm' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/case-studies/vanveda-farm',
  },
};

export default function VanvedaFarmPage() {
  const crumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Vanveda Farm', path: '/case-studies/vanveda-farm' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <VanvedaCaseStudy />
    </>
  );
}
