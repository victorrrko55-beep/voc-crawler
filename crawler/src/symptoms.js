// Breaks a category's complaints down into the symptoms and conditions users
// actually mention. This is counting, not diagnosis: "TV" being mentioned does
// not make the TV the cause. One review can match several patterns.
//
// Only star-rated store reviews are counted; forum posts mix questions and
// advice with complaints.

// Situations that can accompany any kind of complaint.
const CONDITIONS = [
  ['TV', /\btvs?\b|\btelevisions?\b|티비|텔레비전/],
  ['세탁기·건조기', /\bwash(?:er|ing machine)s?\b|\bdryers?\b|세탁기|건조기/],
  ['냉장고', /\bfridges?\b|\brefrigerators?\b|냉장고/],
  ['에어컨', /\bair ?con(?:ditioner|ditioning|ditioners)?\b|\bac unit|에어컨/],
  ['로봇청소기', /\bvacuums?\b|\bjet ?bot|로봇 ?청소기|로청/],
  ['스마트태그', /\b(?:smart ?)?tags? ?2?\b|스마트 ?태그|태그/],
  ['조명·플러그', /\blights?\b|\bbulbs?\b|\bplugs?\b|전등|조명|전구|플러그/],
  ['앱 업데이트', /\bupdat(?:e|es|ed|ing)\b|new version|업데이트|업뎃|업댓/],
  ['Wi-Fi·공유기', /\bwi-?fi\b|\brouters?\b|와이파이|공유기/],
  ['로그인·계정', /\blog(?:ging|ged)? ?(?:in|out)\b|\bsign(?:ing|ed)? ?in\b|\baccounts?\b|로그인|로그아웃|계정/],
  ['재설치 후에도 반복', /re-?install|재설치|다시 설치|다시 깔/],
];

