import { SOURCE_DIRECTORY } from './config.js';
import { kstDate, kstDateTime } from './dates.js';

function fmtDate(iso) {
  if (!iso) return 'N/A';
  return kstDate(iso);
}

function quote(item) {
  if (!item) return '(대표 VOC 없음)';
  const text = (item.text || '').replace(/\s+/g, ' ').trim().slice(0, 220);
  return `"${text}${item.text && item.text.length > 220 ? '…' : ''}" — ${item.source}, ${fmtDate(item.date)} ([원문](${item.url}))`;
}

function shareList(list) {
  return list.map((s) => `${s.label} ${s.count}건(${s.share}%)`).join(', ');
}

function renderSymptomLines(summary) {
  if (summary.symptoms.length === 0) {
    return [`- 주요 증상 (VOC 집계): 앱마켓 불만 리뷰가 ${summary.reviewCount}건으로 적어 집계하지 않음`];
  }
  const lines = [`- 주요 증상 (VOC 집계, 앱마켓 ${summary.reviewCount}건 기준): ${shareList(summary.symptoms)}`];
  if (summary.conditions.length > 0) lines.push(`- 함께 언급된 조건: ${shareList(summary.conditions)}`);
  if (summary.example?.item) lines.push(`- "${summary.example.label}" 사례: ${quote(summary.example.item)}`);
  return lines;
}

function topSymptomText(summary) {
  return summary.symptoms.length > 0 ? ` — 주요 증상: ${shareList(summary.symptoms)}` : '';
}

function renderTop10Item(row) {
  return [
    `### ${row.rank}. ${row.category}`,
    '',
    `- 순위: ${row.rank}`,
    `- 카테고리: ${row.category}`,
    `- 발생 빈도: ${row.totalFrequency}건 (최근 3개월 ${row.recentCount}건 / 이전 9개월 ${row.priorCount}건)`,
    `- 증감률(수집량 보정): ${row.growthLabel}`,
    `- 대표 VOC: ${quote(row.representative)}`,
    `- Pain Point 요약: ${summarize(row)}`,
    ...renderSymptomLines(row.symptomSummary),
    '',
  ].join('\n');
}

function summarize(row) {
  const trend = {
    up: row.growth === null
      ? '이전 9개월에는 없다가 최근 3개월에 새로 나타났으며,'
      : `수집량을 보정해도 최근 3개월 비중이 이전 대비 ${row.growthLabel} 늘었으며,`,
    down: `수집량을 보정하면 최근 3개월 비중이 이전 대비 ${row.growthLabel} 줄었으며,`,
    flat: '수집량을 보정하면 이전 9개월과 뚜렷한 차이가 없으며,',
  }[row.trend];
  return `${trend} '${row.category}' 관련 부정 VOC가 총 ${row.totalFrequency}건 누적됨.`;
}

function renderSpotlightItem(row) {
  if (row.totalFrequency === 0) {
    return [
      `### ${row.category}`,
      '',
      `아직 수집된 '${row.category}' 관련 부정 VOC가 없습니다. 데이터가 쌓이면 이 섹션에 자동으로 표시됩니다.`,
      '',
    ].join('\n');
  }
  const rankNote = row.rank
    ? `현재 Top 10 ${row.rank}위에도 랭크되어 있습니다.`
    : 'Top 10 순위 밖이지만 관심 카테고리로 지정되어 항상 이 리포트에 표시됩니다.';
  return [
    `### ${row.category}`,
    '',
    `- 발생 빈도: ${row.totalFrequency}건 (최근 3개월 ${row.recentCount}건 / 이전 9개월 ${row.priorCount}건)`,
    `- 증감률(수집량 보정): ${row.growthLabel}`,
    `- 대표 VOC: ${quote(row.representative)}`,
    ...renderSymptomLines(row.symptomSummary),
    `- ${rankNote}`,
    '',
  ].join('\n');
}

function renderSpotlightSection(spotlights) {
  if (!spotlights || spotlights.length === 0) return '';
  return [
    '## Spotlight',
    '',
    '순위와 무관하게 항상 추적하는 관심 카테고리입니다.',
    '',
    spotlights.map(renderSpotlightItem).join('\n'),
  ].join('\n');
}

function renderTrendList(rows, emptyText) {
  if (rows.length === 0) return emptyText;
  return rows
    .map((r) => `- **${r.category}**: ${r.growthLabel} (최근 3개월 ${r.recentCount}건 / 이전 9개월 ${r.priorCount}건)`)
    .join('\n');
}

