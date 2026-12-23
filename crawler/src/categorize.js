import { CATEGORIES } from './config.js';

// Keyword weights per category. Matching is case-insensitive and anchored to
// the start of a word (see buildMatcher) against the item's title+text. A match on a multi-word phrase is
// weighted higher than a single generic word to reduce false positives.
const CATEGORY_KEYWORDS = {
  'Device Onboarding': [
    ['can\'t register', 3], ['won\'t register', 3], ['register my device', 2], ['re-add', 2], ['add them back', 3],
    ['won\'t find my', 2], ['can\'t find my tv', 3], ['not detected', 2], ['set up', 1], ['setting up', 1],
    ['기기 추가', 3], ['기기추가', 3], ['등록이 안', 3], ['등록 안', 3], ['등록이 되지', 3], ['등록불가', 3], ['다시 등록', 2],
    ['재등록', 2], ['인식이 안', 3], ['인식 안', 3], ['인식안', 3], ['인식을 못', 3], ['큐알', 2], ['페어링', 3],
    ['add device', 3], ['adding device', 3], ['pairing', 3], ['pair a', 2],
    ['won\'t pair', 3], ['failed to add', 3], ['setup failed', 3],
    ['couldn\'t find device', 3], ['scanning for devices', 2], ['qr code', 2],
    ['onboarding', 3], ['hub setup', 2], ['initial setup', 2], ['can\'t add', 2],
    ['device not found', 3], ['stuck at 90', 2], ['stuck adding', 3],
  ],
  'Connectivity & Reliability': [
    ['can\'t connect', 3], ['cannot connect', 3], ['can not connect', 3], ['couldn\'t connect', 3], ['never connect', 3],
    ['doesn\'t connect', 3], ['does not connect', 3], ['not connect', 3], ['will not connect', 3], ['not connecting', 3],
    ['fails to connect', 3], ['failed to connect', 3], ['lost connection', 3], ['connection issue', 3], ['connection problem', 3],
    ['bad connection', 3], ['stay connected', 3], ['constantly loses', 3], ['doesn\'t respond', 2], ['not respond', 2],
    ['don\'t respond', 2], ['says the tv is off', 3], ['my tv is off', 3], ['connection', 1],
    ['오프라인', 3], ['연결이 안', 3], ['연결 안', 3], ['연결안', 3], ['연결이 되지', 3], ['연결도 안', 3], ['연결이 끊', 3],
    ['연결 끊', 3], ['끊김', 2], ['끊겨', 2], ['끊어', 2], ['연동이 안', 3], ['연동 안', 3], ['연동안', 3], ['와이파이', 1], ['연결', 1],
    ['offline', 3], ['disconnect', 3], ['keeps dropping', 3], ['unresponsive', 3],
    ['connection lost', 3], ['won\'t connect', 3], ['wifi drop', 3],
    ['zigbee', 1], ['z-wave', 1], ['reconnect', 2], ['shows offline', 3],
    ['unreliable', 2], ['drops connection', 3], ['loses connection', 3],
    ['stopped responding', 3], ['device unavailable', 2],
  ],
  'Automation & Routine': [
    ['루틴', 3], ['자동화', 3], ['예약', 2],
    ['routine', 2], ['automation', 2], ['smartapp', 2], ['scene', 1],
    ['didn\'t trigger', 3], ['not triggering', 3], ['routine failed', 3],
    ['automation stopped', 3], ['scheduled routine', 2], ['routine didn\'t run', 3],
    ['automations broke', 3], ['routines stopped working', 3],
  ],
  'UX/UI': [
    ['hard to use', 3], ['difficult to use', 3], ['not user friendly', 3], ['not very user friendly', 3], ['user friendly', 1],
    ['user experience', 2], ['too many steps', 3], ['too complicated', 3], ['overcomplicated', 3], ['confusing', 2], ['ui', 2],
    ['gui', 2], ['ux', 2], ['can\'t find', 1], ['font', 1], ['easier to use', 2],
    ['불편', 1], ['직관적', 3], ['디자인', 2], ['아이콘', 2], ['글자', 2], ['글씨', 2], ['인터페이스', 3], ['화면 구성', 3],
    ['복잡', 2], ['가독성', 3], ['위젯', 2], ['버튼', 1], ['찾기 힘', 2], ['찾기 어', 2],
    ['confusing ui', 3], ['redesign', 2], ['clunky', 2], ['hard to find', 2],
    ['navigation', 1], ['cluttered', 2], ['interface', 1], ['layout', 1],
    ['ui is bad', 3], ['ui/ux', 2], ['too many taps', 2], ['user interface', 2],
    ['unintuitive', 3], ['hard to navigate', 3],
  ],
  'Multi-brand Integration': [
    ['home assistant integration', 3], ['타사', 3], ['구글홈', 3], ['구글 홈', 3], ['애플 홈', 3], ['홈킷', 3], ['매터', 3], ['투야', 3], ['hiot', 2],
    ['matter', 2], ['third-party device', 3], ['google home', 2], ['alexa', 2],
    ['ifttt', 2], ['doesn\'t work with', 2], ['incompatible', 3],
    ['not compatible', 3], ['homekit', 2], ['apple home', 2],
    ['third party integration', 3], ['works with other brands', 2],
    ['cross-brand', 2],
  ],
  'Notification & Alert': [
    ['pop up', 2], ['pop-up', 2], ['popup', 2], ['pops up', 2], ['pop ups', 2], ['notifications', 1], ['no alert', 3], ['spam', 2],
    ['알림', 2], ['알람', 2], ['푸시', 2], ['팝업', 2],
    ['no notification', 3], ['notifications delayed', 3], ['missed alert', 3],
    ['push notification', 2], ['alert not working', 3], ['notification lag', 3],
    ['doesn\'t notify', 3], ['silent notification', 2], ['late notification', 3],
  ],
  'Performance': [
    ['crash', 3], ['freeze', 3], ['frozen', 3], ['hangs', 2], ['lag', 2], ['sluggish', 3], ['very slow', 3], ['so slow', 3],
    ['too slow', 3], ['is slow', 3], ['slow', 1], ['won\'t load', 3], ['won\'t open', 3], ['doesn\'t open', 3], ['doesn\'t load', 3],
    ['not loading', 3], ['never loads', 3], ['nothing loads', 3], ['loading screen', 3], ['just spins', 3], ['spinning', 2],
    ['takes ages', 3], ['long time to load', 3], ['forever to', 2], ['buggy', 2], ['glitch', 2], ['keeps closing', 3],
    ['무한로딩', 3], ['무한 로딩', 3], ['로딩', 2], ['버퍼링', 3], ['느려', 3], ['느리', 3], ['느림', 3], ['딜레이', 3], ['렉', 2], ['먹통', 3],
    ['멈춤', 3], ['멈춰', 3], ['멈추', 3], ['튕', 3], ['꺼져버', 2], ['바로 꺼', 3], ['실행이 안', 3], ['실행 안', 3], ['실행안', 3],
    ['실행이 되지', 3], ['버벅', 3], ['발열', 2], ['배터리', 2],
    ['app crash', 3], ['crashes', 3], ['freezes', 3], ['freezing', 3],
    ['laggy', 2], ['slow to load', 3], ['battery drain', 3], ['high battery', 2],
    ['loading forever', 3], ['app is slow', 3], ['unresponsive app', 2],
    ['stuck loading', 3], ['takes forever', 2],
  ],
  'AI / Voice': [
    ['gemini', 2], ['microphone', 2], ['voice control', 2], ['빅스비', 3], ['음성', 2],
    ['bixby', 3], ['voice assistant', 2], ['ai feature', 2], ['generative ai', 2],
    ['smartthings ai', 3], ['voice command', 2], ['ai hub', 2],
    ['ai suggestion', 2], ['smart ai', 1],
  ],
  'Security & Privacy': [
    ['personal info', 3], ['personal details', 3], ['private information', 3], ['all of my information', 3], ['my information', 2],
    ['invasive', 3], ['invasion', 3], ['spyware', 3], ['spying', 3], ['access to information', 3], ['too much access', 3],
    ['too much info', 3], ['data harvest', 3], ['my data', 2],
    ['개인정보', 3], ['개인 정보', 3], ['권한', 2], ['보안', 2], ['해킹', 3], ['주민번호', 3],
    ['permission', 2], ['privacy', 3], ['data collection', 3], ['hacked', 3],
    ['2fa', 2], ['two-factor', 2], ['account breach', 3], ['unauthorized access', 3],
    ['security concern', 3], ['personal data', 2], ['tracking', 1],
  ],
  'Ecosystem Management': [
    ['room assignment', 3], ['multiple hubs', 3], ['switch location', 3],
    ['shared access', 2], ['family sharing', 2], ['device grouping', 3],
    ['manage devices', 2], ['location switching', 3], ['organize devices', 3],
    ['too many devices', 2], ['device list', 1],
  ],
  'Energy Management': [
    ['에너지', 3], ['전력', 2], ['전기요금', 3], ['전기세', 3],
    ['energy usage', 3], ['energy monitoring', 3], ['energy mode', 3],
    ['ai energy', 3], ['power consumption', 3], ['energy tab', 3],
    ['energy report', 2], ['energy saving', 2], ['energy consumption', 3],
    ['smartthings energy', 3], ['electricity usage', 2], ['power usage', 2],
    ['kwh', 2], ['energy data', 2], ['energy dashboard', 3],
  ],
};

