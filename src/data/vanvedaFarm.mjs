/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Vanveda Farm, a venue in Gurgaon. Figures are the 8 December 2026 exports:
 * Meta campaign Vanveda Farm_Lead_Gen_Whatsapp_Oct - 26, and the Google
 * Business Profile interactions chart.
 *
 * Ad sets (messaging conversations, cost per result, daily budget, spent,
 * impressions, reach):
 *   Weddings, on, 54, Rs 48.86, Rs 200, Rs 2,638.31, 8,486, 4,455. From 25 Nov 2026.
 *   Gurgaon, on, 298, Rs 56.62, Rs 400, Rs 16,871.88, 1,05,854, 55,654. From 16 Oct 2026.
 *   Other Location, off, 281, Rs 33.54, Rs 200, Rs 9,424.37, 53,376, 31,737. From 16 Oct 2026.
 *
 * 54 + 298 + 281 = 633 conversations.
 * 2638.31 + 16871.88 + 9424.37 = 28934.56 spent.
 * 8486 + 105854 + 53376 = 167716 impressions.
 * 28934.56 / 633 = 45.710..., shown in the export as Rs 45.71.
 * Ad-set reach sums to 91,846. Campaign reach is 85,659 because a person can
 * be in more than one ad set. Do not add the reach column.
 *
 * The profile chart is flat on zero for July, August, and September 2026,
 * then rises in October and peaks in November. December is 1-8 December only.
 * The only profile total in the export is 449 interactions. Monthly points are
 * not published here because the chart has no data labels.
 */

export const VANVEDA_FARM = {
  id: 'vanveda-farm',
  name: 'Vanveda Farm',
  place: 'Gurgaon',
  listingName: 'Vanveda Farm - Your Venue in Gurgaon',
  listingUrl: 'https://www.google.com/search?q=vanveda+farm+-+your+venue+in+gurgaon',
  href: '/case-studies/vanveda-farm',
  reportThrough: '8 December 2026',
  campaign: {
    name: 'Vanveda Farm_Lead_Gen_Whatsapp_Oct - 26',
    result: 'Messaging conversations',
    conversations: 633,
    costPerResult: 45.71,
    spent: 28934.56,
    impressions: 167716,
    reach: 85659,
    started: '16 October 2026',
  },
  adSets: [
    {
      id: 'weddings',
      name: 'Weddings',
      on: true,
      conversations: 54,
      costPerResult: 48.86,
      dailyBudget: 200,
      spent: 2638.31,
      impressions: 8486,
      reach: 4455,
      schedule: 'Nov 25, 2026 - Ongoing',
    },
    {
      id: 'gurgaon',
      name: 'Gurgaon',
      on: true,
      conversations: 298,
      costPerResult: 56.62,
      dailyBudget: 400,
      spent: 16871.88,
      impressions: 105854,
      reach: 55654,
      schedule: 'Oct 16, 2026 - Ongoing',
    },
    {
      id: 'other-location',
      name: 'Other Location',
      on: false,
      conversations: 281,
      costPerResult: 33.54,
      dailyBudget: 200,
      spent: 9424.37,
      impressions: 53376,
      reach: 31737,
      schedule: 'Oct 16, 2026 - Ongoing',
    },
  ],
  profile: {
    interactions: 449,
    rangeLabel: 'July 2026 through 8 December 2026',
  },
  shots: [
    {
      src: '/case-studies/vanveda-farm/google-profile.jpeg',
      alt: 'Google Business Profile chart for Vanveda Farm: 449 interactions from July 2026 to December 2026, flat through September and peaking in November.',
      caption: 'Google Business Profile interactions, July through 8 December 2026. The line is on zero until October.',
    },
    {
      src: '/case-studies/vanveda-farm/meta-campaign.jpeg',
      alt: 'Meta Ads Manager campaign for Vanveda Farm: 633 messaging conversations, Rs 45.71 cost per result, Rs 28,934.56 spent, 167,716 impressions, 85,659 reach.',
      caption: 'WhatsApp lead campaign totals in Meta Ads Manager.',
    },
    {
      src: '/case-studies/vanveda-farm/meta-ad-sets.jpeg',
      alt: 'Meta ad sets for Vanveda Farm: Weddings 54 conversations, Gurgaon 298, Other Location 281.',
      caption: 'The same campaign split by ad set. Other Location is off.',
    },
  ],
};