function quoteBullet(h) {
  const text = h.item.text.slice(0, 160).replace(/\s+/g, ' ').trim();
  return `- "${text}${h.item.text.length > 160 ? '…' : ''}" — ${h.item.source}, ${fmtDate(h.item.date)} ([원문](${h.item.url}))`;
}

function renderUrgentSection(insights) {
  const { mostUrgent, second, urgentShare, urgentGapToSecond } = insights;
  if (!mostUrgent) return 'N/A';
  const shareLine = urgentShare != null ? `12개월 누적 ${mostUrgent.totalFrequency}건으로 전체 부정 VOC의 ${urgentShare}%를 차지` : `12개월 누적 ${mostUrgent.totalFrequency}건`;
  const gapLine = second
    ? `, 2위(${second.category}, 최근 3개월 ${second.recentCount}건)보다 ${urgentGapToSecond}건 더 많음`
    : '';
  return [
    `**${mostUrgent.category}** — 최근 3개월 ${mostUrgent.recentCount}건(수집량 보정 증감률 ${mostUrgent.growthLabel}), ${shareLine}${gapLine}.`,
    '',
    ...renderSymptomLines(mostUrgent.symptomSummary),
  ].join('\n');
}

function shownNote(hits, total) {
  return total > hits.length ? ` (최신 ${hits.length}건 표시)` : '';
}

function renderChurnSection(insights) {
  const { churnHits, churnCount, churnTopCategory } = insights;
  if (churnCount === 0) {
    return '직접적인 이탈(전환/삭제) 언급 VOC는 발견되지 않았습니다. 다만 상위 Pain Point가 누적될 경우 잠재적 이탈로 이어질 수 있어 지속 모니터링이 필요합니다.';
  }
  const catLine = churnTopCategory ? ` 주로 **${churnTopCategory}** 관련 맥락에서 언급됨.` : '';
  return [
    `대체 솔루션으로의 전환·삭제 의사를 직접 언급한 VOC ${churnCount}건 확인${shownNote(churnHits, churnCount)}.` +
      ` 건수는 많지 않지만 자발적 이탈 의사 표현은 일반 불만보다 드물게 나타나는 강한 신호이므로 주시가 필요합니다.${catLine}`,
    '',
    ...churnHits.map(quoteBullet),
  ].join('\n');
}

function renderCompetitorSection(insights) {
  const { competitorHits, competitorLossCount, competitorMentionCount } = insights;
  if (competitorMentionCount === 0) {
    return '최근 3개월 부정 VOC 중 경쟁/대체 플랫폼을 언급한 글은 없습니다.';
  }
  const lines = [
    `- 경쟁/대체 플랫폼 언급: ${competitorMentionCount}건 (연동 문의, 사용법 등 단순 언급 포함)`,
    `- 이 중 SmartThings의 열위 또는 해당 플랫폼으로의 전환을 직접 표현: ${competitorLossCount}건`,
  ];
  if (competitorLossCount > 0) {
    lines.push('', `열위·전환을 표현한 VOC${shownNote(competitorHits, competitorLossCount)}:`, '', ...competitorHits.map(quoteBullet));
  }
  return lines.join('\n');
}

function renderNextReleaseSection(insights) {
  const { nextReleasePriority } = insights;
  if (nextReleasePriority.length === 0) return '수집량을 보정했을 때 증가가 뚜렷한 카테고리가 없습니다.';
  return [
    `수집량을 보정해도 증가가 뚜렷한 카테고리를 차기 릴리즈 검토 우선순위로 제안합니다:`,
    '',
    ...nextReleasePriority.map(
      (r, i) => `${i + 1}. **${r.category}** (${r.growthLabel})${topSymptomText(r.symptomSummary)}`
    ),
  ].join('\n');
}

function renderPmInsight(analysis) {
  const { insights } = analysis;
  return [
    '### 가장 시급한 개선 과제',
    '',
    renderUrgentSection(insights),
    '',
    '### 사용자 이탈 위험 요소',
    '',
    renderChurnSection(insights),
    '',
    '### 경쟁 플랫폼 언급 현황',
    '',
    renderCompetitorSection(insights),
    '',
    '### 차기 릴리즈 우선 검토 항목',
    '',
    renderNextReleaseSection(insights),
  ].join('\n');
}

