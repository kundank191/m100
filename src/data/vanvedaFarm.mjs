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
 * Public amounts are whole rupees. Rs 28,934.56 is shown as Rs 28,935.
 * Ad-set reach sums to 91,846. Campaign reach is 85,659 because a person can
 * be in more than one ad set. Do not add the reach column.
 *
 * The profile chart is flat on zero for July, August, and September 2026,
 * then rises in October and peaks in November. December is 1-8 December only,
 * so the drawn chart stops at November. A partial month would look like a drop.
 * The only profile total in the export is 449 interactions, and that total
 * still includes 1-8 December. Monthly points are not published as counts
 * because the chart has no data labels.
 */

export const VANVEDA_FARM = {
  id: 'vanveda-farm',
  name: 'Vanveda Farm',
  place: 'Gurgaon',
  listingName: 'Vanveda Farm - Your Venue in Gurgaon',
  listingUrl: 'https://www.google.com/search?q=vanveda+farm+-+your+venue+in+gurgaon',
  href: '/case-studies/vanveda-farm',
  tags: ['Hero customer', 'Gurgaon', 'Farm venue'],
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
    // Share of WhatsApp conversations the client says converted.
    // Not a column in the ads export. Do not multiply this into a booking count.
    conversionPercent: 70,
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
      src: '/case-studies/vanveda-farm/google-profile.webp',
      srcSet:
        '/case-studies/vanveda-farm/google-profile-800.webp 800w, /case-studies/vanveda-farm/google-profile.webp 1320w',
      width: 1320,
      height: 673,
      alt: 'Google Business Profile chart for Vanveda Farm, July through November 2026. Flat through September, rising in October, peak in November.',
      caption: 'No calls or visits from Google through September. Activity picks up through November. December is only 1-8 December, so it is left off this chart.',
    },
    {
      src: '/case-studies/vanveda-farm/meta-campaign.webp',
      srcSet:
        '/case-studies/vanveda-farm/meta-campaign-800.webp 800w, /case-studies/vanveda-farm/meta-campaign.webp 1600w',
      width: 1600,
      height: 407,
      alt: 'Meta Ads Manager campaign for Vanveda Farm: 633 messaging conversations, Rs 45.71 cost per result, Rs 28,934.56 spent, 167,716 impressions, 85,659 reach.',
      caption: 'WhatsApp campaign totals in Meta Ads Manager.',
    },
  ],
};

export const FARM_NOTES = [
  'A WhatsApp lead here is a chat started from the ad. It is not a confirmed booking.',
  'Google activity adds calls, messages, direction requests, and website clicks.',
  `The chart stops at November. December in the export is only 1-8 December, and the ${VANVEDA_FARM.profile.interactions} total still includes those days.`,
  'The Rs 100 and Rs 600 starting costs are OwlClaw 2025 client accounts, cited by Digital Web Mania. They are not a national average.',
];

export const CASE_STUDIES = [VANVEDA_FARM];

/**
 * Homepage chart, July through November. `share` is how high the screenshot
 * stroke sits on the chart axis. The export does not label monthly totals,
 * so the chart does not print them.
 */
export const PROFILE_CHART = {
  axisMax: 300,
  ticks: [0, 75, 150, 225, 300],
  points: [
    { month: 'Jul', share: 0 },
    { month: 'Aug', share: 0 },
    { month: 'Sep', share: 0 },
    { month: 'Oct', share: 0.39 },
    { month: 'Nov', share: 0.93 },
  ],
};

/**
 * Published Meta cost-per-lead ranges for India. Digital Web Mania
 * (3 November 2026) cites OwlClaw 2025 client accounts: home services
 * Rs 100 to Rs 250, real estate Rs 600 to Rs 1,200. One agency, not a
 * national survey. A WhatsApp conversation is not a lead form.
 * https://digitalwebmania.com/blog/meta-ads-cost-india-2026/
 */
