/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Ritu Sharma is the person customers meet for ads.
 * Points are from her own account of the work: 15+ years, Accenture
 * Google Ads accounts, Mylo, and Publicis Sapient. No institute metrics.
 */
export const RITU_SHARMA = {
  name: 'Ritu Sharma',
  role: 'Performance marketing',
  linkedin: 'https://www.linkedin.com/in/ritu-sharma-91b46446/',
  photo: {
    src: '/team/ritu-sharma.webp',
    width: 800,
    height: 775,
    alt: 'Ritu Sharma',
  },
  lead: 'Ritu leads the ads. 15+ years on Google Ads, Meta ads, and SEO, from global brand accounts to ecommerce.',
  points: [
    {
      title: '15+ years',
      text: 'Google Ads, Meta ads, and SEO.',
    },
    {
      title: 'Brand accounts',
      text: 'At Accenture she optimized Google Ads for Airbnb, Disney, Hilton, and Avis.',
    },
    {
      title: 'Ecommerce',
      text: 'Head of ecommerce marketing at Mylo. Senior media planner at Publicis Sapient before that.',
    },
  ],
} as const;