// Known limits of the numbers below. Counts are recomputed on every run; the
// forum accuracy figure comes from the manual check described in the README.
function renderNotice(limitations, totalPainItems) {
  const n = (v) => v.toLocaleString('en-US');
  const { forumCount, uncategorizedCount, uncoveredTopics, recentMonthlyVolume, priorMonthlyVolume } = limitations;
  const topics = uncoveredTopics.filter((t) => t.count > 0).map((t) => `${t.label} ${n(t.count)}건`).join(', ');
  return [
    '## Notice',
    '',
    '이 리포트의 수치를 볼 때 참고할 사항입니다.',
    '',
    '- **판정 기준 변경(2026-12-24):** 별점과 한국어 표현을 판정에 반영하면서 부정 VOC 건수가 크게 늘었습니다(같은 12월 23일 데이터 기준 836건 → 2,757건). 불만이 급증한 것이 아니며, 이전 리포트의 건수·순위·증가율과 직접 비교할 수 없습니다.',
    `- **게시판 글 판정:** 분석 대상 ${n(totalPainItems)}건 중 ${n(forumCount)}건은 게시판 글입니다. 질문·조언·불만이 섞여 있어 키워드 방식으로는 구분이 정확하지 않습니다(2026-12-24 표본 60건 검증에서 불만 판정이 맞은 비율 35%).`,
    `- **집계에서 빠진 불만:** 불만으로 판정됐지만 해당하는 카테고리가 없는 ${n(uncategorizedCount)}건은 이 리포트의 건수와 순위에 포함되지 않았습니다.${topics ? ` 주요 주제: ${topics}(중복 포함).` : ''}`,
    '- **주요 증상·조건:** 앱마켓의 불만 리뷰에서 해당 표현이 나온 건수이며, 한 리뷰가 여러 항목에 셀 수 있습니다. 함께 언급되었다는 뜻일 뿐 원인으로 확인된 것은 아닙니다.',
`- **증감률:** 월평균 수집량이 이전 9개월 ${n(priorMonthlyVolume)}건, 최근 3개월 ${n(recentMonthlyVolume)}건으로 달라, 증감률은 사이트별 수집량을 보정한 값입니다. 건수 자체의 증감이 아니라 수집된 글에서 차지하는 비중의 변화이며, 우연한 변동 범위일 수 있으면 "뚜렷한 변화 아님"으로 표시합니다.`,
    '',
  ].join('\n');
}

export function renderReport(analysis) {
  const { generatedAt, windowStart, recentStart, top10, spotlights, rising, declining, executiveSummary, totalPainItems, totalRawItems } = analysis;

  const header = [
    "# Victor's VoC Crawler",
    '',
    `- 생성 시각: ${kstDateTime(generatedAt)}`,
    `- 분석 기간: ${fmtDate(windowStart)} ~ ${fmtDate(generatedAt)} (최근 12개월)`,
    `- 최근 구간: ${fmtDate(recentStart)} ~ ${fmtDate(generatedAt)} (최근 3개월) vs 이전 9개월`,
    `- 분석 대상 부정 VOC: ${totalPainItems}건 (전체 수집 VOC ${totalRawItems}건 중)`,
    '',
  ].join('\n');

  const top10Section =
    top10.length > 0
      ? top10.map(renderTop10Item).join('\n')
      : '_아직 충분한 VOC 데이터가 수집되지 않았습니다. `npm run collect`를 실행해 데이터를 먼저 수집하세요._\n';

  const spotlightSection = renderSpotlightSection(spotlights);

  // Section order here is the order of the emailed report.
  const body = [
    renderNotice(analysis.limitations, totalPainItems),
    '## Executive Summary',
    '',
    executiveSummary.map((l) => `- ${l}`).join('\n'),
    '',
    '## PM Insight',
    '',
    renderPmInsight(analysis),
    '',
    '## 신규 증가 이슈',
    '',
    '수집량을 보정했을 때 최근 3개월 비중이 이전 9개월보다 뚜렷하게 늘어난 카테고리입니다.',
    '',
    renderTrendList(rising, '해당하는 카테고리가 없습니다.'),
    '',
    '## 감소 이슈',
    '',
    '수집량을 보정했을 때 최근 3개월 비중이 이전 9개월보다 뚜렷하게 줄어든 카테고리입니다.',
    '',
    renderTrendList(declining, '해당하는 카테고리가 없습니다.'),
    '',
    '## Top 10 Pain Points',
    '',
    top10Section,
    ...(spotlightSection ? [spotlightSection, ''] : []),
    '## Sources',
    '',
    renderSourceDirectory(analysis.sourceCounts),
    '',
  ].join('\n');

  return header + '\n' + body;
}

function renderSourceDirectory(sourceCounts = {}) {
  return SOURCE_DIRECTORY.map((s) => {
    const count = sourceCounts[s.key] || 0;
    let status = `수집 ${count.toLocaleString('en-US')}건`;
    if (!s.active) status = '현재 비활성 소스';
    else if (count === 0) status = '**수집 0건, 이 리포트에 반영된 데이터 없음**';
    return `- ${s.name} — [${s.url}](${s.url}) (${status})`;
  }).join('\n');
}