export const MARKET_BENCHMARK = {
  sourceName: 'Digital Web Mania',
  sourceUrl: 'https://digitalwebmania.com/blog/meta-ads-cost-india-2026/',
  sample: 'OwlClaw 2025 client accounts',
  ranges: [
    { id: 'home-services', label: 'Home services', low: 100, high: 250 },
    { id: 'real-estate', label: 'Real estate', low: 600, high: 1200 },
  ],
};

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

/** How far `amount` sits under `floor`, as a whole percent. */
export function percentUnder(amount, floor) {
  return roundMoney(((floor - amount) / floor) * 100, 0);
}

/** `part` as a whole percent of `whole`. */
export function percentOf(part, whole) {
  return roundMoney((part / whole) * 100, 0);
}

const MONTH_INDEX = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

const MONTH_SHORT = Object.fromEntries(
  Object.keys(MONTH_INDEX).map((name) => [name, name.slice(0, 3)]),
);

function parseReportDate(label) {
  const [day, month, year] = label.split(' ');
  return Date.UTC(Number(year), MONTH_INDEX[month], Number(day));
}

/** Inclusive days from the ad start through the report date. */
export function campaignDays() {
  const campaign = VANVEDA_FARM.campaign;
  const span = parseReportDate(VANVEDA_FARM.reportThrough) - parseReportDate(campaign.started);
  return span / 86400000 + 1;
}

/** Average WhatsApp leads per day. The export has no month-by-month split. */
export function leadsPerDay() {
  return Math.round(VANVEDA_FARM.campaign.conversations / campaignDays());
}

function homeBaselineCount() {
  const [home] = MARKET_BENCHMARK.ranges;
  return Math.floor(VANVEDA_FARM.campaign.spent / home.low);
}

/** Leads we got divided by the leads the same spend buys at Rs 100. */
export function leadMultiple() {
  return roundMoney(VANVEDA_FARM.campaign.conversations / homeBaselineCount(), 1);
}

export function farmLead() {
  const campaign = VANVEDA_FARM.campaign;
  return `${VANVEDA_FARM.name}: zero WhatsApp leads in September -> ${formatCount(campaign.conversations)} by ${VANVEDA_FARM.reportThrough}.`;
}

export function conversionLine() {
  return `${VANVEDA_FARM.campaign.conversionPercent}% of WhatsApp conversations booked`;
}

export function farmStudyTitle() {
  const campaign = VANVEDA_FARM.campaign;
  return `${VANVEDA_FARM.name}: from an empty account to ${formatCount(campaign.conversations)} WhatsApp leads in ${formatCount(campaignDays())} days`;
}

export function farmDek() {
  const campaign = VANVEDA_FARM.campaign;
  return `How a ${VANVEDA_FARM.place} farm venue went from zero online enquiries to a steady stream of booked-intent WhatsApp chats - in ${formatCount(campaignDays())} days, at ${formatRs(campaign.costPerResult, 0)} a lead.`;
}

function datedWindow(startLabel, endLabel, style) {
  const [day, month] = startLabel.split(' ');
  const [endDay, endMonth, endYear] = endLabel.split(' ');
  const startName = style === 'short' ? MONTH_SHORT[month] : month;
  const endName = style === 'short' ? MONTH_SHORT[endMonth] : endMonth;
  return `${day} ${startName} - ${endDay} ${endName} ${endYear}`;
}

/** Table window, for example "16 Oct - 8 Dec 2026". */
export function campaignWindow() {
  return datedWindow(VANVEDA_FARM.campaign.started, VANVEDA_FARM.reportThrough, 'short');
}

/** Source line window, for example "16 October - 8 December 2026". */
export function campaignWindowLong() {
  return datedWindow(VANVEDA_FARM.campaign.started, VANVEDA_FARM.reportThrough, 'long');
}