export const FARM_NOTES = [
  'A messaging conversation is a WhatsApp thread started from the ad. It is not a confirmed booking.',
  'Profile interactions add calls, chat clicks, bookings, direction requests, and website clicks. This export does not split them.',
  'The profile chart is flat from July through September, rises in October, and peaks in November. December is only 1-8 December, so that point is not a full month.',
  'Campaign reach is lower than the sum of ad-set reach because the same person can be in more than one ad set.',
  'The Other Location ad set is off. Weddings and Gurgaon were on when this export was taken.',
];

export function roundMoney(value, digits = 2) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function groupIndian(whole) {
  if (whole.length <= 3) return whole;
  const tail = whole.slice(-3);
  const head = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${head},${tail}`;
}

export function formatCount(value) {
  return groupIndian(String(Math.round(value)));
}

export function formatRs(amount, digits = 0) {
  const rounded = roundMoney(amount, digits);
  const negative = rounded < 0;
  const fixed = Math.abs(rounded).toFixed(digits);
  const [whole, frac] = fixed.split('.');
  const body = digits > 0 ? `${groupIndian(whole)}.${frac}` : groupIndian(whole);
  return `Rs ${negative ? '-' : ''}${body}`;
}

export function adSetTotal(key) {
  if (key === 'spent') {
    const paise = VANVEDA_FARM.adSets.reduce((sum, set) => sum + Math.round(set.spent * 100), 0);
    return paise / 100;
  }
  return VANVEDA_FARM.adSets.reduce((sum, set) => sum + set[key], 0);
}

export function farmHeadlines() {
  const campaign = VANVEDA_FARM.campaign;
  return [
    {
      stat: formatCount(campaign.conversations),
      unit: 'WhatsApp conversations',
      detail: `${formatRs(campaign.spent, 2)} spent from ${campaign.started} to ${VANVEDA_FARM.reportThrough}.`,
    },
    {
      stat: formatRs(campaign.costPerResult, 2),
      unit: 'per conversation',
      detail: 'Cost per messaging conversation on the campaign row.',
    },
    {
      stat: formatCount(VANVEDA_FARM.profile.interactions),
      unit: 'profile interactions',
      detail: `Google Business Profile, ${VANVEDA_FARM.profile.rangeLabel}.`,
    },
  ];
}

export function farmLead() {
  const campaign = VANVEDA_FARM.campaign;
  return `A venue in ${VANVEDA_FARM.place}. We opened the Google Business Profile and the Meta WhatsApp campaign from an empty account. ${formatCount(campaign.conversations)} conversations at ${formatRs(campaign.costPerResult, 2)}, and ${formatCount(VANVEDA_FARM.profile.interactions)} profile interactions.`;
}

export function farmSummary() {
  const campaign = VANVEDA_FARM.campaign;
  return `${VANVEDA_FARM.name} is a venue in ${VANVEDA_FARM.place}. From ${campaign.started} to ${VANVEDA_FARM.reportThrough} the WhatsApp campaign spent ${formatRs(campaign.spent, 2)} and brought ${formatCount(campaign.conversations)} messaging conversations, at ${formatRs(campaign.costPerResult, 2)} each. It reached ${formatCount(campaign.reach)} people from ${formatCount(campaign.impressions)} impressions. The Google Business Profile, which we maintain, shows ${formatCount(VANVEDA_FARM.profile.interactions)} interactions from ${VANVEDA_FARM.profile.rangeLabel}. Organic queries come in from that listing. The export does not include a query count.`;
}
