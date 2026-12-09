/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  FARM_NOTES,
  MARKET_BENCHMARK,
  PROFILE_CHART,
  VANVEDA_FARM,
  adSetTotal,
  adsResultLines,
  adsStory,
  campaignDays,
  campaignWindow,
  campaignWindowLong,
  closingStory,
  conversionLine,
  farmFaqs,
  farmContext,
  farmDek,
  farmHeadlines,
  farmLead,
  farmProof,
  farmStudyTitle,
  farmSummary,
  profileActivityLines,
  profileResult,
  profileShape,
  profileStory,
  profileWindow,
  profileWindowLong,
  qualityStory,
  leadMultiple,
  leadsPerDay,
  sameSpendYield,
  yieldStory,
  formatCount,
  formatRs,
  percentOf,
  percentUnder,
  roundMoney,
} from '../src/data/vanvedaFarm.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('campaign totals match the ad-set export, except overlapped reach', () => {
  assert.equal(adSetTotal('conversations'), 633);
  assert.equal(adSetTotal('conversations'), VANVEDA_FARM.campaign.conversations);
  assert.equal(adSetTotal('spent'), 28934.56);
  assert.equal(adSetTotal('spent'), VANVEDA_FARM.campaign.spent);
  assert.equal(adSetTotal('impressions'), 167716);
  assert.equal(adSetTotal('impressions'), VANVEDA_FARM.campaign.impressions);
  assert.equal(adSetTotal('reach'), 91846);
  assert.equal(VANVEDA_FARM.campaign.reach, 85659);
  assert.notEqual(adSetTotal('reach'), VANVEDA_FARM.campaign.reach);
});

test('cost per conversation is spend divided by conversations, as shown in the export', () => {
  const campaign = VANVEDA_FARM.campaign;
  assert.equal(roundMoney(campaign.spent / campaign.conversations), campaign.costPerResult);
  assert.equal(campaign.costPerResult, 45.71);
  for (const set of VANVEDA_FARM.adSets) {
    assert.equal(roundMoney(set.spent / set.conversations), set.costPerResult);
  }
  assert.deepEqual(
    VANVEDA_FARM.adSets.map((set) => [set.name, set.conversations, set.on]),
    [
      ['Weddings', 54, true],
      ['Gurgaon', 298, true],
      ['Other Location', 281, false],
    ],
  );
});

test('published figures are formatted from the export, not a second copy of the numbers', () => {
  const campaign = VANVEDA_FARM.campaign;
  const [home, estate] = MARKET_BENCHMARK.ranges;
  const [leads, cost, multiple] = farmHeadlines();
  assert.equal(percentUnder(campaign.costPerResult, home.low), Math.round((1 - campaign.costPerResult / home.low) * 100));
  assert.equal(percentUnder(campaign.costPerResult, estate.low), Math.round((1 - campaign.costPerResult / estate.low) * 100));
  assert.equal(campaignDays(), 54);
  assert.equal(leadsPerDay(), 12);
  assert.equal(leadMultiple(), roundMoney(campaign.conversations / 289, 1));
  assert.equal(leads.stat, '633');
  assert.equal(leads.unit, 'WhatsApp leads');
  assert.equal(cost.stat, 'Rs 46');
  assert.equal(cost.unit, 'Cost per lead');
  assert.equal(multiple.stat, '2.2x');
  assert.equal(multiple.unit, 'Same money at Rs 100');
  assert.match(farmContext(), /Quiet on Google through September/);
  assert.match(farmSummary(), /449 interactions/);
  assert.equal(formatRs(28934.56, 2), 'Rs 28,934.56');
  assert.equal(formatRs(200, 0), 'Rs 200');
  assert.equal(formatCount(167716), '1,67,716');
  assert.equal(formatCount(85659), '85,659');
  assert.equal(formatCount(105854), '1,05,854');
  assert.match(farmLead(), /Vanveda Farm: zero WhatsApp leads in September -> 633 by 8 December 2026/);
  assert.equal(farmStudyTitle(), 'Vanveda Farm: from an empty account to 633 WhatsApp leads in 54 days');
  assert.equal(
    farmDek(),
    'How a Gurgaon farm venue went from zero online enquiries to a steady stream of booked-intent WhatsApp chats - in 54 days, at Rs 46 a lead.',
  );
  assert.doesNotMatch(farmLead(), /in December/);
  assert.equal(farmProof().stat, '70%');
  assert.equal(farmProof().unit, 'of WhatsApp chats turned into bookings');
  assert.equal(
    farmProof().detail,
    'From zero online leads to 633 booked-intent conversations in 54 days, at Rs 46 each.',
  );
  assert.ok(campaign.conversations > 289 * 2);
  assert.ok(campaign.conversations < 289 * 3);
  assert.doesNotMatch(farmLead(), /3x/i);
  assert.doesNotMatch(farmLead(), /70%/);
  assert.doesNotMatch(farmLead(), /conversion/i);
  assert.equal(campaign.conversionPercent, 70);
  assert.equal(conversionLine(), '70% of WhatsApp conversations booked');
  assert.equal(campaignWindow(), '16 Oct - 8 Dec 2026');
  assert.equal(campaignWindowLong(), '16 October - 8 December 2026');
  assert.equal(profileWindow(), 'Jul - 8 Dec 2026');
  assert.equal(profileWindowLong(), 'July - 8 December 2026');
  assert.match(profileStory(), /surface when people search locally/);
  assert.match(profileResult(), /449 interactions by 8 December 2026/);
  assert.deepEqual(profileActivityLines(), ['calls', 'messages', 'direction requests', 'website clicks']);
  assert.equal(profileShape(), 'Rising through October and peaking in November.');
  assert.match(qualityStory(), /7 in 10 converting/);
  assert.match(closingStory(), /cost per booking/);
  assert.doesNotMatch(qualityStory(), /443/);
  assert.deepEqual(
    farmFaqs().map((item) => item.question),
    ['How long did the leads take?', 'Why are these high-quality leads?'],
  );
  assert.equal(
    farmFaqs()[0].answer,
    'The WhatsApp campaign started from an empty account on 16 October 2026. Leads began coming in once the ads went live and held a steady pace of about 12 a day, reaching 633 by 8 December 2026 - a 54-day window. There was no warm-up period to inherit; every lead came from this campaign.',
  );
  assert.equal(
    farmFaqs()[1].answer,
    "Because we count real conversations, not clicks. Each lead is a WhatsApp chat the person started from the ad - someone actively asking about the venue. For Vanveda Farm, 70% of those conversations went on to book, so the leads weren't just cheap at Rs 46 each, they converted. That booking rate is what makes them high quality.",
  );
  assert.doesNotMatch(farmFaqs().map((item) => item.answer).join('\n'), /443/);
  assert.match(farmSummary(), /Rs 28,935/);
  assert.doesNotMatch(farmSummary(), /Rs 28,934\.56/);
  assert.match(farmSummary(), /1,67,716 impressions/);
  assert.match(farmSummary(), /reached 85,659 people/);
  assert.match(farmSummary(), /sat at zero from July through September/);
  assert.equal(VANVEDA_FARM.profile.interactions, 449);
  assert.equal(VANVEDA_FARM.href, '/case-studies/vanveda-farm');
  assert.deepEqual(
    VANVEDA_FARM.tags,
    ['Hero customer', 'Gurgaon', 'Farm venue'],
  );
  assert.ok(FARM_NOTES.some((note) => note.includes('not a confirmed booking')));
});