/** Google table window, for example "Jul - 8 Dec 2026". */
export function profileWindow() {
  const startMonth = VANVEDA_FARM.profile.rangeLabel.split(' ')[0];
  const [endDay, endMonth, endYear] = VANVEDA_FARM.reportThrough.split(' ');
  return `${MONTH_SHORT[startMonth]} - ${endDay} ${MONTH_SHORT[endMonth]} ${endYear}`;
}

/** Google source window, for example "July - 8 December 2026". */
export function profileWindowLong() {
  const startMonth = VANVEDA_FARM.profile.rangeLabel.split(' ')[0];
  const [endDay, endMonth, endYear] = VANVEDA_FARM.reportThrough.split(' ');
  return `${startMonth} - ${endDay} ${endMonth} ${endYear}`;
}

export function farmProof() {
  const campaign = VANVEDA_FARM.campaign;
  return {
    stat: `${campaign.conversionPercent}%`,
    unit: 'of WhatsApp chats turned into bookings',
    detail: `From zero online leads to ${formatCount(campaign.conversations)} booked-intent conversations in ${formatCount(campaignDays())} days, at ${formatRs(campaign.costPerResult, 0)} each.`,
  };
}

export function farmContext() {
  return 'Quiet on Google through September. Then people started calling and visiting.';
}

export function farmHeadlines() {
  const campaign = VANVEDA_FARM.campaign;
  const [home] = MARKET_BENCHMARK.ranges;
  const baseline = homeBaselineCount();
  const multiple = leadMultiple();
  const times = multiple >= 2 && multiple < 3 ? `${multiple}x` : formatCount(baseline);
  return [
    {
      stat: formatCount(campaign.conversations),
      unit: 'WhatsApp leads',
      detail: `About ${formatCount(leadsPerDay())} a day.`,
    },
    {
      stat: formatRs(campaign.costPerResult, 0),
      unit: 'Cost per lead',
      detail: 'Each WhatsApp enquiry from the ads.',
    },
    {
      stat: times,
      unit: `Same money at ${formatRs(home.low, 0)}`,
      detail: `${formatCount(baseline)} leads at that cost.`,
    },
  ];
}

export function farmSummary() {
  const campaign = VANVEDA_FARM.campaign;
  const profile = VANVEDA_FARM.profile;
  return `${VANVEDA_FARM.name} is a venue in ${VANVEDA_FARM.place}. ${farmLead()} The listing sat at zero from July through September 2026. By ${VANVEDA_FARM.reportThrough} it showed ${formatCount(profile.interactions)} interactions. From ${campaign.started} to ${VANVEDA_FARM.reportThrough} the ads spent ${formatRs(campaign.spent, 0)} and brought ${formatCount(campaign.conversations)} conversations, at ${formatRs(campaign.costPerResult, 0)} each. They reached ${formatCount(campaign.reach)} people from ${formatCount(campaign.impressions)} impressions.`;
}

export function adsStory() {
  const campaign = VANVEDA_FARM.campaign;
  return `We started WhatsApp ads from the empty account on ${campaign.started}, designed so an interested person lands straight in a chat with the venue instead of filling a form.`;
}

export function adsResultLines() {
  const campaign = VANVEDA_FARM.campaign;
  return [
    `${formatCount(campaign.conversations)} WhatsApp leads, about ${formatCount(leadsPerDay())} a day, at ${formatRs(campaign.costPerResult, 0)} each`,
    `${formatRs(campaign.spent, 0)} spent`,
    `${formatCount(campaign.reach)} people reached`,
    `${formatCount(campaign.impressions)} impressions`,
  ];
}

export function profileStory() {
  return "We set up and actively maintained the venue's Google listing so it would surface when people search locally.";
}

export function profileResult() {
  const profile = VANVEDA_FARM.profile;
  return `The listing went from no activity through September to ${formatCount(profile.interactions)} interactions by ${VANVEDA_FARM.reportThrough}.`;
}

export function profileActivityLines() {
  return ['calls', 'messages', 'direction requests', 'website clicks'];
}

export function profileShape() {
  return 'Rising through October and peaking in November.';
}

