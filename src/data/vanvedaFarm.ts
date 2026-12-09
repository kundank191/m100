/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  FARM_NOTES as notes,
  VANVEDA_FARM as farm,
  adSetTotal as total,
  CASE_STUDIES as studies,
  MARKET_BENCHMARK as benchmark,
  PROFILE_CHART as chart,
  adsResultLines as adResults,
  adsStory as ads,
  campaignDays as days,
  campaignWindow as windowShort,
  campaignWindowLong as windowLong,
  closingStory as closing,
  conversionLine as converted,
  farmContext as context,
  farmDek as dek,
  farmFaqs as faqs,
  farmHeadlines as headlines,
  farmLead as lead,
  farmStudyTitle as studyTitle,
  farmProof as proof,
  leadMultiple as times,
  leadsPerDay as perDay,
  farmSummary as summary,
  profileActivityLines as profileActivities,
  profileResult as profileChange,
  profileShape as profileArc,
  profileStory as profileCopy,
  profileWindow as profileShort,
  profileWindowLong as profileLong,
  qualityStory as quality,
  sameSpendYield as yieldCompare,
  yieldStory as yieldCopy,
  formatCount as count,
  formatRs as rs,
  percentOf as partOf,
  percentUnder as underFloor,
  roundMoney as round,
} from './vanvedaFarm.mjs';

export interface FarmAdSet {
  id: string;
  name: string;
  on: boolean;
  conversations: number;
  costPerResult: number;
  dailyBudget: number;
  spent: number;
  impressions: number;
  reach: number;
  schedule: string;
}

export interface FarmShot {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface VanvedaFarm {
  id: string;
  name: string;
  place: string;
  listingName: string;
  listingUrl: string;
  href: string;
  tags: string[];
  reportThrough: string;
  campaign: {
    name: string;
    result: string;
    conversations: number;
    costPerResult: number;
    spent: number;
    impressions: number;
    reach: number;
    started: string;
    conversionPercent: number;
  };
  adSets: FarmAdSet[];
  profile: {
    interactions: number;
    rangeLabel: string;
  };
  shots: FarmShot[];
}

export interface FarmHeadline {
  stat: string;
  unit: string;
  detail: string;
}

export interface MarketRange {
  id: string;
  label: string;
  low: number;
  high: number;
}

export interface ProfilePoint {
  month: string;
  share: number;
}

export interface ProfileChart {
  axisMax: number;
  ticks: number[];
  points: ProfilePoint[];
}

export interface MarketBenchmark {
  sourceName: string;
  sourceUrl: string;
  sample: string;
  ranges: MarketRange[];
}

export interface YieldRow {
  id: string;
  kicker: string;
  label: string;
  unit: string;
  count: number;
  countText: string;
  price: number;
  priceText: string;
  rangeText: string | null;
  share: number;
  shareText: string;
  width: number;
}

export interface SameSpendYield {
  spent: number;
  spentText: string;
  ours: YieldRow;
  rows: YieldRow[];
}

export const VANVEDA_FARM: VanvedaFarm = farm;
export const CASE_STUDIES: VanvedaFarm[] = studies;
export const FARM_NOTES: readonly string[] = notes;

export function roundMoney(value: number, digits = 2): number {
  return round(value, digits);
}

export function percentUnder(amount: number, floor: number): number {
  return underFloor(amount, floor);
}

export function percentOf(part: number, whole: number): number {
  return partOf(part, whole);
}

export function formatCount(value: number): string {
  return count(value);
}

export function formatRs(amount: number, digits = 0): string {
  return rs(amount, digits);
}

export function adSetTotal(key: 'conversations' | 'spent' | 'impressions' | 'reach'): number {
  return total(key);
}

export function farmHeadlines(): FarmHeadline[] {
  return headlines();
}

export function farmLead(): string {
  return lead();
}

export function farmStudyTitle(): string {
  return studyTitle();
}

export function farmDek(): string {
  return dek();
}

export interface FarmFaq {
  question: string;
  answer: string;
}

export function farmFaqs(): FarmFaq[] {
  return faqs();
}

export function campaignWindow(): string {
  return windowShort();
}

export function campaignWindowLong(): string {
  return windowLong();
}

export function profileWindow(): string {
  return profileShort();
}

export function profileWindowLong(): string {
  return profileLong();
}

export function profileStory(): string {
  return profileCopy();
}

export function profileResult(): string {
  return profileChange();
}

export function profileActivityLines(): string[] {
  return profileActivities();
}

export function profileShape(): string {
  return profileArc();
}

export function qualityStory(): string {
  return quality();
}

export function closingStory(): string {
  return closing();
}

export function farmProof(): { stat: string; unit: string; detail: string } {
  return proof();
}

export function farmContext(): string {
  return context();
}

export function conversionLine(): string {
  return converted();
}

export function campaignDays(): number {
  return days();
}

export function leadsPerDay(): number {
  return perDay();
}

export function leadMultiple(): number {
  return times();
}

export function farmSummary(): string {
  return summary();
}

export function adsStory(): string {
  return ads();
}

export function adsResultLines(): string[] {
  return adResults();
}

export const MARKET_BENCHMARK: MarketBenchmark = benchmark;
export const PROFILE_CHART: ProfileChart = chart;

export function sameSpendYield(): SameSpendYield {
  return yieldCompare();
}

export function yieldStory(): string {
  return yieldCopy();
}
