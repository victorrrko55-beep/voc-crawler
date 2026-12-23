import fs from 'node:fs';
import path from 'node:path';
import {
  DATA_STORE_PATH, REPORTS_DIR, ANALYSIS_WINDOW_MONTHS,
  RECENT_WINDOW_MONTHS, CATEGORIES, SPOTLIGHT_CATEGORIES,
} from './config.js';
import { summarizeSymptoms } from './symptoms.js';
import { kstDate } from './dates.js';
import { buildInsights, buildExecutiveSummary } from './insights.js';
import { renderReport } from './report.js';

function monthsAgo(n, from) {
  const d = new Date(from);
  d.setMonth(d.getMonth() - n);
  return d;
}

// A low star rating with enough text to be readable. Forum posts carry no
// rating and are often advice or questions, so they are only a fallback.
function isClearComplaint(item) {
  return item.rating != null && item.rating <= 2 && (item.text || '').trim().length >= 40;
}

// Complaint topics that have no category of their own. Counted only to tell
// readers what the report leaves out; one post can match several topics.
const UNCOVERED_TOPICS = [
  ['로그인·계정', /log ?in|sign ?in|account|로그인|로그아웃|계정/],
  ['광고·리뷰 요청', /\bads?\b|advert|review|\brate |광고|리뷰|평가/],
  ['API 유료화·구독', /\bapi\b|subscription|paywall|\$4\.99|구독|유료/],
];

// Figures for the report's Notice section.
function buildLimitations({ items, inWindow, windowStart, recentStart, now, priorMonths }) {
  const between = (item, from, to) => {
    const d = new Date(item.date);
    return d >= from && d < to;
  };
  const uncategorized = items.filter(
    (i) => i.pain && (!i.category || i.category === 'Uncategorized') &&
      new Date(i.date) >= windowStart && new Date(i.date) <= now
  );
  return {
    forumCount: inWindow.filter((i) => i.rating == null).length,
    uncategorizedCount: uncategorized.length,
    uncoveredTopics: UNCOVERED_TOPICS.map(([label, pattern]) => ({
      label,
      count: uncategorized.filter((i) => pattern.test((i.text || '').toLowerCase())).length,
    })),
    recentMonthlyVolume: Math.round(
      items.filter((i) => between(i, recentStart, now)).length / RECENT_WINDOW_MONTHS
    ),
    priorMonthlyVolume: Math.round(
      items.filter((i) => between(i, windowStart, recentStart)).length / priorMonths
    ),
  };
}

function countBySource(items) {
  const counts = {};
  for (const i of items) counts[i.source] = (counts[i.source] || 0) + 1;
  return counts;
}

// Growth corrected for how much was collected. Raw counts rise whenever more
// posts are collected, so the recent count is compared with what the prior
// period's complaint share would give at the recent volume. This is done per
// source because complaint shares differ a lot between sources.
// `trend` is only 'up'/'down' when the gap is beyond roughly 95% chance
// variation (Poisson approximation); otherwise it is 'flat'.
export function compareToExpected(recentItems, priorItems, volume) {
  const recentBySource = countBySource(recentItems);
  const priorBySource = countBySource(priorItems);
  let recent = 0;
  let prior = 0;
  let expected = 0;
  for (const source of Object.keys(volume.recent)) {
    if (!volume.prior[source]) continue; // nothing to compare this source with
    recent += recentBySource[source] || 0;
    prior += priorBySource[source] || 0;
    expected += ((priorBySource[source] || 0) / volume.prior[source]) * volume.recent[source];
  }
  if (recent === 0 && prior === 0) return { growth: 0, growthLabel: '비교 불가', trend: 'flat' };
  if (prior === 0) return { growth: null, growthLabel: '신규', trend: recent >= 3 ? 'up' : 'flat' };

  const growth = (recent / expected - 1) * 100;
  const z = Math.log((recent || 0.5) / expected) / Math.sqrt(1 / (recent || 0.5) + 1 / prior);
  const trend = z >= 1.96 ? 'up' : z <= -1.96 ? 'down' : 'flat';
  const pct = `${growth >= 0 ? '+' : ''}${growth.toFixed(0)}%`;
  return { growth, growthLabel: trend === 'flat' ? `${pct}, 뚜렷한 변화 아님` : pct, trend };
}

export function loadStore() {
  if (!fs.existsSync(DATA_STORE_PATH)) return [];
  return JSON.parse(fs.readFileSync(DATA_STORE_PATH, 'utf8'));
}

