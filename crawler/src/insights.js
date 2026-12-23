const CHURN_KEYWORDS = [
  'leaving smartthings', 'giving up on',
  'done with smartthings', 'refund', 'no longer using', 'moved away from',
];

// "switched to this driver" is not churn, so a platform or brand must follow.
const SWITCH_PATTERN =
  /\b(?:switch(?:ing|ed)?|mov(?:ing|ed)) (?:over |back )?to (?:home ?assistant|ha\b|hubitat|homey|aqara|apple|homekit|google|alexa|amazon|lg\b|sony|another|other|a different|something else)/;

const MIGRATED_PATTERN = /\b(?:migrat|switch|mov)\w* .{0,60}\bfrom (?:smartthings|st) to\b/;

// Uninstalling is only churn when it isn't a troubleshooting step.
const FINAL_UNINSTALL = /\b(?:finally|permanently) uninstall/;
const UNINSTALL = /(?<!can't |can’t |cannot )\buninstall/;
const TROUBLESHOOTING =
  /re-?install|re-?download|clear(?:ed|ing)? (?:the |my |app )*(?:cache|data)|from scratch|uninstall\w* (?:the |my )?(?:device|driver|hub|integration)/;

export function isChurnSignal(text) {
  const t = (text || '').toLowerCase().replace(/\s+/g, ' ');
  if (CHURN_KEYWORDS.some((k) => t.includes(k)) || SWITCH_PATTERN.test(t) || MIGRATED_PATTERN.test(t)) return true;
  return FINAL_UNINSTALL.test(t) || (UNINSTALL.test(t) && !TROUBLESHOOTING.test(t));
}

// Maps a matched keyword to a display name so multiple spellings of the same
// competitor (e.g. "home assistant" / "homeassistant") collapse into one.
const COMPETITOR_DISPLAY_NAMES = {
  'home assistant': 'Home Assistant',
  homeassistant: 'Home Assistant',
  hubitat: 'Hubitat',
  'apple home': 'Apple Home',
  homekit: 'Apple Home',
  'google home': 'Google Home',
  aqara: 'Aqara',
  homey: 'Homey',
};
const COMPETITOR_KEYWORDS = Object.keys(COMPETITOR_DISPLAY_NAMES);

// How many quotes are printed per section. Counts always cover every match.
const MAX_QUOTES = 5;

function findCompetitor(text) {
  const t = (text || '').toLowerCase();
  return COMPETITOR_KEYWORDS.find((k) => t.includes(k)) || null;
}

// "X works better than SmartThings". The reverse ("faster than Google Home")
// must not match, so SmartThings has to come after "than".
const INFERIOR_PATTERN =
  /\b(?:better|easier|faster|smoother|more (?:reliable|stable))\b.{0,80}\bthan (?:\w+ ){0,3}(?:smartthings|st)\b/;

// Naming another platform is usually an integration question, not criticism,
// so a post only counts here if it compares SmartThings unfavourably or says
// the author is moving to that platform.
export function isCompetitorLossSignal(text) {
  const t = (text || '').toLowerCase().replace(/\s+/g, ' ');
  return Boolean(findCompetitor(t)) &&
    (SWITCH_PATTERN.test(t) || MIGRATED_PATTERN.test(t) || INFERIOR_PATTERN.test(t));
}

// The value held by more than half of the list, or null if there is none.
function majority(values) {
  const counts = new Map();
  for (const v of values) counts.set(v, (counts.get(v) || 0) + 1);
  for (const [v, c] of counts) if (c * 2 > values.length) return v;
  return null;
}

// Builds the PM Insight + Executive Summary sections from already-ranked
// category rows and the raw pain-signal item pool.
export function buildInsights({ top10, allRows, painItemsRecent, totalPainItems }) {
  const mostUrgent = top10[0];
  const second = top10[1];

  const churnItems = painItemsRecent.filter((item) => isChurnSignal(item.text));
  const competitorMentions = painItemsRecent.filter((item) => findCompetitor(item.text));
  const competitorLossItems = competitorMentions.filter((item) => isCompetitorLossSignal(item.text));

  const churnHits = churnItems.slice(0, MAX_QUOTES).map((item) => ({ item }));
  const competitorHits = competitorLossItems.slice(0, MAX_QUOTES).map((item) => ({ item }));
  const churnTopCategory = majority(churnItems.map((item) => item.category));

  const nextReleasePriority = [...top10]
    .filter((r) => r.trend === 'up')
    .sort((a, b) => (b.growth ?? Infinity) - (a.growth ?? Infinity))
    .slice(0, 3);

  const urgentShare = mostUrgent && totalPainItems
    ? Math.round((mostUrgent.totalFrequency / totalPainItems) * 100)
    : null;
  const urgentGapToSecond = mostUrgent && second ? mostUrgent.recentCount - second.recentCount : null;

  return {
    mostUrgent,
    second,
    urgentShare,
    urgentGapToSecond,
    churnHits,
    churnCount: churnItems.length,
    churnTopCategory,
    competitorHits,
    competitorLossCount: competitorLossItems.length,
    competitorMentionCount: competitorMentions.length,
    nextReleasePriority,
    totalPainItems,
  };
}

export function buildExecutiveSummary({ top10, insights, totalPainItems }) {
  const lines = [];
  const top1 = top10[0];
  const top2 = top10[1];
  lines.push(
    `최근 12개월간 SmartThings 앱 관련 부정 VOC ${totalPainItems}건을 분석한 결과, ` +
      `가장 시급한 Pain Point는 "${top1?.category ?? 'N/A'}"이며 최근 3개월 발생 빈도가 ` +
      `${top1?.recentCount ?? 0}건(수집량 보정 증감률 ${top1?.growthLabel ?? 'N/A'})으로 나타났다.`
  );
  if (top2) {
    lines.push(
      `2위는 "${top2.category}"로 12개월 누적 ${top2.totalFrequency}건, 최근 3개월 ${top2.recentCount}건(수집량 보정 증감률 ${top2.growthLabel})이다.`
    );
  }
  lines.push(
    insights.churnCount > 0
      ? `일부 사용자는 대체 솔루션으로의 이탈 의사를 직접 언급(${insights.churnCount}건)하여 이탈 위험 신호가 관측된다.`
      : '직접적인 이탈(전환) 언급은 아직 제한적이나, 상위 Pain Point의 누적 시 이탈 위험으로 이어질 수 있다.'
  );
  lines.push(
    insights.competitorMentionCount > 0
      ? `경쟁/대체 플랫폼이 언급된 부정 VOC는 ${insights.competitorMentionCount}건이며, 이 중 SmartThings의 열위나 해당 플랫폼으로의 전환을 직접 표현한 VOC는 ${insights.competitorLossCount}건이다.`
      : '경쟁/대체 플랫폼이 언급된 부정 VOC는 확인되지 않았다.'
  );
  lines.push(
    insights.nextReleasePriority.length > 0
      ? `차기 릴리즈에서는 수집량을 보정해도 증가가 뚜렷한 ${insights.nextReleasePriority.map((r) => r.category).join(', ')} 항목을 우선 검토 대상으로 제안한다.`
      : '수집량을 보정했을 때 증가가 뚜렷한 카테고리는 없다.'
  );
  return lines;
}
