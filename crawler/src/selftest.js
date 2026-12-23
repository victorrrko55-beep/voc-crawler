// Pure-logic smoke test using synthetic fixture VOC data (no network calls).
// Run with `npm test`. Exits non-zero on assertion failure.
import assert from 'node:assert/strict';
import { categorize, sentiment, isPainSignal } from './categorize.js';
import { dedupe, uniqueById } from './dedupe.js';
import { analyze, compareToExpected } from './analyze.js';
import { isChurnSignal, isCompetitorLossSignal, buildInsights } from './insights.js';
import { renderReport } from './report.js';
import { CATEGORIES } from './config.js';
import { summarizeSymptoms } from './symptoms.js';
import { kstDate, kstDateTime } from './dates.js';

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

// --- categorize.js ---
assert.equal(categorize('The app crashes every time I open a routine'), 'Performance');
assert.equal(categorize("My hub keeps going offline and won't reconnect"), 'Connectivity & Reliability');
assert.equal(categorize("I can't add device, pairing fails at setup"), 'Device Onboarding');
assert.equal(categorize('My routine didn\'t trigger this morning, automation failed'), 'Automation & Routine');
assert.equal(categorize('The UI is confusing and hard to navigate'), 'UX/UI');
assert.equal(categorize("This device is incompatible with Matter, doesn't work with Google Home"), 'Multi-brand Integration');
assert.equal(categorize('No notification when the door opens, notifications delayed'), 'Notification & Alert');
assert.equal(categorize('Bixby voice command never works, bad AI feature'), 'AI / Voice');
assert.equal(categorize('Worried about privacy, too many permission requests'), 'Security & Privacy');
assert.equal(categorize('Managing multiple hubs and room assignment is a nightmare'), 'Ecosystem Management');
assert.equal(categorize("My third-party plug is connected but doesn't show up in the energy dashboard, energy monitoring broken"), 'Energy Management');
assert.equal(categorize('Random unrelated text about nothing'), 'Uncategorized');
assert.equal(categorize('Skipping by address matters most, no matter what'), 'Uncategorized');
assert.equal(categorize('My Matter bulb is missing'), 'Multi-brand Integration');
console.log('OK categorize()');

assert.equal(sentiment('This app is terrible and buggy'), 'negative');
assert.equal(sentiment('I love this app, works great'), 'positive');
assert.equal(isPainSignal('The app crashes constantly, so annoying'), true);
assert.equal(isPainSignal('lol my bad! Rebooted my phone and now I see it.'), false);
assert.equal(isPainSignal('Installed with no issues, not bad'), false);
assert.equal(isPainSignal('A significant update'), false);
assert.equal(isPainSignal('This app is bad and badly designed'), true);
console.log('OK sentiment()/isPainSignal()');

assert.equal(isChurnSignal('I uninstalled the device and driver and started from scratch'), false);
assert.equal(isChurnSignal('Uninstalled and reinstalled the app, same problem'), false);
assert.equal(isChurnSignal('I switched to this driver'), false);
assert.equal(isChurnSignal('Forces me to uninstall and redownload it'), false);
assert.equal(isChurnSignal('I finally uninstalled it, just awful'), true);
assert.equal(isChurnSignal('Definitely switching to Home Assistant'), true);
assert.equal(isChurnSignal('I migrated my lock from SmartThings to Home Assistant'), true);
console.log('OK isChurnSignal()');

// Star rating, Korean text and forum context
assert.equal(isPainSignal('Only used to change the clock twice a year', 1), true);
assert.equal(isPainSignal('무한로딩 때문에 앱 작동이 안돼요'), true);
assert.equal(categorize('무한로딩 때문에 앱 작동이 안돼요'), 'Performance');
assert.equal(categorize('기기가 계속 오프라인으로 떠요'), 'Connectivity & Reliability');
assert.equal(isPainSignal('좋아요 완전 편리해요', 5), false);
assert.equal(isPainSignal('ㅇㅇ', 1), false);
assert.equal(isPainSignal('I never used it', 1), false);
assert.equal(isPainSignal("I've released a new driver. Offline devices no longer fail."), false);
console.log('OK rating / Korean / forum context');