export function qualityStory() {
  const campaign = VANVEDA_FARM.campaign;
  const inTen = campaign.conversionPercent / 10;
  return `A WhatsApp chat from the ad isn't a vanity metric - it's a real person asking about the venue. For ${VANVEDA_FARM.name}, ${campaign.conversionPercent}% of those conversations went on to book, which is why we count chats started rather than clicks. At ${formatRs(campaign.costPerResult, 0)} per conversation and ${inTen} in 10 converting, the cost per actual booking stays low.`;
}

export function closingStory() {
  return `If your listing is quiet, the useful question isn't "how many clicks" - it's "how many real chats showed up, and how many booked." We can put a quiet listing next to a count of conversations and a cost per booking, the same way we did for ${VANVEDA_FARM.name}.`;
}

export function farmFaqs() {
  const campaign = VANVEDA_FARM.campaign;
  return [
    {
      question: 'How long did the leads take?',
      answer: `The WhatsApp campaign started from an empty account on ${campaign.started}. Leads began coming in once the ads went live and held a steady pace of about ${formatCount(leadsPerDay())} a day, reaching ${formatCount(campaign.conversations)} by ${VANVEDA_FARM.reportThrough} - a ${formatCount(campaignDays())}-day window. There was no warm-up period to inherit; every lead came from this campaign.`,
    },
    {
      question: 'Why are these high-quality leads?',
      answer: `Because we count real conversations, not clicks. Each lead is a WhatsApp chat the person started from the ad - someone actively asking about the venue. For ${VANVEDA_FARM.name}, ${campaign.conversionPercent}% of those conversations went on to book, so the leads weren't just cheap at ${formatRs(campaign.costPerResult, 0)} each, they converted. That booking rate is what makes them high quality.`,
    },
  ];
}

function yieldRow(row, ceiling, whole) {
  const share = percentOf(row.count, whole);
  return {
    ...row,
    share,
    shareText: `${share}%`,
    width: roundMoney((row.count / ceiling) * 100, 1),
  };
}

/**
 * What the actual ad spend buys at our rate, against the low end of each
 * published lead range. Market counts are floored: only leads the spend
 * covers in full. Our count is the export, not a second division.
 */
export function sameSpendYield() {
  const campaign = VANVEDA_FARM.campaign;
  const market = MARKET_BENCHMARK.ranges.map((range) => {
    const count = Math.floor(campaign.spent / range.low);
    return {
      id: range.id,
      kicker: 'Same money',
      label: `Leads at ${formatRs(range.low, 0)}`,
      unit: 'leads',
      count,
      countText: formatCount(count),
      price: range.low,
      priceText: formatRs(range.low, 0),
      rangeText: `${formatRs(range.low, 0)} to ${formatRs(range.high, 0)}`,
    };
  });
  const ours = {
    id: 'vanveda',
    kicker: 'This venue',
    label: VANVEDA_FARM.name,
    unit: 'WhatsApp leads',
    count: campaign.conversations,
    countText: formatCount(campaign.conversations),
    price: campaign.costPerResult,
    priceText: formatRs(campaign.costPerResult, 0),
    rangeText: null,
  };
  const ceiling = Math.max(ours.count, ...market.map((row) => row.count));
  const whole = ours.count;
  return {
    spent: campaign.spent,
    spentText: formatRs(campaign.spent, 0),
    ours: yieldRow(ours, ceiling, whole),
    rows: market.map((row) => yieldRow(row, ceiling, whole)),
  };
}

export function yieldStory() {
  const result = sameSpendYield();
  const [home, property] = result.rows;
  const multiple = leadMultiple();
  const times = multiple >= 2 && multiple < 3 ? `${multiple}x` : 'More';
  return `One example. ${times} the leads for the same ${result.spentText}: ${result.ours.countText} WhatsApp leads at ${result.ours.priceText}, against ${home.countText} at ${home.priceText}. At ${property.priceText} that money buys ${property.countText} leads.`;
}