const PAIN_WORDS = [
  'bad', 'badly', 'broken', "doesn't work", 'does not work', "won't", 'wont', 'cannot',
  "can't", 'cant', 'issue', 'problem', 'fail', 'failed', 'failing', 'crash',
  'annoying', 'disappointing', 'disappointed', 'worst', 'unable', 'stopped working',
  'glitch', 'bug', 'buggy', 'terrible', 'awful', 'useless', 'frustrat', 'horrible',
  'never works', 'garbage', 'unusable', 'poor', 'complain', 'sucks', 'hate it',
  'ridiculous', 'unacceptable',
];

const JOY_WORDS = [
  'great', 'love', 'excellent', 'amazing', 'perfect', 'awesome', 'fantastic',
  'works well', 'best app', 'highly recommend', 'smooth', 'reliable', 'happy',
];

// Everyday phrases that contain a keyword but mean something else. Removed
// before matching so "my bad" isn't a complaint and "no matter what" isn't
// about the Matter smart-home standard.
const IGNORED_PHRASES = [
  /\bmy bad\b/g,
  /\bnot (?:too |so |that |at all )?bad\b/g,
  /\b(?:no|without(?: any| a)?|zero|not? any|n't (?:had |have )?any) (?:real |major )?(?:issue|problem)s?\b/g,
  /\b(?:issue|problem)s? (?:is |are |was |were |has been |have been )?(?:now )?(?:resolved|fixed|solved)\b/g,
  /\b(?:fix(?:ed|es)?|resolved|solved) (?:the|an|my|this) (?:main )?(?:issue|problem)\b/g,
  /\bno matter\b/g,
  /\bmatter of\b/g,
  /\b(?:does|do|did|would)(?:n['’]?t| not)(?: really| even)? matter\b/g,
  /\bwhat(?:['’]?s| is) the matter\b/g,
];

// Keywords that must match as a whole word: their longer forms are unrelated
// ("matters", "badge").
const WHOLE_WORD = new Set(['matter', 'bad', 'ui', 'gui', 'ux', 'lag', 'spam', 'slow', 'crap', 'mess']);

function cleanText(text) {
  let t = (text || '').toLowerCase().replace(/[‘’`]/g, "'").replace(/\s+/g, ' ');
  for (const re of IGNORED_PHRASES) t = t.replace(re, ' ');
  return t;
}

// Anchored at a word start so "cant" doesn't hit "significant"; suffixes are
// still allowed so "crash" matches "crashing".
function buildMatcher(phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const end = WHOLE_WORD.has(phrase) ? '(?![a-z0-9])' : '';
  return new RegExp(`(?<![a-z0-9])${escaped}${end}`);
}

const CATEGORY_MATCHERS = Object.fromEntries(
  Object.entries(CATEGORY_KEYWORDS).map(([cat, rules]) => [
    cat, rules.map(([phrase, weight]) => [buildMatcher(phrase), weight]),
  ])
);
const PAIN_MATCHERS = PAIN_WORDS.map(buildMatcher);
const JOY_MATCHERS = JOY_WORDS.map(buildMatcher);

export function categorize(text) {
  const t = cleanText(text);
  let best = null;
  let bestScore = 0;
  for (const category of CATEGORIES) {
    const rules = CATEGORY_MATCHERS[category] || [];
    let score = 0;
    for (const [matcher, weight] of rules) {
      if (matcher.test(t)) score += weight;
    }
    if (score > bestScore) {
      bestScore = score;
      best = category;
    }
  }
  return best || 'Uncategorized';
}

// Complaint wording beyond PAIN_WORDS. Used together with the star rating for
// store reviews, and on its own for forum posts.
const PROBLEM_MATCHERS = [
  /\b(?:doesn't|does not|don't|do not|didn't|isn't|is not|not|never|no longer|stopped|stops|barely|hardly|rarely|won't|will not|can't|cannot) (?:even |really |actually |always |just )?(?:work|connect|load|open|respond|recogni[sz]e|detect|sync|update|function|support|let me|stay|show|turn)/,
  /\b(?:keeps?|kept|constantly|always|randomly|suddenly) (?:\w+ )?(?:disconnect|dropping|drops|crash|freez|losing|loses|loading|logging|asking|fail|going offline|offline|show)/,
  /\b(?:is|are|went|goes|going|go|gone|shows?(?: as)?|become|been|still|constantly|dropping) offline\b/,
  /\b(?:slow|laggy|sluggish|clunky|flaky|flakey|inconsistent|unreliable|unresponsive|unpredictable|confusing|intrusive|crap|trash|junk|mess|nightmare|hassle|joke|waste of|stupid|disgusting|infuriating|irritat\w*|ruined|regret|rip ?off|paywall|greedy|enshitt\w*)\b/,
  /\b(?:error|having trouble|having issues|no response|lost connection|out of nowhere|please fix|needs? (?:to be )?fix)/,
];
const KO_PROBLEM =
  /안\s?(?:됨|돼|되|된|됩|되네|떠|뜨|켜|나와|맞|열|보이|잡)|못\s?(?:하|쓰|씀|찾|잡|켜)|않(?:음|아|네|습|는)|오류|에러|먹통|버그|불편|느려|느리|느림|멈춤|멈춰|멈추|튕|끊|무한\s?로딩|로딩\s?(?:중|만)|버퍼링|딜레이|버벅|쓰레기|쓰렉|최악|별로|짜증|답답|실망|엉망|노답|구려|구림|그만|사라|강제|심하|심함|이상(?:하|해|한)|고쳐|개선|제발|힘들|어렵|스팸|강요/;
const KO_JOY = /좋(?:아|은|네|습|다|음|고)|편리|편해|편하|최고|굿|만족|감사|유용|잘\s?(?:됨|돼|되|쓰|사용)|추천|훌륭/;

// Forum posts that announce, explain or confirm rather than complain.
const FORUM_NOT_A_COMPLAINT =
  /\b(?:i(?:'ve| have)? (?:just )?(?:released|published|developed|built|wrote|created)|i'm releasing|this release (?:fixes|includes)|we (?:will )?(?:begin|began|are) rolling|works? (?:perfectly|flawlessly|great|fine now|well now)|working (?:perfectly|flawlessly|great|fine now|again)|back to normal|has been resolved|have been resolved|all (?:good|is good) now|could you (?:please )?(?:share|provide|send|post)|thank you for confirming|can you (?:please )?(?:share|post|send)|you (?:should|could|can|need to) (?:be able to )?(?:try|check|look|use|pair|install|do|add))/;

function countMatches(matchers, t) {
  let n = 0;
  for (const m of matchers) if (m.test(t)) n++;
  return n;
}

// Counts of complaint and praise cues in a text.
function cues(text) {
  const t = cleanText(text);
  return {
    t,
    pain: countMatches(PAIN_MATCHERS, t) + countMatches(PROBLEM_MATCHERS, t) + (KO_PROBLEM.test(t) ? 1 : 0),
    joy: countMatches(JOY_MATCHERS, t) + (KO_JOY.test(t) ? 1 : 0),
  };
}

// Too short or too garbled to carry a complaint on its own ("ㅇㅇ", "ok").
function isMeaningless(t) {
  const words = t.match(/[a-z\u00c0-\u024f]{2,}|[가-힣]+/g) || [];
  return words.join('').length < 3 && !KO_PROBLEM.test(t);
}

const NO_EXPERIENCE = /\b(?:never used|don't know this app|haven't used|not used it yet)\b/;

// `rating` is the 1-5 star score for store reviews and null for forum posts.
export function sentiment(text, rating = null) {
  const { t, pain, joy } = cues(text);

  if (rating != null) {
    if (isMeaningless(t) || NO_EXPERIENCE.test(t)) return 'neutral';
    // The author already said they are unhappy; only clear praise overrides it
    // (some people mix up the scale).
    if (rating <= 2) return joy > 0 && pain === 0 && t.length < 60 ? 'neutral' : 'negative';
    if (rating === 3) {
      if (pain > 0) return 'negative';
      return joy > 0 ? 'positive' : 'neutral';
    }
    if (pain > joy) return 'negative';
    return 'positive';
  }

  if (FORUM_NOT_A_COMPLAINT.test(t)) return joy > 0 ? 'positive' : 'neutral';
  if (pain > joy) return 'negative';
  if (joy > pain) return 'positive';
  return 'neutral';
}

export function isPainSignal(text, rating = null) {
  return sentiment(text, rating) === 'negative';
}