assert.equal(isCompetitorLossSignal('Aqara camera presets work in routines with my driver'), false);
assert.equal(isCompetitorLossSignal('It displays faster than the Google Home app in SmartThings'), false);
assert.equal(isCompetitorLossSignal('Home Assistant is far more reliable than SmartThings'), true);
assert.equal(isCompetitorLossSignal('Definitely switching to Hubitat'), true);
const many = Array.from({ length: 8 }, () => ({ text: 'Switching to Home Assistant', category: 'Performance' }));
const manyInsights = buildInsights({ top10: [], painItemsRecent: many, totalPainItems: 8 });
assert.equal(manyInsights.churnCount, 8, 'count must not be capped by the number of quotes shown');
assert.equal(manyInsights.churnHits.length, 5);
assert.equal(manyInsights.competitorLossCount, 8);
console.log('OK competitor signals and counts');

// --- dedupe.js ---
const dupeItems = [
  { id: 'a', category: 'Performance', text: 'The app crashes on launch', date: daysAgo(5) },
  { id: 'b', category: 'Performance', text: 'The app crashes on launch', date: daysAgo(1) },
  { id: 'c', category: 'Performance', text: 'Totally different complaint about battery drain', date: daysAgo(2) },
];
const deduped = dedupe(dupeItems);
assert.equal(deduped.length, 2);
const merged = deduped.find((i) => i.text.includes('crashes'));
assert.equal(merged.occurrences, 2);
assert.equal(merged.date, dupeItems[1].date); // keeps most recent date
console.log('OK dedupe()');

assert.equal(uniqueById([{ id: 'x' }, { id: 'x' }, { id: 'y' }]).length, 2);
console.log('OK uniqueById()');

// --- analyze.js + report.js with synthetic fixture spanning 12 months ---
const now = new Date();
const fixture = [];
let idCounter = 0;
function push(category, text, monthsAgoN, painOverride = true) {
  const d = new Date(now);
  d.setMonth(d.getMonth() - monthsAgoN);
  fixture.push({
    id: `fixture_${idCounter++}`,
    source: 'reddit',
    author: 'tester',
    title: '',
    text,
    url: 'https://example.com',
    date: d.toISOString(),
    category,
    sentiment: painOverride ? 'negative' : 'positive',
    pain: painOverride,
  });
}

// Connectivity & Reliability: heavy recent volume -> should be #1 with strong growth
for (let i = 0; i < 2; i++) push('Connectivity & Reliability', 'Hub keeps going offline, terrible', 10);
for (let i = 0; i < 12; i++) push('Connectivity & Reliability', `Device disconnects randomly #${i}`, 1);

// Automation & Routine: steady across the year (no growth)
for (let i = 0; i < 9; i++) push('Automation & Routine', `Routine failed to trigger #${i}`, 6);
for (let i = 0; i < 3; i++) push('Automation & Routine', `Routine failed to trigger recent #${i}`, 1);

// Performance: declining (lots in prior period, fewer recently)
for (let i = 0; i < 10; i++) push('Performance', `App crashes a lot #${i}`, 7);
for (let i = 0; i < 1; i++) push('Performance', 'App crashes occasionally', 1);

// AI / Voice: brand new issue only in the last 2 months
for (let i = 0; i < 4; i++) push('AI / Voice', `Bixby voice command fails #${i}`, 1);

const analysis = analyze(fixture, now);

assert.ok(analysis.top10.length > 0, 'top10 should not be empty');
assert.equal(analysis.top10[0].category, 'Connectivity & Reliability', 'highest-volume category should rank #1');
assert.equal(analysis.top10[0].rank, 1);
assert.ok(analysis.top10[0].growth > 0, 'Connectivity & Reliability should show positive growth');

const aiRow = analysis.allRows.find((r) => r.category === 'AI / Voice');
assert.equal(aiRow.growthLabel, '신규', 'brand-new-issue category should be labelled 신규');