test('the same spend buys more conversations than the published floors buy leads', () => {
  const result = sameSpendYield();
  const [home, property] = MARKET_BENCHMARK.ranges;
  assert.equal(result.spent, VANVEDA_FARM.campaign.spent);
  assert.equal(result.spentText, 'Rs 28,935');
  assert.equal(result.ours.count, VANVEDA_FARM.campaign.conversations);
  assert.equal(result.ours.count, 633);
  assert.equal(result.ours.unit, 'WhatsApp leads');
  assert.equal(result.ours.priceText, 'Rs 46');
  assert.equal(result.ours.shareText, '100%');
  assert.equal(result.ours.width, 100);
  assert.equal(result.rows[0].count, Math.floor(result.spent / home.low));
  assert.equal(result.rows[1].count, Math.floor(result.spent / property.low));
  assert.equal(result.rows[0].share, percentOf(result.rows[0].count, result.ours.count));
  assert.equal(result.rows[1].share, percentOf(result.rows[1].count, result.ours.count));
  assert.deepEqual(
    result.rows.map((row) => [row.id, row.count, row.countText, row.priceText, row.width, row.shareText, row.unit, row.rangeText]),
    [
      ['home-services', 289, '289', 'Rs 100', 45.7, '46%', 'leads', 'Rs 100 to Rs 250'],
      ['real-estate', 48, '48', 'Rs 600', 7.6, '8%', 'leads', 'Rs 600 to Rs 1,200'],
    ],
  );
  assert.ok(result.ours.count > result.rows[0].count);
  assert.ok(result.rows[0].count > result.rows[1].count);
  assert.ok(result.ours.width > result.rows[0].width);
  assert.ok(result.ours.price * 2 < home.low);
  assert.match(yieldStory(), /One example/);
  assert.match(yieldStory(), /Rs 28,935/);
  assert.match(yieldStory(), /2\.2x the leads for the same Rs 28,935/);
  assert.match(yieldStory(), /633 WhatsApp leads at Rs 46, against 289 at Rs 100/);
  assert.match(yieldStory(), /buys 48 leads/);
  assert.doesNotMatch(yieldStory(), /3x/i);
  assert.doesNotMatch(yieldStory(), /70%/);
  assert.doesNotMatch(yieldStory(), /13x/i);
  assert.match(adsStory(), /empty account on 16 October 2026/);
  assert.doesNotMatch(adsStory(), /Rs /);
  assert.deepEqual(adsResultLines(), [
    '633 WhatsApp leads, about 12 a day, at Rs 46 each',
    'Rs 28,935 spent',
    '85,659 people reached',
    '1,67,716 impressions',
  ]);
  assert.doesNotMatch(adsResultLines().join(' '), /Rs [\d,]+\./);
  assert.equal(
    MARKET_BENCHMARK.sourceUrl,
    'https://digitalwebmania.com/blog/meta-ads-cost-india-2026/',
  );
});