export function analyze(items, now = new Date()) {
  const windowStart = monthsAgo(ANALYSIS_WINDOW_MONTHS, now);
  const recentStart = monthsAgo(RECENT_WINDOW_MONTHS, now);
  const priorMonths = ANALYSIS_WINDOW_MONTHS - RECENT_WINDOW_MONTHS;

  const painItems = items.filter((i) => i.pain && i.category && i.category !== 'Uncategorized');
  const inWindow = painItems.filter((i) => {
    const d = new Date(i.date);
    return d >= windowStart && d <= now;
  });

  const byCategory = {};
  for (const cat of CATEGORIES) {
    byCategory[cat] = { all: [], recent: [], prior: [] };
  }

  for (const item of inWindow) {
    const d = new Date(item.date);
    const bucket = byCategory[item.category];
    if (!bucket) continue;
    bucket.all.push(item);
    if (d >= recentStart) bucket.recent.push(item);
    else bucket.prior.push(item);
  }

  const inRange = (from, to) => items.filter((i) => {
    const d = new Date(i.date);
    return d >= from && d <= to;
  });
  const volume = {
    recent: countBySource(inRange(recentStart, now)),
    prior: countBySource(inRange(windowStart, recentStart)),
  };

  const rows = CATEGORIES.map((cat) => {
    const b = byCategory[cat];
    const recentCount = b.recent.length;
    const priorCount = b.prior.length;

    const { growth, growthLabel, trend } = compareToExpected(b.recent, b.prior, volume);

    const sortedRecent = [...b.recent].sort((a, c) => new Date(c.date) - new Date(a.date));
    const sortedAll = [...b.all].sort((a, c) => new Date(c.date) - new Date(a.date));
    const representative = sortedRecent.find(isClearComplaint) || sortedRecent[0] || sortedAll[0] || null;

    return {
      category: cat,
      totalFrequency: b.all.length,
      recentCount,
      priorCount,
      growth,
      growthLabel,
      trend,
      representative,
      symptomSummary: summarizeSymptoms(cat, b.all, representative?.id),
    };
  });

  const ranked = [...rows]
    .filter((r) => r.totalFrequency > 0)
    .sort((a, b) => b.totalFrequency - a.totalFrequency || (b.growth ?? 999) - (a.growth ?? 999));
  const top10 = ranked.slice(0, 10).map((r, idx) => ({ ...r, rank: idx + 1 }));

  // Shown in their own section regardless of Top 10 rank, so a low-volume
  // topic the business wants tracked doesn't silently disappear from the
  // report just because it hasn't cracked the top 10 yet.
  const spotlights = SPOTLIGHT_CATEGORIES.map(
    (cat) => top10.find((r) => r.category === cat) || rows.find((r) => r.category === cat) || null
  ).filter(Boolean);

  // Same basis as growthLabel, so these lists never contradict the Top 10.
  const rising = rows
    .filter((r) => r.trend === 'up')
    .sort((x, y) => (y.growth ?? Infinity) - (x.growth ?? Infinity));
  const declining = rows
    .filter((r) => r.trend === 'down')
    .sort((x, y) => x.growth - y.growth);

  const recentPainItems = inWindow.filter((i) => new Date(i.date) >= recentStart);
  const insights = buildInsights({
    top10, allRows: rows, painItemsRecent: recentPainItems, totalPainItems: inWindow.length,
  });
  const executiveSummary = buildExecutiveSummary({
    top10,
    insights,
    totalPainItems: inWindow.length,
  });

  const sourceCounts = {};
  for (const item of items) sourceCounts[item.source] = (sourceCounts[item.source] || 0) + 1;

  return {
    sourceCounts,
    limitations: buildLimitations({ items, inWindow, windowStart, recentStart, now, priorMonths }),
    generatedAt: now.toISOString(),
    windowStart: windowStart.toISOString(),
    recentStart: recentStart.toISOString(),
    totalPainItems: inWindow.length,
    totalRawItems: items.length,
    top10,
    spotlights,
    rising,
    declining,
    allRows: rows,
    insights,
    executiveSummary,
  };
}

function main() {
  const items = loadStore();
  const now = new Date();
  const analysis = analyze(items, now);
  const markdown = renderReport(analysis);

  fs.mkdirSync(REPORTS_DIR, { recursive: true });
  fs.mkdirSync(path.join(REPORTS_DIR, 'archive'), { recursive: true });

  const dateStr = kstDate(now);
  fs.writeFileSync(path.join(REPORTS_DIR, 'latest.md'), markdown);
  fs.writeFileSync(path.join(REPORTS_DIR, 'archive', `${dateStr}.md`), markdown);
  fs.writeFileSync(
    path.join(REPORTS_DIR, 'latest.json'),
    JSON.stringify(analysis, null, 2) + '\n'
  );

  console.log(`[analyze] pain items in 12mo window: ${analysis.totalPainItems}`);
  console.log(`[analyze] top10 categories: ${analysis.top10.map((r) => r.category).join(', ') || '(none yet)'}`);
  console.log(`[analyze] report written to reports/latest.md and reports/archive/${dateStr}.md`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
