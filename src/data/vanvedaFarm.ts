/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  FARM_NOTES as notes,
  VANVEDA_FARM as farm,
  adSetTotal as total,
  farmHeadlines as headlines,
  farmLead as lead,
  farmSummary as summary,
  formatCount as count,
  formatRs as rs,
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

export const VANVEDA_FARM: VanvedaFarm = farm;
export const FARM_NOTES: readonly string[] = notes;

export function roundMoney(value: number, digits = 2): number {
  return round(value, digits);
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

export function farmSummary(): string {
  return summary();
}