const perfRow = analysis.allRows.find((r) => r.category === 'Performance');
assert.ok(perfRow.growth < 0, 'Performance should show negative growth (declining)');
assert.ok(
  analysis.declining.some((r) => r.category === 'Performance'),
  'Performance should appear in declining section'
);
assert.ok(
  analysis.rising.some((r) => r.category === 'AI / Voice' || r.category === 'Connectivity & Reliability'),
  'rising section should include at least one growing category'
);

for (const cat of CATEGORIES) {
  assert.ok(
    analysis.allRows.find((r) => r.category === cat),
    `every category should have a row, missing ${cat}`
  );
}
const mk = (n, source) => Array.from({ length: n }, () => ({ source }));
const vol = { recent: { play: 1000 }, prior: { play: 500 } };
assert.equal(compareToExpected(mk(100, 'play'), mk(50, 'play'), vol).trend, 'flat', 'twice the posts, twice the complaints = no change');
assert.equal(compareToExpected(mk(200, 'play'), mk(50, 'play'), vol).trend, 'up');
assert.equal(compareToExpected(mk(50, 'play'), mk(50, 'play'), vol).trend, 'down');
assert.equal(compareToExpected(mk(3, 'play'), mk(1, 'play'), vol).trend, 'flat', 'tiny samples are not a trend');
assert.equal(kstDate('2026-12-24T19:07:00Z'), '2026-12-25');
assert.equal(kstDateTime('2026-12-24T19:07:00Z'), '2026-12-25 04:07 KST');
console.log('OK analyze()');

const markdown = renderReport(analysis);
assert.ok(markdown.includes("# Victor's VoC Crawler"));
assert.ok(markdown.includes('## Top 10 Pain Points'));
assert.ok(markdown.includes('## Spotlight'));
assert.ok(markdown.includes('Energy Management'));
assert.ok(markdown.includes('## 신규 증가 이슈'));
assert.ok(markdown.includes('## 감소 이슈'));
assert.ok(markdown.includes('## PM Insight'));
assert.ok(markdown.includes('## Executive Summary'));
assert.ok(!markdown.includes('사전 작성 문구') && !markdown.includes('Root Cause'));
const perf = Array.from({ length: 12 }, (_, i) => ({
  id: `s${i}`, rating: 1, date: daysAgo(i), text: i < 9 ? 'My TV remote is stuck, it won’t stop loading' : 'Crashes on download',
}));
const sym = summarizeSymptoms('Performance', [...perf, { id: 'f', text: 'loading', date: daysAgo(1) }]);
assert.equal(sym.reviewCount, 12, 'forum posts are not counted');
assert.equal(sym.symptoms.find((x) => x.label === '로딩이 끝나지 않음').count, 9, '"download" is not "load"');
assert.equal(sym.conditions[0].label, 'TV');
assert.equal(summarizeSymptoms('Performance', perf.slice(0, 5)).symptoms.length, 0, 'too few reviews to break down');
assert.ok(markdown.includes('수집 0건'));
assert.ok(markdown.includes('판정 기준 변경'));
const limited = analyze([
  { id: 'n1', source: 'play', rating: 1, text: 'Cannot log in to my account', date: daysAgo(3), category: 'Uncategorized', pain: true },
  { id: 'n2', source: 'smartthings_community', text: 'Hub offline', date: daysAgo(3), category: 'Connectivity & Reliability', pain: true },
], now).limitations;
assert.equal(limited.uncategorizedCount, 1);
assert.equal(limited.forumCount, 1);
assert.equal(limited.uncoveredTopics[0].count, 1);
const sectionOrder = ['## Notice', '## Executive Summary', '## PM Insight', '## 신규 증가 이슈', '## 감소 이슈', '## Top 10 Pain Points', '## Spotlight', '## Sources']
  .map((h) => markdown.indexOf(h));
assert.ok(sectionOrder.every((pos, i) => pos >= 0 && (i === 0 || pos > sectionOrder[i - 1])), 'sections out of order');
assert.ok(markdown.includes('Connectivity & Reliability'));
console.log('OK renderReport()');

console.log('\nAll self-tests passed.');