const SYMPTOMS = {
  'Device Onboarding': [
    ['기기를 찾거나 인식하지 못함', /(?:can't|cannot|won't|doesn't|not|never|unable to) (?:\w+ ){0,2}(?:find|detect|recogni[sz]e|see|discover)\b|인식/],
    ['등록·추가 과정 언급', /\b(?:add|register|registration|pair|pairing|set ?up|setting up)\b|등록|추가|페어링/],
    ['기존 기기가 사라짐', /disappear|\bremoved (?:all |my )|devices? (?:are |is |were )?(?:all )?gone\b|사라|없어졌/],
  ],
  'Connectivity & Reliability': [
    ['연결되지 않음', /(?:can't|cannot|can not|won't|doesn't|does not|not|never|unable to|fails? to|failed to|couldn't|trouble) (?:\w+ ){0,2}connect|연결이? ?(?:도 ?)?(?:안|못|되지)|연동이? ?안/],
    ['연결 끊김·재연결 반복', /disconnect|reconnect|\b(?:drops?|dropping|dropped)\b|\b(?:los(?:es|ing|e|t)) (?:\w+ ){0,2}connect|끊/],
    ['오프라인·꺼짐으로 잘못 표시', /\boffline\b|(?:tv|device|it) is (?:turned )?off\b|오프라인/],
    ['명령에 반응 없음', /not respond|doesn't respond|don't respond|unresponsive|no response|반응이? ?(?:없|안)/],
  ],
  'Automation & Routine': [
    ['루틴·예약 실행 문제', /(?:routine|automation|schedule)s? (?:\w+ ){0,3}(?:(?:not|never|don't|doesn't|won't|didn't) (?:\w+ )?(?:work|run|trigger|start|fire)|fail|stopped|broke)|(?:ignores?|stopped) (?:\w+ ){0,4}(?:routine|automation)|(?:루틴|자동화|예약).{0,12}(?:안 ?(?:됨|돼|되|됩)|실행되지|못|오류)/],
    ['설정·편집 언급', /\b(?:create|creating|edit|editing|set ?up|configure)\b|설정|만들/],
    ['저절로·무작위 동작', /by (?:itself|themselves)|on its own|randomly|저절로|제멋대로|지멋대로/],
  ],
  'UX/UI': [
    ['사용이 어렵거나 복잡함', /hard to|difficult|complicat|confus|unintuitive|not (?:\w+ )?(?:user friendly|intuitive)|clunky|clutter|복잡|어렵|직관/],
    ['찾기·이동 어려움', /(?:can't|cannot|hard to|impossible to|difficult to|where) (?:\w+ ){0,2}find|hard to navigate|navigat|찾기|못 ?찾/],
    ['화면·디자인 언급', /\b(?:new|redesign|layout|design|interface|ui|gui)\b|디자인|인터페이스|화면|아이콘|위젯/],
    ['글자·가독성', /\bfonts?\b|\btiny\b|too small|글자|글씨|가독성|안 ?보/],
  ],
  'Multi-brand Integration': [
    ['Google Home·Nest', /google (?:home|nest|assistant)|\bnest\b|구글/],
    ['Alexa', /\balexa\b|\becho\b|알렉사/],
    ['Home Assistant·API', /home ?assistant|\bapi\b/],
    ['Apple Home', /apple home|homekit|애플 ?홈|홈킷/],
    ['Matter', /\bmatter (?:device|bulb|bridge|hub|support|over)|매터/],
    ['호환되지 않음', /compatib|doesn't work with|not support|doesn't support|호환|지원/],
  ],
  'Notification & Alert': [
    ['광고·팝업·스팸성 알림', /pop-? ?ups?|pops up|\bspam|\bads?\b|advert|unwanted|too many|광고|그만|팝업|스팸/],
    ['알림이 오지 않음', /(?:\bno|(?:not|never|don't|doesn't|didn't|stopped) (?:get|getting|receive|receiving|send|sending|notify)(?: \w+){0,2}) (?:notif|alert)|(?:doesn't|didn't|won't|never|not) (?:notify|alert)|알[림람]이? ?(?:안|없|못)/],
    ['알림을 끌 수 없음', /(?:turn|switch|shut) (?:\w+ ){0,3}off|disable|끄|꺼/],
  ],
  Performance: [
    ['로딩이 끝나지 않음', /\bload(?:s|ing|ed)?\b|\bspin|buffer|로딩|버퍼링/],
    ['느림', /\bslow|\blag|sluggish|takes (?:forever|ages|too long|so long)|느려|느리|느림|딜레이|버벅/],
    ['멈춤', /freez|frozen|\bhangs?\b|\bstuck\b|멈춤|멈춰|멈추|먹통/],
    ['앱이 꺼지거나 실행되지 않음', /crash|keeps closing|(?:won't|doesn't|not|can't|never) (?:\w+ )?open|튕|(?:앱|어플)이? ?.{0,8}꺼[져지]|바로 ?꺼|실행이? ?(?:안|되지)/],
    ['버그·오작동', /\bbug|glitch|오류|버그/],
  ],
  'AI / Voice': [
    ['Bixby', /bixby|빅스비/], ['Gemini', /gemini|제미나이/], ['Alexa', /\balexa\b/],
    ['음성 인식·마이크', /microphone|\bmic\b|voice|understand|음성|마이크/],
  ],
  'Security & Privacy': [
    ['과도한 권한 요구', /permission|\baccess\b|권한/],
    ['개인정보 수집', /personal|private|privacy|\bdata\b|information|\binfo\b|개인 ?정보|주민번호|전화번호/],
    ['추적·감시 우려', /track|spy|surveil|invasi|감시|추적/],
    ['해킹·보안 우려', /hack|breach|security|unauthorized|해킹|보안/],
  ],
  'Ecosystem Management': [
    ['위치·공간 관리', /location|\brooms?\b|\bhomes?\b|위치|공간/],
    ['구성원·공유', /\bmembers?\b|family|shar(?:e|ed|ing)|구성원|가족|공유/],
  ],
  'Energy Management': [
    ['사용량 표시·모니터링 언급', /usage|monitor|consumption|\bkwh\b|사용량|전력|전기/],
    ['에너지 절약 모드', /ai energy|energy (?:mode|saving)|절약/],
  ],
};

const MIN_REVIEWS = 10;
const MIN_COUNT = 2;

function tally(items, patterns, limit) {
  return patterns
    .map(([label, re]) => {
      const hits = items.filter((i) => re.test(i.plain));
      return { label, count: hits.length, share: Math.round((hits.length / items.length) * 100), hits };
    })
    .filter((r) => r.count >= MIN_COUNT)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

// Latest review for the top symptom that is short enough to read at a glance.
function pickExample(hits, excludeId) {
  const sorted = [...hits]
    .filter((h) => h.item.id !== excludeId)
    .sort((a, b) => new Date(b.item.date) - new Date(a.item.date));
  return (sorted.find((h) => h.plain.length >= 40 && h.plain.length <= 220) || sorted[0])?.item || null;
}

export function summarizeSymptoms(category, items, excludeId = null) {
  const reviews = items
    .filter((i) => i.rating != null)
    .map((item) => ({
      item,
      plain: (item.text || '').toLowerCase().replace(/[‘’`]/g, "'").replace(/\s+/g, ' '),
    }));
  const base = { reviewCount: reviews.length, symptoms: [], conditions: [], example: null };
  if (reviews.length < MIN_REVIEWS) return base;

  const symptoms = tally(reviews, SYMPTOMS[category] || [], 3);
  const conditions = tally(reviews, CONDITIONS, 3);
  const strip = ({ label, count, share }) => ({ label, count, share });
  return {
    ...base,
    symptoms: symptoms.map(strip),
    conditions: conditions.map(strip),
    example: symptoms[0] ? { label: symptoms[0].label, item: pickExample(symptoms[0].hits, excludeId) } : null,
  };
}

export { SYMPTOMS, CONDITIONS };