test('public case study copy does not name a wedding campaign', () => {
  const published = [
    farmLead(),
    farmProof().stat,
    farmProof().unit,
    farmProof().detail,
    farmStudyTitle(),
    farmDek(),
    farmSummary(),
    adsStory(),
    ...adsResultLines(),
    profileStory(),
    profileResult(),
    ...profileActivityLines(),
    profileShape(),
    qualityStory(),
    closingStory(),
    ...farmFaqs().flatMap((item) => [item.question, item.answer]),
    yieldStory(),
    ...FARM_NOTES,
    ...VANVEDA_FARM.shots.flatMap((shot) => [shot.alt, shot.caption, shot.src]),
    ...farmHeadlines().flatMap((item) => [item.stat, item.unit, item.detail]),
    ...VANVEDA_FARM.tags,
  ].join('\n');
  assert.doesNotMatch(published, /wedding/i);
  assert.doesNotMatch(published, /ad set/i);
  assert.doesNotMatch(published, /other location/i);
  const page = fs.readFileSync(path.join(root, 'src/components/VanvedaCaseStudy.tsx'), 'utf8');
  assert.doesNotMatch(page, /wedding/i);
  assert.doesNotMatch(page, /does not split them/);
  assert.match(page, /The client/);
  assert.match(page, /The challenge/);
  assert.match(page, /What we did/);
  assert.match(page, /The results/);
  assert.match(page, /Why these were high-quality leads/);
  assert.doesNotMatch(page, /At a glance/);
  assert.doesNotMatch(page, /The bets we shipped/);
  assert.doesNotMatch(page, /What didn't work/);
  assert.doesNotMatch(page, /No booking total/);
  assert.doesNotMatch(page, /No month-by-month/);
  assert.match(page, /What this means for you/);
  assert.match(page, /FAQs/);
  assert.match(page, /farmFaqs\(\)/);
  assert.match(page, /conversionLine\(\)/);
  assert.match(page, /adsStory\(\)/);
  assert.match(page, /adsResultLines\(\)/);
  assert.match(page, /Book an audit/);
  assert.doesNotMatch(page, /2\.2x/);
  assert.doesNotMatch(page, /443/);
  assert.equal(
    VANVEDA_FARM.shots.some((shot) => shot.src.includes('ad-sets')),
    false,
  );
  for (const name of ['meta-ad-sets.webp', 'meta-ad-sets-800.webp']) {
    const file = path.join(root, 'public', 'case-studies', 'vanveda-farm', name);
    assert.equal(fs.existsSync(file), false, file);
  }
});

test('the profile chart is drawn through November', () => {
  assert.deepEqual(
    PROFILE_CHART.points.map((point) => point.month),
    ['Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
  );
  assert.equal(PROFILE_CHART.points.some((point) => /dec/i.test(point.month)), false);
  assert.ok(PROFILE_CHART.points.slice(0, 3).every((point) => point.share === 0));
  assert.ok(PROFILE_CHART.points[3].share > 0);
  assert.ok(PROFILE_CHART.points[4].share > PROFILE_CHART.points[3].share);
  assert.match(VANVEDA_FARM.shots[0].caption, /through November/);
  assert.match(VANVEDA_FARM.shots[0].caption, /left off/);
  assert.equal(VANVEDA_FARM.shots[0].width, 1320);
  const home = fs.readFileSync(path.join(root, 'src/components/HeroCustomer.tsx'), 'utf8');
  assert.equal(home.includes('google-profile'), false);
  assert.match(home, /ProfileThroughNovember/);
  assert.match(home, /Farm venue/);
  assert.match(home, /farmProof/);
});

test('case study screenshots are responsive webp files', () => {
  assert.equal(VANVEDA_FARM.shots.length, 2);
  for (const shot of VANVEDA_FARM.shots) {
    assert.ok(shot.src.endsWith('.webp'));
    assert.ok(shot.width >= 800);
    assert.ok(shot.height > 0);
    const urls = [shot.src, ...shot.srcSet.split(',').map((part) => part.trim().split(/\s+/)[0])];
    for (const url of urls) {
      const file = path.join(root, 'public', url.replace(/^\//, ''));
      assert.equal(fs.existsSync(file), true, file);
      assert.equal(file.endsWith('.jpeg'), false);
    }
    assert.ok(shot.alt.length > 20);
    assert.ok(shot.caption.length > 10);
  }
});
