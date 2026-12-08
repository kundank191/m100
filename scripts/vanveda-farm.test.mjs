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
  VANVEDA_FARM,
  adSetTotal,
  farmHeadlines,
  farmLead,
  farmSummary,
  formatCount,
  formatRs,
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
  const [conversations, cost, interactions] = farmHeadlines();
  assert.equal(conversations.stat, '633');
  assert.equal(cost.stat, 'Rs 45.71');
  assert.equal(interactions.stat, '449');
  assert.equal(formatRs(28934.56, 2), 'Rs 28,934.56');
  assert.equal(formatRs(200, 0), 'Rs 200');
  assert.equal(formatCount(167716), '1,67,716');
  assert.equal(formatCount(85659), '85,659');
  assert.equal(formatCount(105854), '1,05,854');
  assert.match(farmLead(), /633 conversations at Rs 45\.71, and 449 profile interactions/);
  assert.match(farmSummary(), /Rs 28,934\.56/);
  assert.match(farmSummary(), /1,67,716 impressions/);
  assert.match(farmSummary(), /reached 85,659 people/);
  assert.equal(VANVEDA_FARM.profile.interactions, 449);
  assert.ok(FARM_NOTES.some((note) => note.includes('not a confirmed booking')));
});

test('case study screenshots are the exports in temp', () => {
  assert.equal(VANVEDA_FARM.shots.length, 3);
  for (const shot of VANVEDA_FARM.shots) {
    const file = path.join(root, 'public', shot.src.replace(/^\//, ''));
    assert.equal(fs.existsSync(file), true, file);
    assert.ok(shot.alt.length > 20);
    assert.ok(shot.caption.length > 10);
  }
});
