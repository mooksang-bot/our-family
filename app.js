'use strict';

const members = [
  { id: 'dad', name: '아빠', animal: 'bear' }, { id: 'mom', name: '엄마', animal: 'rabbit' },
  { id: 'esther', name: '에스더', animal: 'squirrel' }, { id: 'elisha', name: '엘리사', animal: 'fawn' }
];
const animals = {
  bear: '곰', rabbit: '토끼', squirrel: '다람쥐', fawn: '아기 사슴',
  dog: '강아지', cat: '고양이', penguin: '펭귄', panda: '아기 판다'
};
const medals = ['🥇', '🥈', '🥉'];
const defaultPrizes = ['용돈 5만 원', '올리브영 상품권 3만 원', '치킨', '커피 상품권 1만 원'];
const prizeIcons = ['💰', '🎁', '🍗', '☕'];
const stickerKinds = ['💖', '👏', '🙌', '🌟', '잘했어!'];
const recordLabels = { topics: '기도제목', entries: '필사', thanks: '감사 한 줄', answers: '응답 일기', cheers: '응원 스티커' };
const missionDefaults = { goal: 100, prize: '가족 외식 🍽️' };
const periods = [
  { id: 'morning', name: '아침', hour: 6, time: '오전 6시', icon: 'sunrise', ref: '예레미야애가 3:23',
    meditation: '주님의 자비는 아침마다 새롭습니다.',
    prayer: '하나님, 새 아침을 주셔서 감사해요. 오늘 우리 가족이 서로에게 따뜻한 말과 작은 도움을 건네게 해 주세요. 아멘.' },
  { id: 'noon', name: '점심', hour: 12, time: '낮 12시', icon: 'sun', ref: '시편 121:2',
    meditation: '나의 도움은 하늘과 땅을 지으신 주님에게서 옵니다.',
    prayer: '하나님, 하루의 한가운데 잠시 멈추어 주님을 바라봅니다. 우리 가족이 어디에 있든 힘과 기쁨을 주세요. 아멘.' },
  { id: 'evening', name: '저녁', hour: 18, time: '오후 6시', icon: 'moon', ref: '시편 4:8',
    meditation: '주님이 나를 안전하게 지켜 주시니 평안히 누워 잠듭니다.',
    prayer: '하나님, 오늘의 감사와 걱정을 주님께 맡깁니다. 우리 가족이 평안히 쉬고 내일도 서로 사랑하게 해 주세요. 아멘.' }
];
const pointsPerActivity = 1;
const dailyGoal = periods.length * 2 * pointsPerActivity;
const verses = [
  ['시편 119:105', '주의 말씀은 내 발에 등이요 내 길에 빛이니이다.'],
  ['요한복음 15:12', '내 계명은 곧 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라 하는 이것이니라.'],
  ['빌립보서 4:4', '주 안에서 항상 기뻐하라 내가 다시 말하노니 기뻐하라.'],
  ['시편 23:1', '여호와는 나의 목자시니 내게 부족함이 없으리로다.'],
  ['데살로니가전서 5:17', '쉬지 말고 기도하라.'],
  ['마태복음 5:9', '화평하게 하는 자는 복이 있나니 그들이 하나님의 아들이라 일컬음을 받을 것임이요.'],
  ['시편 118:24', '이 날은 여호와께서 정하신 것이라 이 날에 우리가 즐거워하고 기뻐하리로다.']
];
const icons = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-6a3 3 0 0 1 6 0v6"/>',
  prayer: '<path d="M12 21c-1.8-1.4-8-5.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 11c0 4.5-6.2 8.6-8 10Z"/><path d="M12 2v2m7 1 1-1M5 5 4 4"/>',
  book: '<path d="M12 6c-3-2-6-2.5-10-1v14c4-1.5 7-1 10 1 3-2 6-2.5 10-1V5c-4-1.5-7-1-10 1v14"/>',
  gratitude: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12m0-12H8a2.5 2.5 0 1 1 2.3-3.5L12 8Zm0 0h4a2.5 2.5 0 1 0-2.3-3.5L12 8Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  records: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 5h2m4 0h2m-8 3h2"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  sunrise: '<path d="M3 18h18M5 21h14m-3-6a4 4 0 0 0-8 0m4-11v3M4 9l2 2m14-2-2 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
  moon: '<path d="M19 15A8 8 0 0 1 9 5a8.5 8.5 0 1 0 10 10Z"/><path d="M17 3v4m-2-2h4m2 4v2"/>',
  camera: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3"/><path d="m8 6 1-2h6l1 2"/>',
  sound: '<path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  mute: '<path d="M4 9h4l5-4v14l-5-4H4zm13 1 4 4m0-4-4 4"/>',
  person: '<circle cx="12" cy="8" r="3"/><path d="M5 20a7 7 0 0 1 14 0"/>'
};
const byId = id => document.getElementById(id);
const svg = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));
const storeKey = 'our-family:';
function readLocal(key, fallback) {
  try { return JSON.parse(localStorage.getItem(storeKey + key)) ?? fallback; } catch { return fallback; }
}
function writeLocal(key, value) {
  try { localStorage.setItem(storeKey + key, JSON.stringify(value)); } catch { /* 메모리 상태를 사용한다. */ }
}
const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23'
});
const dateLabel = new Intl.DateTimeFormat('ko-KR', { timeZone: 'UTC', month: 'long', day: 'numeric', weekday: 'long' });
const shortDate = new Intl.DateTimeFormat('ko-KR', { timeZone: 'UTC', month: 'numeric', day: 'numeric' });
const utcDate = date => new Date(date + 'T12:00:00Z');
const dateId = date => date.toISOString().slice(0, 10);
function shiftDate(date, offset) {
  const shifted = utcDate(date);
  shifted.setUTCDate(shifted.getUTCDate() + offset);
  return dateId(shifted);
}
function seoulNow(at = Date.now()) {
  const [date, hour] = clock.format(at).split(' ');
  return { date, hour: Number(hour) };
}
function periodAt(hour) {
  return periods.findLast(period => period.hour <= hour);
}
function weekDates(date, offset = 0, firstDay = 0) {
  const start = offset * 7 - (utcDate(date).getUTCDay() + 7 - firstDay) % 7;
  return Array.from({ length: 7 }, (_, index) => shiftDate(date, start + index));
}
function monthDates(date, offset = 0) {
  const start = utcDate(date.slice(0, 7) + '-01');
  start.setUTCMonth(start.getUTCMonth() + offset);
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 1, 0);
  return Array.from({ length: end.getUTCDate() }, (_, index) => shiftDate(dateId(start), index));
}
const dateText = date => dateLabel.format(utcDate(date));
const pages = ['family', 'prayer', 'writing', 'records', 'more'];
let page = 'family';
let now = seoulNow();
let activePeriod = null;
let weekOffset = 0;
const db = createSharedDb('family');
let me = '';
writeLocal('sessionMember', null);
db.clearMasterKey();
let memberSession = 0;
let entranceMember = '';
let entranceBusy = false;
let entranceMessage = '';
let finishEntranceGreeting;
const garden = byId('entrance-members');
const gardenMotionPreference = matchMedia('(prefers-reduced-motion: reduce)');
// 각 위치는 정원의 왼쪽과 아래에서 잰 백분율이다. 첫 위치는 각자 활동하는 자리다.
const gardenRoutes = {
  dad: [[22, 13]],
  mom: [[37, 31]],
  esther: [[61, 31]],
  elisha: [[81, 12]],
  dog: [[60, 9], [78, 6], [53, 5], [32, 6], [26, 16], [41, 26], [49, 14]],
  cat: [[87, 46], [73, 47], [62, 52], [38, 45], [46, 37], [62, 38]]
};
// 자전거가 앞쪽 잔디를 도는 동안 강아지는 그 뒤에서 산책한다.
const gardenCyclingDogRoute = [[49, 37], [57, 39], [52, 37], [39, 37], [27, 37], [35, 39]];
const gardenActors = Object.fromEntries(Object.entries(gardenRoutes).map(([id, stops]) => [
  id, {
    node: garden.querySelector('[data-entrance-member="' + id + '"]') ?? byId('garden-' + id),
    stops, position: 0, visits: 0, timer: 0, speed: { dog: 40, cat: 28 }[id] ?? 62
  }
]));
const gardenRides = {
  esther: {
    // 아빠와 엄마가 앉는 탁자에서 떨어진 오른쪽 잔디를 돈다.
    route: [[76, 43], [81, 37], [82, 43], [81, 53], [79, 61], [75, 57], [73, 51], [73, 45]],
    speed: 31,
    label: '고양이를 타고 산책하는 에스더'
  },
  elisha: { center: [50, 4], radius: [30, 2.5], angle: .35, speed: 70, label: '자전거를 타는 엘리사' }
};
for (const [id, ride] of Object.entries(gardenRides)) {
  gardenActors[id].ride = ride;
}
const gardenStories = [
  {
    parents: 'album', sisters: 'badminton',
    parentLines: [['dad', '이 사진 속 구름, 강아지 닮았네.'], ['mom', '꼬리까지 있네! 다음 장도 볼까?'], ['dad', '이번엔 무슨 모양이 나올까?']],
    sisterLines: [['esther', '엘리사, 준비됐어? 받아!'], ['elisha', '받았다! 이번엔 언니 쪽으로!'], ['esther', '좋아, 우리 세 번 더 이어 보자.'], ['elisha', '강아지도 우리랑 같이 뛰네!'], ['esther', '이번엔 왼쪽으로 보낼게.'], ['elisha', '나 여기 있어. 하나, 둘!']]
  },
  {
    parents: 'coffee', sisters: 'bubbles',
    parentLines: [['mom', '햇볕이 따뜻해서 좋다.'], ['dad', '커피 다 마실 때까지 여기 있자.'], ['mom', '아까 내 커피에 하트가 떠 있었어.'], ['dad', '다음 잔에는 나뭇잎을 그려 볼게.'], ['mom', '그럼 책 한 장만 더 읽어야지.'], ['dad', '다 읽으면 어디까지 읽었는지 알려 줘.']],
    sisterLines: [['esther', '살살 불면 큰 방울이 생겨.'], ['elisha', '언니, 저건 무지개빛이야!'], ['esther', '이번엔 네가 불어 봐.']]
  },
  {
    parents: 'album', sisters: 'bubbles',
    parentLines: [['mom', '여기에 오늘 정원 사진도 넣자.'], ['dad', '꽃밭이랑 아이들이 다 나오게?'], ['mom', '응, 강아지도 같이.']],
    sisterLines: [['elisha', '내 방울이 나뭇잎에 앉았어!'], ['esther', '가만, 아직 안 터졌어.'], ['elisha', '이번 건 바람 따라 날려 보내자.']]
  },
  {
    parents: 'coffee', sisters: 'badminton',
    parentLines: [['dad', '오늘 커피 향이 유난히 좋네.'], ['mom', '정원에서 마셔서 그런가 봐.'], ['dad', '아이들 셔틀콕 소리 들려?'], ['mom', '응, 이번엔 오래 이어 가네.'], ['dad', '책 다 읽으면 이야기해 줘.'], ['mom', '좋아. 이 문단부터 같이 읽자.']],
    sisterLines: [['elisha', '언니, 이번엔 높이 쳐 줘!'], ['esther', '잘 보고, 천천히 받아 봐.'], ['elisha', '됐다! 아직 한 번도 안 떨어졌어.'], ['esther', '팔을 조금 더 뻗어 봐.'], ['elisha', '이렇게? 언니 바로 앞으로 갔어!'], ['esther', '좋아! 마지막 하나 더!']]
  }
];
const gardenRideTalk = [
  [['dad', '엘리사가 모퉁이를 천천히 도네.'], ['mom', '에스더도 고양이 걸음에 맞췄어.'], ['dad', '여기서 손 한번 흔들어 줄까?']],
  [['mom', '고양이 발소리가 안 들릴 만큼 조용해.'], ['dad', '엘리사는 벌써 잔디밭 한 바퀴 돌았네.'], ['mom', '돌아오면 같이 꽃밭을 보자.']],
  [['dad', '둘 다 바람이 좋아 보이네.'], ['mom', '천천히 돌아와도 괜찮아.'], ['dad', '우린 여기서 보고 있을게.']]
];
const gardenRestTalk = [
  {
    parents: [['dad', '강아지도 한숨 돌리나 봐.'], ['mom', '응, 고양이도 에스더 옆이 편한가 봐.']],
    sisters: [['esther', '여기 있어. 천천히 와도 돼.'], ['elisha', '우리도 잠깐 쉬었다 놀자.']]
  },
  {
    parents: [['mom', '둘 다 아이들 옆에 꼭 붙어 있네.'], ['dad', '햇볕이 따뜻하니 잠깐 쉬어 가자.']],
    sisters: [['esther', '내 손 냄새가 궁금했어?'], ['elisha', '강아지도 내 옆에서 쉬고 있어.']]
  }
];
const gardenFlowerTalk = [
  ['노란 꽃이 먼저 피었네.', '그 옆에 작은 새싹도 있어요.'],
  ['이 꽃은 무슨 색으로 보이니?', '해가 비치니까 분홍빛이에요.'],
  ['향기가 바람을 타고 온다.', '여기서 잠깐 더 맡아 봐요.']
];
let gardenMoving = false;
let gardenSceneTimer = 0;
let gardenStory = readLocal('gardenStory', 0);
if (!Number.isInteger(gardenStory) || !gardenStories[gardenStory]) gardenStory = 0;
let gardenRideConversation = Math.floor(Math.random() * gardenRideTalk.length);
let gardenFlowerConversation = 0;
const gardenTalkTimers = [];
const gardenTalkBubbles = [byId('garden-parent-line'), byId('garden-sister-line')];
let entranceAttempts = readLocal('entranceAttempts', { count: 0, until: 0 });
let muted = readLocal('mute', false);
let audio;
let raceMusic;
let animalMusic;
let animalMelody;
let noticeTimer;
let cheerTimer;
let photoOwner;
let animalOwner;
let raceNeedsIntro = false;
let lastRaceMarkup;
let previousRanks;
let topicId;
let recordToDelete;
let recordToEdit;
let savingEntry = false;
let entryDraft = false;
let topicDraft = null;
let stickerTarget;
let answerTopic;
let editingEvent;
let quizRound;
let stickerSoundPending = false;
let missionHistoryLoading = false;
const types = ['members', 'topics', 'checks', 'entries', 'prizes', 'cheers', 'answers', 'thanks', 'events', 'mission', 'quiz', 'bonus'];
const scoreTypes = ['checks', 'entries', 'thanks', 'quiz', 'bonus'];
const confirmed = Object.fromEntries(types.map(type => [type, new Map()]));
const pending = new Map();
const failedReads = new Set();
const loaded = new Set();
let loadedChecks = false;
const celebrated = new Set();
const prayerProgress = new Map();

function records(type) {
  const result = new Map(confirmed[type]);
  for (const change of pending.values()) {
    if (change.type !== type) continue;
    applyChange(result, change);
  }
  return result;
}
function applyChange(map, { id, data, patch }) {
  if (data === null) map.delete(id);
  else map.set(id, patch ? { ...map.get(id), ...data } : data);
}
function busy(type, id) {
  return [...pending.values()].some(change => change.type === type && change.id === id);
}
async function saveChange(type, id, data, { patch = false, token = type + '/' + id } = {}) {
  if (!me || pending.has(token)) return false;
  if ((['prizes', 'events', 'bonus'].includes(type) || (type === 'mission' && id === 'config')) && !isDadAdmin()) return false;
  if (type === 'members' && !canEditMember(id)) return false;
  if (Object.hasOwn(recordLabels, type)) {
    const current = records(type).get(id);
    if (current ? !canChangeRecord(type, current, data === null) : !data || recordOwner(type, data) !== me) return false;
  }
  if (type === 'quiz' && data?.member !== me) return false;
  const change = { type, id, data, patch };
  const ref = db.doc(type + '/' + id);
  pending.set(token, change);
  render();
  let saved = false;
  try {
    if (data === null) await ref.delete();
    else if (patch) await ref.update(data);
    else await ref.set(data);
    applyChange(confirmed[type], change);
    saved = true;
    return true;
  } catch {
    announce('공유 저장에 실패했어요. 다시 시도해 주세요.');
    return false;
  } finally {
    pending.delete(token);
    render();
    if (saved && (type === 'checks' || type === 'entries' || type === 'thanks' || (type === 'mission' && id === 'config'))) syncMission();
    if (saved && type === 'events') celebrateEvents();
    void refreshPublishedApp();
  }
}

function memberName(id) {
  return members.find(member => member.id === id)?.name ?? '가족 공동';
}
function avatar(id, classes = '') {
  const saved = records('members').get(id)?.photo;
  const photo = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(saved ?? '') ? saved : `assets/${id}.webp`;
  return `<img class="avatar ${classes}" src="${photo}" alt="" width="80" height="80">`;
}
function checked(doc, period, id) {
  return doc?.[period + '_' + id] === true || (Array.isArray(doc?.[period]) && doc[period].includes(id));
}
function currentEntries(dates) {
  const dateSet = dates ? new Set(dates) : null;
  return [...records('entries')].filter(([, entry]) => members.some(member => member.id === entry.member)
    && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && (!dateSet || dateSet.has(entry.date)))
    .map(([entryId, entry]) => ({ ...entry, entryId }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.at - a.at);
}
function counts(entries) {
  return Object.fromEntries(members.map(member => [member.id, entries.filter(entry => entry.member === member.id).length]));
}
function entryPeriod(entry) {
  const savedPeriod = periods.find(period => period.id === entry.period);
  if (savedPeriod) return savedPeriod;
  const at = typeof entry.at === 'string' && /T.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(entry.at) ? Date.parse(entry.at) : entry.at;
  if (typeof at !== 'number' || !Number.isFinite(new Date(at).getTime())) return undefined;
  return periodAt(seoulNow(at).hour);
}
function matchesWritingSlot(entry, { member, date, period }) {
  return entry.member === member && entry.date === date && entryPeriod(entry)?.id === period;
}
function hasGratitude(record) {
  return typeof record?.text === 'string' && Boolean(record.text.trim());
}
function activityTotals(dates, checks, entries, thanks = records('thanks')) {
  const included = new Set(dates);
  const scopedEntries = entries.filter(entry => included.has(entry.date));
  const totals = counts(scopedEntries);
  const writingSlots = new Map(members.map(({ id }) => [id, new Set()]));
  for (const entry of scopedEntries) {
    const period = entryPeriod(entry);
    if (period) writingSlots.get(entry.member)?.add(entry.date + '/' + period.id);
  }
  return members.map(member => {
    const prayers = dates.reduce((sum, date) => sum + periods.filter(
      period => checked(checks.get(date), period.id, member.id)
    ).length, 0);
    const gratitude = [...included].filter(date => hasGratitude(thanks.get(date + '_' + member.id))).length;
    return { ...member, prayers, gratitude, writings: totals[member.id], creditedWritings: writingSlots.get(member.id).size };
  });
}
function bonusScores(dates) {
  const quiz = records('quiz');
  const months = [...new Set(dates.map(date => date.slice(0, 7)))];
  const adjustments = records('bonus');
  return Object.fromEntries(members.map(({ id }) => [id, dates.reduce((sum, date) => {
    const key = date + '_' + id;
    return sum + Number(quiz.get(key)?.correct === true);
  }, 0) + months.reduce((sum, month) => {
    const points = adjustments.get(month + '_' + id)?.points;
    return sum + (Number.isSafeInteger(points) ? points : 0);
  }, 0)]));
}
function activityRanks(dates, checks, entries, includeBonus = false, thanks = records('thanks')) {
  const bonuses = includeBonus ? bonusScores(dates) : {};
  const ranking = activityTotals(dates, checks, entries, thanks).map(member => {
    const bonus = bonuses[member.id] ?? 0;
    return { ...member, bonus, score: (member.prayers + member.creditedWritings) * pointsPerActivity + member.gratitude + bonus };
  }).sort((a, b) => b.score - a.score);
  return ranking.map(member => ({
    ...member, rank: ranking.findIndex(other => other.score === member.score) + 1
  }));
}
function activityCounts({ prayers, writings, gratitude }, showIcons = false) {
  return `<span>${showIcons ? '<span aria-hidden="true">🙏 </span>' : ''}기도 ${prayers}회</span>
    <span class="writing-count">${showIcons ? '<span aria-hidden="true">📖 </span>' : ''}필사 ${writings}회</span>
    <span class="gratitude-count">감사 ${gratitude}점</span>`;
}
function animalFor(member) {
  const saved = records('members').get(member.id)?.animal;
  return Object.hasOwn(animals, saved) ? saved : member.animal;
}
function animalImage(animal) {
  return `<img class="animal-image" src="assets/animals/${animal}.webp" alt="" width="72" height="72">`;
}
function rankBadge(rank) {
  return medals[rank - 1] ? `<span aria-hidden="true">${medals[rank - 1]}</span><span class="sr-only">${rank}등</span>` : rank + '등';
}
function prizeConfig() {
  const saved = records('prizes').get('config')?.prizes;
  return defaultPrizes.map((fallback, index) => {
    const prize = Array.isArray(saved) ? saved[index] : undefined;
    return typeof prize === 'string' && prize.trim() ? prize.trim() : fallback;
  });
}
function prizeLabel(prizes, rank) {
  const index = rank - 1;
  return `<span aria-hidden="true">${prizeIcons[index]}</span> ${escapeHTML(prizes[index])}`;
}
const isDadAdmin = () => me === 'dad' && db.isMaster();
const canEditMember = id => members.some(member => member.id === id) && (me === id || isDadAdmin());
function recordOwner(type, item) {
  if (type === 'topics' || type === 'answers') return item.createdBy ?? item.owner;
  return type === 'cheers' ? item.from : item.member;
}
function canChangeRecord(type, item, remove = false) {
  return Object.hasOwn(recordLabels, type) && Boolean(item) &&
    (isDadAdmin() || (!(remove && type === 'thanks') && Boolean(me) && recordOwner(type, item) === me));
}
function recordActions(type, id, item) {
  if (!canChangeRecord(type, item)) return '';
  const disabled = busy(type, id) ? 'disabled' : '';
  return `<div class="record-actions">
    <button class="small-button" type="button" data-record-type="${type}" data-edit-record="${escapeHTML(id)}" ${disabled}>수정</button>
    ${canChangeRecord(type, item, true) ? `<button class="small-button" type="button" data-record-type="${type}" data-delete-record="${escapeHTML(id)}" ${disabled}>삭제</button>` : ''}
  </div>`;
}
const scoresLoaded = () => loaded.has('checks') && loaded.has('entries') && loaded.has('thanks');
function celebrateRankChange() {
  if (!me || !scoreTypes.every(type => loaded.has(type)) || [...pending.values()].some(change => scoreTypes.includes(change.type))) return false;
  const entries = [...confirmed.entries.values()];
  const today = activityRanks([now.date], confirmed.checks, entries, false, confirmed.thanks).find(member => member.id === me);
  const month = activityRanks(monthDates(now.date), confirmed.checks, entries, true, confirmed.thanks).find(member => member.id === me);
  const before = previousRanks;
  previousRanks = { id: me, date: now.date, today: today.score > 0 && today.rank === 1, month: month.score > 0 && month.rank === 1 };
  if (before?.id !== me || before.date !== now.date) return false;
  const firstThisMonth = previousRanks.month && !before.month;
  const firstToday = previousRanks.today && !before.today;
  if (!firstThisMonth && !firstToday) return false;
  celebrate(memberName(me) + (firstThisMonth ? ', 이번 달 달리기 1등이에요! 👑' : ', 오늘 활동 1등이에요! 🏆'), true);
  return true;
}
function streak(id, entries) {
  const dates = new Set(entries.filter(entry => entry.member === id).map(entry => entry.date));
  let date = dates.has(now.date) ? now.date : shiftDate(now.date, -1);
  let days = 0;
  while (dates.has(date)) {
    days += 1;
    date = shiftDate(date, -1);
  }
  return days;
}
function announce(message) {
  if (!me) return;
  const toast = byId('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { toast.hidden = true; }, 3600);
}
function soundContext() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (muted || !Audio) return;
  audio ??= new Audio();
  if (audio.state === 'suspended' || audio.state === 'interrupted') void audio.resume().catch(() => {});
  return audio;
}
function playSound(kind) {
  try {
    if (!soundContext()) return;
    const start = audio.currentTime;
    const tones = kind === 'drop' ? [[740, 0], [990, 0.065]]
      : kind === 'grand' ? [[523, 0], [659, .12], [784, .24], [1047, .37], [1319, .52], [1568, .64]]
        : [[659, 0], [784, .12], [1047, .24]];
    for (const [pitch, delay] of tones) {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const time = start + delay;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(pitch, time);
      if (kind === 'drop') oscillator.frequency.exponentialRampToValueAtTime(pitch * 1.28, time + .14);
      gain.gain.setValueAtTime(.001, time);
      gain.gain.exponentialRampToValueAtTime(.16, time + .024);
      gain.gain.exponentialRampToValueAtTime(.001, time + .25);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(time);
      oscillator.stop(time + .26);
    }
  } catch { /* 소리를 재생할 수 없어도 기록은 계속한다. */ }
}
function makeAnimalMelody(context) {
  const beat = .28;
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.round(16 * beat * rate), rate);
  const samples = buffer.getChannelData(0);
  const tune = [
    [76, 0], [79, 1], [81, 1.5], [79, 2.5], [74, 3.5],
    [76, 4], [72, 5], [69, 6], [72, 7], [74, 7.5],
    [77, 8], [81, 9], [84, 9.5], [83, 10.5], [79, 11.5],
    [76, 12], [74, 13], [72, 14]
  ];
  const bass = [[48, 0], [45, 4], [53, 8], [48, 12]];
  for (const [part, volume] of [[tune, .12], [bass, .05]]) {
    for (const [pitch, offset] of part) {
      const start = Math.round(offset * beat * rate);
      const length = Math.min(Math.round(.51 * rate), samples.length - start);
      const frequency = 440 * 2 ** ((pitch - 69) / 12);
      for (let index = 0; index < length; index += 1) {
        const time = index / rate;
        const phase = 2 * Math.PI * frequency * time;
        const edge = Math.min(time / .007, (length - 1 - index) / (.07 * rate), 1);
        samples[start + index] += volume * edge * (Math.sin(phase) * Math.exp(-8 * time) +
          .23 * Math.sin(phase * 3.01) * Math.exp(-22 * time));
      }
    }
  }
  return buffer;
}
function stopAnimalMusic() {
  if (!animalMusic) return;
  animalMusic.stop();
  animalMusic.disconnect();
  animalMusic = null;
}
function playAnimalMusic() {
  stopAnimalMusic();
  try {
    const context = soundContext();
    if (!context) return;
    animalMelody ??= makeAnimalMelody(context);
    const source = context.createBufferSource();
    source.buffer = animalMelody;
    source.loop = true;
    source.connect(context.destination);
    source.start();
    animalMusic = source;
  } catch { /* 소리를 재생할 수 없어도 캐릭터를 고를 수 있어요. */ }
}
function stopRaceMusic() {
  if (!raceMusic) return;
  const { bus, notes } = raceMusic;
  raceMusic = null;
  bus.disconnect();
  for (const note of notes) note.stop(audio.currentTime);
}
function playRaceMusic() {
  stopRaceMusic();
  try {
    const context = soundContext();
    if (!context) return;
    const beat = .34;
    const start = context.currentTime + .015;
    const bus = context.createGain();
    bus.gain.value = .09;
    bus.connect(context.destination);
    const notes = [];
    raceMusic = { bus, notes };
    // 네 박자씩 여덟 마디. 음표는 MIDI 번호, 시작 박자, 길이 순서예요.
    const melody = [
      [[72,0,.85], [76,1,.85], [79,2,.85], [81,3,.8]],
      [[79,0,1.45], [76,1.5,.45], [74,2,.8], [76,3,.8]],
      [[74,0,.85], [77,1,.85], [81,2,.85], [84,3,.8]],
      [[83,0,1.4], [81,1.5,.45], [79,2,1.8]],
      [[84,0,.85], [83,1,.85], [81,2,.85], [79,3,.8]],
      [[81,0,1.45], [77,1.5,.45], [76,2,.85], [74,3,.8]],
      [[74,0,.85], [76,1,.85], [79,2,.85], [83,3,.8]],
      [[84,0,3.8]]
    ];
    const bass = [48, 48, 53, 55, 57, 53, 55, 48];
    const tone = (pitch, offset, duration, type, volume) => {
      const note = context.createOscillator();
      const envelope = context.createGain();
      const time = start + offset * beat;
      const end = time + duration * beat;
      note.type = type;
      note.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
      envelope.gain.setValueAtTime(.001, time);
      envelope.gain.exponentialRampToValueAtTime(volume, time + .018);
      envelope.gain.exponentialRampToValueAtTime(.001, end);
      note.connect(envelope).connect(bus);
      note.start(time);
      note.stop(end);
      notes.push(note);
      return note;
    };
    melody.forEach((bar, index) => {
      const offset = index * 4;
      tone(bass[index], offset, .62, 'sine', .43);
      tone(bass[index] + 7, offset + 2, .55, 'sine', .32);
      bar.forEach(([pitch, time, duration]) => tone(pitch, offset + time, duration, 'triangle', .74));
    });
    notes.at(-1).addEventListener('ended', () => {
      if (raceMusic?.bus !== bus) return;
      bus.disconnect();
      raceMusic = null;
    });
  } catch { stopRaceMusic(); }
}
function celebrate(message, grand = false) {
  if (!me) return;
  const banner = byId('cheer');
  const effects = byId('effects');
  banner.textContent = message;
  banner.classList.toggle('grand', grand);
  banner.hidden = false;
  document.querySelectorAll('.mascot').forEach(mascot => {
    mascot.classList.remove('jump');
    requestAnimationFrame(() => mascot.classList.add('jump'));
  });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const symbols = ['✦', '♥', '★', '●'];
    const colors = ['#ffc45b', '#ff779c', '#7bceaa', '#a895ef', '#6ecbda'];
    effects.replaceChildren(...Array.from({ length: grand ? 62 : 26 }, (_, index) => {
      const particle = document.createElement('span');
      const angle = Math.random() * Math.PI * 2;
      const distance = 55 + Math.random() * (grand ? 245 : 150);
      particle.textContent = symbols[index % symbols.length];
      particle.style.setProperty('--x', Math.cos(angle) * distance + 'px');
      particle.style.setProperty('--y', Math.sin(angle) * distance + 'px');
      particle.style.setProperty('--spin', Math.random() * 480 - 240 + 'deg');
      particle.style.setProperty('--particle', colors[index % colors.length]);
      particle.style.animationDelay = Math.random() * .23 + 's';
      return particle;
    }));
  }
  clearTimeout(cheerTimer);
  cheerTimer = setTimeout(() => {
    effects.replaceChildren();
    banner.hidden = true;
    document.querySelectorAll('.mascot.jump').forEach(mascot => mascot.classList.remove('jump'));
  }, grand ? 3900 : 2600);
  playSound(grand ? 'grand' : 'done');
}
function celebrateFamily(before, after, rankCelebrated = false) {
  if (!me) return false;
  for (const period of periods) {
    const key = now.date + period.id;
    const allDone = doc => members.every(member => checked(doc, period.id, member.id));
    if (allDone(after) && !allDone(before) && !celebrated.has(key)) {
      celebrated.add(key);
      if (!rankCelebrated) celebrate('우리 가족 모두 ' + period.name + ' 기도를 마쳤어요! ✨', true);
      return true;
    }
  }
  return false;
}

function activityStreaks(checks, entries) {
  return new Map(members.map(({ id }) => {
    const dates = new Set(entries.filter(entry => entry.member === id && entry.date <= now.date).map(entry => entry.date));
    for (const [date, doc] of checks) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(date) && date <= now.date && periods.some(period => checked(doc, period.id, id))) dates.add(date);
    }
    let previous = '';
    let run = 0;
    let longest = 0;
    for (const date of [...dates].sort()) {
      run = previous && shiftDate(previous, 1) === date ? run + 1 : 1;
      longest = Math.max(longest, run);
      previous = date;
    }
    return [id, { current: previous >= shiftDate(now.date, -1) ? run : 0, longest }];
  }));
}
function animalCostume(longest) {
  return [
    [100, 'wings', '날개', '<path fill="#cceaff" stroke="#6989b6" d="M12 18C7 19 2 13 1 5c5 1 9 4 11 8C14 9 18 6 23 5c-1 8-6 14-11 13Z"/><path fill="none" stroke="#fff" d="m4 9 5 5m11-5-5 5"/>'],
    [30, 'cape', '망토', '<path fill="#ba456c" stroke="#7a2451" d="m6 3 10 2 7 16-10-2-12 2Z"/><path fill="none" stroke="#f9b4aa" d="m8 6-3 10m9-9 4 10"/>'],
    [7, 'ribbon', '리본', '<path fill="#f582ae" stroke="#aa3b6d" d="M11 10 4 5C0 5 1 15 4 15l7-3m2-2 7-5c4 0 3 10 0 10l-7-3"/><path fill="#e45992" d="m10 12-4 9 5-2 1-6 1 6 5 2-4-9"/><circle cx="12" cy="11" r="3" fill="#ffd479"/>']
  ].filter(([days]) => longest >= days).map(([, kind, label, artwork]) =>
    `<svg class="costume costume-${kind}" viewBox="0 0 24 24" role="img" aria-label="${label}">${artwork}</svg>`
  ).join('');
}
function stickerButton(to, target) {
  return me === to ? '' : `<button type="button" class="small-button sticker-button" data-cheer-to="${to}" data-cheer-target="${escapeHTML(target)}" aria-label="${memberName(to)}의 기록에 응원 스티커 보내기">응원 💖</button>`;
}
function prayerSticker(date, period, id) {
  return stickerButton(id, `checks/${date}/${period}/${id}`);
}
function validStickerTarget({ to, target }) {
  if (!members.some(member => member.id === to)) return false;
  if (target.startsWith('entries/')) return records('entries').get(target.slice(8))?.member === to;
  const [, date, period, owner] = target.split('/');
  return target.startsWith('checks/') && owner === to && periods.some(slot => slot.id === period) && checked(records('checks').get(date), period, to);
}
function receiveStickers() {
  if (!me || document.hidden) return;
  const key = 'stickerSeen:' + me;
  const seen = new Set(readLocal(key, []));
  const arrived = [...confirmed.cheers].filter(([id, sticker]) =>
    sticker.to === me && sticker.from !== me && stickerKinds.includes(sticker.kind) && !seen.has(id));
  if (!arrived.length) return;
  const layer = byId('sticker-effects');
  for (const [index, [id, sticker]] of arrived.entries()) {
    seen.add(id);
    const float = document.createElement('span');
    float.textContent = sticker.kind + ' ✨';
    float.style.setProperty('--sticker-x', `${22 + (index * 17) % 56}%`);
    float.style.animationDelay = Math.min(8, index) * .15 + 's';
    layer.append(float);
    setTimeout(() => float.remove(), 3200 + Math.min(8, index) * 150);
  }
  writeLocal(key, [...seen]);
  byId('sticker-status').textContent = arrived.map(([, sticker]) => `${memberName(sticker.from)}의 응원 ${sticker.kind}`).join(', ');
  if (muted) return;
  if (audio?.state === 'running' || navigator.userActivation?.hasBeenActive) playSound('grand');
  else stickerSoundPending = true;
}
function diaryAnswers() {
  const year = now.date.slice(0, 4);
  const answers = [...records('answers')].filter(([, answer]) =>
    typeof answer.at === 'number' && Number.isFinite(new Date(answer.at).getTime()) && seoulNow(answer.at).date.startsWith(year)
  ).sort(([, a], [, b]) => b.at - a.at);
  return answers.length ? `<ul class="family-list">${answers.map(([id, answer]) => `<li>
    <strong>${memberName(answer.owner)}</strong> <small>${shortDate.format(utcDate(seoulNow(answer.at).date))}</small>
    <p>${escapeHTML(answer.text)}</p>${recordActions('answers', id, answer)}
  </li>`).join('')}</ul>` : '<p class="empty">올해 기록한 기도 응답이 아직 없어요.</p>';
}
function thanksRow({ id, name }, text, mine = false, actions = '') {
  return `<li class="thanks-row">
    ${avatar(id)}
    <div><strong>${name}</strong>
      ${mine ? '<small class="thanks-confirmation">오늘 감사를 남겼어요 ✨</small>' : ''}
      ${text ? `<p>${escapeHTML(text)}</p>` : '<p class="thanks-missing">아직 안 썼어요</p>'}
      ${actions}
    </div>
  </li>`;
}
function renderThanksHistory(store) {
  const history = new Map();
  for (const [key, entry] of store) {
    const match = /^(\d{4}-\d{2}-\d{2})_(dad|mom|esther|elisha)$/.exec(key);
    if (!match || match[1] >= now.date || !Number.isFinite(utcDate(match[1]).getTime()) || !entry?.text) continue;
    const [, date, member] = match;
    if (!history.has(date)) history.set(date, new Map());
    history.get(date).set(member, entry);
  }
  byId('more-thanks-list').innerHTML = history.size ? [...history].sort(([a], [b]) => b.localeCompare(a)).map(([date, entries]) => `
    <div class="thanks-day">
      <h4><time datetime="${date}">${date.slice(0, 4)}년 ${dateText(date)}</time></h4>
      <ul class="family-list">${members.filter(({ id }) => entries.has(id)).map(member => {
        const entry = entries.get(member.id);
        return thanksRow(member, entry.text, false, recordActions('thanks', date + '_' + member.id, entry));
      }).join('')}</ul>
    </div>`).join('') : '<p class="empty">지난 감사 기록이 아직 없어요.</p>';
}
function renderThanks() {
  const store = records('thanks');
  const ownKey = now.date + '_' + me;
  const mine = me && confirmed.thanks.get(ownKey)?.text;
  const form = byId('thanks-form');
  const wasWriting = !form.hidden;
  form.hidden = Boolean(mine);
  byId('thanks-receipt').hidden = !mine;
  byId('thanks-receipt-text').textContent = mine || '';
  if (mine && wasWriting && byId('thanks-dialog').open) byId('thanks-done').focus();
  for (const button of document.querySelectorAll('[data-open-thanks]')) {
    button.hidden = Boolean(mine);
    button.disabled = Boolean(me && busy('thanks', ownKey));
  }
  if (page === 'family') {
    byId('home-thanks').innerHTML = `<ul class="family-list">${members.map(member =>
      thanksRow(member, store.get(now.date + '_' + member.id)?.text, member.id === me && Boolean(mine))
    ).join('')}</ul>`;
  } else if (page === 'more') {
    byId('more-thanks-today').hidden = !mine;
    byId('more-thanks-text').textContent = mine || '';
    byId('more-thanks-actions').innerHTML = recordActions('thanks', ownKey, store.get(ownKey));
    renderThanksHistory(store);
  }
}
const familyChatClock = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit'
});
let familyChat;
function atFamilyChatBottom(log) {
  return log.scrollHeight - log.scrollTop - log.clientHeight <= 24;
}
function renderFamilyChat(chat, status = '') {
  const log = byId('family-chat-scroll');
  const messages = chat?.messages ?? [];
  const signature = JSON.stringify(messages);
  if (!chat || chat.signature !== signature) {
    const nearBottom = atFamilyChatBottom(log);
    const top = log.getBoundingClientRect().top;
    const currentIds = new Set(messages.map(message => message.id));
    const anchor = nearBottom ? null : [...log.querySelectorAll('[data-message-id]')].find(row =>
      row.getBoundingClientRect().bottom > top && currentIds.has(row.dataset.messageId)
    );
    const offset = anchor ? anchor.getBoundingClientRect().top - top : 0;
    if (chat) chat.signature = signature;
    log.innerHTML = messages.length ? `<ul>${messages.map(message => `
      <li class="family-chat-message${message.member === me ? ' is-mine' : ''}" data-message-id="${escapeHTML(message.id)}">
        <span><strong>${escapeHTML(memberName(message.member))}</strong> · ${familyChatClock.format(message.at)}</span>
        <p>${escapeHTML(message.text)}</p>
      </li>`).join('')}</ul>` : '<p class="empty">아직 메시지가 없어요.</p>';
    if (nearBottom) log.scrollTop = log.scrollHeight;
    else if (anchor) {
      const row = log.querySelector(`[data-message-id="${CSS.escape(anchor.dataset.messageId)}"]`);
      if (row) log.scrollTop += row.getBoundingClientRect().top - top - offset;
    }
  }
  byId('family-chat-latest').hidden = atFamilyChatBottom(log);
  byId('family-chat-send').disabled = !chat?.token || chat.sending;
  byId('family-chat-status').textContent = status;
}
byId('family-chat-scroll').addEventListener('scroll', event => {
  byId('family-chat-latest').hidden = atFamilyChatBottom(event.currentTarget);
}, { passive: true });
byId('family-chat-latest').addEventListener('click', () => {
  const log = byId('family-chat-scroll');
  log.focus({ preventScroll: true });
  log.scrollTop = log.scrollHeight;
});
async function refreshFamilyChat(chat) {
  if (chat !== familyChat || !chat.token || chat.reading) return;
  clearTimeout(chat.timer);
  if (page === 'family' && !document.hidden) {
    chat.reading = true;
    const revision = chat.revision;
    try {
      const { messages } = await db.familyChat.list(chat.token);
      if (chat === familyChat && revision === chat.revision) {
        chat.messages = messages;
        renderFamilyChat(chat, chat.sending ? '보내는 중…' : chat.sendError);
      }
    } catch (error) {
      if (chat !== familyChat) return;
      if (error.code === 'chat_auth') chat.token = '';
      renderFamilyChat(chat, chat.token ? '연결을 다시 확인하고 있어요.' : '대화를 계속하려면 다시 입장해 주세요.');
    } finally {
      chat.reading = false;
    }
  }
  if (chat === familyChat && chat.token) chat.timer = setTimeout(() => refreshFamilyChat(chat), 3000);
}
async function startFamilyChat(member, password) {
  const chat = { messages: [], revision: 0 };
  familyChat = chat;
  renderFamilyChat(chat, '대화에 연결하고 있어요.');
  try {
    const { token } = await db.familyChat.authenticate(member, password);
    if (chat !== familyChat) {
      void db.familyChat.logout(token).catch(() => {});
      return;
    }
    chat.token = token;
    void refreshFamilyChat(chat);
  } catch {
    if (chat === familyChat) renderFamilyChat(chat, '대화에 연결하지 못했어요. 다시 입장해 주세요.');
  }
}
function stopFamilyChat() {
  const chat = familyChat;
  familyChat = undefined;
  clearTimeout(chat?.timer);
  if (chat?.token) void db.familyChat.logout(chat.token).catch(() => {});
  byId('family-chat-form').reset();
  renderFamilyChat();
}
byId('family-chat-form').addEventListener('submit', async event => {
  event.preventDefault();
  const chat = familyChat;
  const input = byId('family-chat-text');
  const text = input.value.trim();
  if (!chat?.token || chat.sending || !text || text.length > 300) return;
  if (chat.draft?.text !== text) chat.draft = { id: crypto.randomUUID(), text };
  chat.sending = true;
  chat.sendError = '';
  renderFamilyChat(chat, '보내는 중…');
  try {
    const { message } = await db.familyChat.send(chat.token, chat.draft.id, text);
    if (chat !== familyChat) return;
    chat.revision += 1;
    chat.messages = [...chat.messages.filter(item => item.id !== message.id), message].slice(-60);
    if (input.value.trim() === text) input.value = '';
    chat.draft = undefined;
    renderFamilyChat(chat);
    const log = byId('family-chat-scroll');
    log.scrollTop = log.scrollHeight;
  } catch (error) {
    if (error.code === 'chat_auth') chat.token = '';
    chat.sendError = chat.token ? '전송에 실패했어요. 다시 보내 주세요.' : '대화를 계속하려면 다시 입장해 주세요.';
  } finally {
    chat.sending = false;
    if (chat === familyChat) renderFamilyChat(chat, chat.sendError);
  }
});
function validEventDate(month, day) {
  if (!Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1) return false;
  return day <= new Date(Date.UTC(2024, month, 0)).getUTCDate();
}
function familyEvents() {
  return [...records('events')].filter(([, event]) => validEventDate(event.month, event.day) &&
    (event.kind === 'birthday' ? members.some(member => member.id === event.member)
      : event.kind === 'anniversary' && typeof event.title === 'string' && event.title.trim()));
}
function eventName(event) {
  return event.kind === 'birthday' ? memberName(event.member) + ' 생일' : event.title;
}
function eventIcon(event) {
  return event.kind === 'birthday' ? '🎂' : '🎁';
}
function imminentEvents() {
  const events = familyEvents();
  return Array.from({ length: 8 }, (_, days) => {
    const date = utcDate(shiftDate(now.date, days));
    return events.filter(([, event]) => event.month === date.getUTCMonth() + 1 && event.day === date.getUTCDate())
      .map(([id, event]) => ({ id, event, days }));
  }).flat();
}
function celebrateEvents() {
  if (!me || document.hidden) return;
  const events = imminentEvents().filter(({ days }) => days === 0);
  const key = 'eventsCelebrated:' + now.date;
  const seen = new Set(readLocal(key, []));
  const fresh = events.filter(({ id }) => !seen.has(id));
  if (!fresh.length) return;
  fresh.forEach(({ id }) => seen.add(id));
  writeLocal(key, [...seen]);
  celebrate(fresh.map(({ event }) => `${eventName(event)} ${eventIcon(event)}`).join(' · '), true);
}
function renderEventNotices() {
  const events = imminentEvents();
  byId('home-events').innerHTML = events.map(({ event, days }) => `<article class="panel event-banner">
    <span aria-hidden="true">${eventIcon(event)}</span><p><strong>${days ? 'D-' + days : '오늘'} ${escapeHTML(eventName(event))}</strong></p>
  </article>`).join('');
  byId('prayer-events').innerHTML = events.filter(({ days }) => days === 0).map(({ event }) => {
    const name = event.kind === 'birthday' ? memberName(event.member) : event.title;
    const last = name.charCodeAt(name.length - 1);
    const subject = name + (last >= 0xAC00 && last <= 0xD7A3 && (last - 0xAC00) % 28 ? '을' : '를');
    const prayer = event.kind === 'birthday'
      ? `하나님, ${subject} 우리 가족에게 보내 주셔서 감사해요. 새 한 해도 기쁨과 건강으로 지켜 주세요. 아멘.`
      : `하나님, ${subject} 맞아 우리 가족이 함께한 시간을 기억하며 감사드려요. 사랑과 평안이 이어지게 해 주세요. 아멘.`;
    return `<section class="panel event-prayer"><h2>${escapeHTML(subject)} 위한 기도 ${eventIcon(event)}</h2>
      <p>${escapeHTML(prayer)}</p></section>`;
  }).join('');
}

function renderEntrance() {
  const remaining = Math.max(0, Math.ceil((entranceAttempts.until - Date.now()) / 1000));
  if (!remaining && entranceAttempts.until) {
    entranceAttempts = { count: 0, until: 0 };
    writeLocal('entranceAttempts', entranceAttempts);
    entranceMessage = '';
  }
  byId('entrance-dialog-title').textContent = entranceMember ? memberName(entranceMember) + ' 입장' : '입장하기';
  byId('entrance-cancel').disabled = entranceBusy;
  byId('entrance-submit').disabled = entranceBusy || remaining > 0;
  byId('entrance-submit').textContent = entranceBusy ? '확인 중…' : '입장하기';
  byId('entrance-password').disabled = entranceBusy || remaining > 0;
  const message = remaining ? `비밀번호가 달라요. ${remaining}초 뒤 다시 시도해 주세요.` : entranceMessage;
  if (byId('entrance-status').textContent !== message) byId('entrance-status').textContent = message;
}
function openEntrance(member, message = '') {
  if (entranceBusy || me) return;
  entranceMember = member;
  entranceMessage = message;
  const input = byId('entrance-password');
  input.value = '';
  // 브라우저의 저장된 로그인 추천 대신 가려진 입력칸에서 직접 입력받아요.
  if (!CSS.supports('-webkit-text-security', 'disc')) input.type = 'password';
  renderEntrance();
  byId('entrance-dialog').showModal();
}
function updateGardenActivities() {
  const atStop = id => gardenActors[id].node.classList.contains('is-at-activity');
  const chatting = atStop('mom') && atStop('esther');
  if (chatting && !garden.classList.contains('garden-chatting')) {
    const [mom, esther] = gardenFlowerTalk[gardenFlowerConversation % gardenFlowerTalk.length];
    gardenFlowerConversation += 1;
    byId('garden-flower-mom').textContent = mom;
    byId('garden-flower-daughter').textContent = esther;
  }
  garden.classList.toggle('garden-watering', atStop('dad'));
  garden.classList.toggle('garden-chatting', chatting);
  garden.classList.toggle('garden-playing', Boolean(garden.dataset.ballFetch) || (atStop('elisha') && atStop('dog')));
}
function scheduleGardenStep(actor, delay) {
  actor.timer = setTimeout(() => {
    if (actor === gardenActors.dog) {
      const stops = gardenActors.elisha.riding ? gardenCyclingDogRoute : actor.stops;
      if (actor.position === 0) actor.direction = Math.random() < .5 ? 1 : -1;
      moveGardenActor(actor, (actor.position + actor.direction + stops.length) % stops.length, stops);
      return;
    }
    if (actor.position === 0) actor.visits = 2 + Math.floor(Math.random() * 2);
    const nearby = actor.stops.map((_, index) => index).filter(index => index && index !== actor.position);
    const next = actor.visits ? nearby[Math.floor(Math.random() * nearby.length)] : 0;
    if (actor.visits) actor.visits -= 1;
    moveGardenActor(actor, next);
  }, delay);
}
function moveGardenActor(actor, next, stops = actor.stops) {
  walkAcrossGarden(actor, stops[next], () => {
    actor.position = next;
    actor.node.classList.toggle('is-at-activity', next === 0 && stops === actor.stops);
    updateGardenActivities();
    scheduleGardenStep(actor, next === 0 ? 4100 + Math.random() * 2200 : 1000 + Math.random() * 1800);
  });
}
function walkAcrossGarden(actor, [x, y], onArrival) {
  clearTimeout(actor.timer);
  const { node } = actor;
  const position = getComputedStyle(node);
  const fromX = parseFloat(position.left);
  const toX = garden.clientWidth * x / 100;
  const distance = Math.hypot(toX - fromX, garden.clientHeight * y / 100 - parseFloat(position.bottom));
  const duration = Math.max(650, Math.round(distance / actor.speed * 1000));
  const strides = Math.max(1, Math.round(distance / 22));
  node.style.setProperty('--garden-travel-time', duration + 'ms');
  node.style.setProperty('--garden-stride-time', Math.round(duration / strides) + 'ms');
  node.style.setProperty('--garden-direction', toX > fromX ? '-1' : '1');
  node.style.setProperty('--garden-x', x + '%');
  node.style.setProperty('--ground', y + '%');
  node.style.setProperty('--garden-layer', String(y >= 28 ? 3 : y >= 19 ? 4 : 5));
  node.classList.remove('is-at-activity');
  node.classList.add('is-walking');
  updateGardenActivities();
  actor.timer = setTimeout(() => {
    node.classList.remove('is-walking');
    onArrival();
  }, duration);
}
function gardenSeatPositions() {
  const layout = getComputedStyle(garden);
  const coordinate = name => parseFloat(layout.getPropertyValue('--garden-' + name));
  const coffee = coordinate('coffee-y');
  const play = coordinate('sister-y');
  return {
    dad: [coordinate('dad-seat'), coffee], mom: [coordinate('mom-seat'), coffee],
    esther: [coordinate('esther-seat'), play], elisha: [coordinate('elisha-seat'), play]
  };
}
function startGardenRides() {
  if (garden.querySelector('.garden-person:focus-visible')) {
    gardenSceneTimer = setTimeout(startGardenRides, 800);
    return;
  }
  const lines = gardenRideTalk[gardenRideConversation % gardenRideTalk.length];
  gardenRideConversation += 1;
  speakGardenLines(gardenTalkBubbles[0], lines, 550, 3450);
  const riders = Object.keys(gardenRides);
  const ready = [];
  const onReady = ride => {
    ready.push(ride);
    if (ready.length === riders.length) ready.forEach(begin => begin());
  };
  for (const id of riders) startGardenRide(gardenActors[id], onReady);
}
function gardenRidePoints(ride, direction) {
  if (!ride.route) {
    const { center: [cx, cy], radius: [rx, ry], angle } = ride;
    return Array.from({ length: 73 }, (_, index) => {
      const theta = angle + direction * index / 72 * Math.PI * 2;
      return { x: cx + rx * Math.cos(theta), y: cy + ry * Math.sin(theta) };
    });
  }
  const path = direction > 0 ? ride.route : [ride.route[0], ...ride.route.slice(1).reverse()];
  const pointAt = index => path[(index + path.length) % path.length];
  return Array.from({ length: 73 }, (_, index) => {
    const along = index * path.length / 72;
    const segment = Math.floor(along);
    const fraction = along - segment;
    const curve = axis => {
      const [a, b, c, d] = [-1, 0, 1, 2].map(offset => pointAt(segment + offset)[axis]);
      const t = fraction;
      return (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t
        + (3 * b - a - 3 * c + d) * t * t * t) / 2;
    };
    return { x: curve(0), y: curve(1) };
  });
}
function startGardenRide(actor, onReady) {
  const { speed, label } = actor.ride;
  const figure = actor.node.querySelector('.garden-ride');
  const { clientWidth: width, clientHeight: height } = garden;
  const direction = Math.random() < .5 ? 1 : -1;
  let distance = 0;
  const points = gardenRidePoints(actor.ride, direction);
  points.forEach((point, index) => {
    if (index) {
      const previous = points[index - 1];
      distance += Math.hypot(width * (point.x - previous.x), height * (point.y - previous.y)) / 100;
    }
    point.distance = distance;
    const before = points[index ? index - 1 : points.length - 2];
    const after = points[index === points.length - 1 ? 1 : index + 1];
    point.facing = after.x > before.x ? 180 : 0;
  });
  actor.riding = true;
  const start = points[0];
  const catRide = actor === gardenActors.esther;
  const ride = () => {
    actor.node.classList.add('is-riding');
    actor.node.setAttribute('aria-label', label + ' · 입장');
    if (catRide) garden.classList.add('garden-cat-riding');
    const duration = Math.min(14000, Math.max(5800, Math.round(distance / speed * 1000)));
    const options = { duration, iterations: 2, fill: 'forwards', easing: 'linear' };
    // 이동 거리에 비례해 시간을 배정해 곡선 구간에서도 급하게 움직이지 않는다.
    actor.rideAnimations = [
      actor.node.animate(points.map(point => ({ left: point.x + '%', bottom: point.y + '%', offset: point.distance / distance })), options),
      figure.animate(points.map(point => ({ transform: 'rotateY(' + point.facing + 'deg)', offset: point.distance / distance })), options)
    ];
    actor.timer = setTimeout(() => {
      stopGardenRide(actor);
      if (catRide) {
        scheduleGardenStep(gardenActors.cat, 450);
        finishGardenRides();
      } else {
        playGardenBall();
      }
    }, duration * options.iterations);
  };
  let remaining = 2;
  const arrived = () => {
    remaining -= 1;
    if (!remaining) onReady(ride);
  };
  const mount = [start.x, start.y];
  if (catRide) {
    walkAcrossGarden(gardenActors.cat, mount, arrived);
  } else {
    const dog = gardenActors.dog;
    walkAcrossGarden(dog, gardenCyclingDogRoute[0], () => {
      dog.position = 0;
      scheduleGardenStep(dog, 650);
      arrived();
    });
  }
  walkAcrossGarden(actor, mount, arrived);
}
function stopGardenRide(actor) {
  if (!actor.riding) return;
  actor.riding = false;
  actor.rideAnimations?.forEach(animation => animation.cancel());
  actor.rideAnimations = undefined;
  actor.node.classList.remove('is-riding');
  actor.node.removeAttribute('aria-label');
  if (actor === gardenActors.esther) garden.classList.remove('garden-cat-riding');
}
function finishGardenRides() {
  if (gardenActors.esther.riding || gardenActors.elisha.riding || garden.classList.contains('garden-ball-scene')) return;
  const [x, y] = gardenRides.esther.route[0];
  walkAcrossGarden(gardenActors.cat, [x + 11, y + 2], () => {
    garden.classList.add('garden-cat-greeting');
    const lines = gardenRestTalk[gardenStory % gardenRestTalk.length];
    speakGardenLines(gardenTalkBubbles[0], lines.parents, 1150, 3200);
    speakGardenLines(gardenTalkBubbles[1], lines.sisters, 250, 3500);
    gardenSceneTimer = setTimeout(waterGardenFlowers, 7600);
  });
}
function playGardenBall() {
  const { elisha, dog } = gardenActors;
  garden.classList.add('garden-ball-scene');
  const finish = () => {
    delete garden.dataset.ballFetch;
    garden.classList.replace('garden-ball-scene', 'garden-resting');
    elisha.node.classList.remove('is-at-activity');
    updateGardenActivities();
    finishGardenRides();
  };
  let remaining = 2;
  const arrived = actor => {
    actor.position = 0;
    actor.node.classList.add('is-at-activity');
    if (--remaining) return;
    updateGardenActivities();
    speakGardenLines(gardenTalkBubbles[1], [['elisha', '자전거는 여기 세워 둘게. 공 받을래?']], 0, 1900);
    gardenSceneTimer = setTimeout(() => {
      fetchGardenBall(() => fetchGardenBall(finish));
    }, 1100);
  };
  for (const actor of [elisha, dog]) walkAcrossGarden(actor, actor.stops[0], () => arrived(actor));
}
function fetchGardenBall(onReturn) {
  const { elisha, dog } = gardenActors;
  const [elishaX, elishaY] = elisha.stops[0];
  garden.dataset.ballFetch = 'throw';
  gardenSceneTimer = setTimeout(() => {
    walkAcrossGarden(dog, [51, 9], () => {
      garden.dataset.ballFetch = 'pickup';
      gardenSceneTimer = setTimeout(() => {
        garden.dataset.ballFetch = 'carry';
        walkAcrossGarden(dog, [elishaX - 15, elishaY + 2], () => {
          garden.dataset.ballFetch = 'returned';
          speakGardenLines(gardenTalkBubbles[1], [['elisha', '공 가져다줘서 고마워!']], 0, 1900);
          gardenSceneTimer = setTimeout(() => {
            garden.dataset.ballFetch = 'petting';
            gardenSceneTimer = setTimeout(onReturn, 1740);
          }, 750);
        });
      }, 400);
    });
  }, 220);
}
function clearGardenStory() {
  gardenTalkTimers.splice(0).forEach(timer => clearTimeout(timer));
  for (const bubble of gardenTalkBubbles) {
    bubble.getAnimations().forEach(animation => animation.cancel());
    bubble.hidden = true;
    bubble.textContent = '';
  }
  delete garden.dataset.parentActivity;
  delete garden.dataset.sisterActivity;
  delete garden.dataset.dogFetch;
  delete garden.dataset.ballFetch;
}
function speakGardenLines(bubble, lines, delay, spacing) {
  const say = ([speaker, line]) => {
    bubble.dataset.speaker = speaker;
    bubble.dataset.speakerName = memberName(speaker);
    bubble.textContent = line;
    bubble.hidden = false;
  };
  if (gardenMotionPreference.matches) {
    say(lines[0]);
    return;
  }
  lines.forEach((line, index) => {
    gardenTalkTimers.push(setTimeout(() => {
      bubble.getAnimations().forEach(animation => animation.cancel());
      say(line);
      bubble.animate([
        { opacity: 0, translate: '0 5px' }, { opacity: 1, translate: '0 0', offset: .12 },
        { opacity: 1, translate: '0 0', offset: .88 }, { opacity: 0, translate: '0 -3px' }
      ], { duration: spacing - 80, easing: 'ease-in-out', fill: 'both' });
    }, delay + spacing * index));
  });
}
function showGardenStory() {
  clearGardenStory();
  const story = gardenStories[gardenStory];
  gardenStory = (gardenStory + 1) % gardenStories.length;
  writeLocal('gardenStory', gardenStory);
  garden.dataset.parentActivity = story.parents;
  garden.dataset.sisterActivity = story.sisters;
  speakGardenLines(gardenTalkBubbles[0], story.parentLines, 350, 3250);
  speakGardenLines(gardenTalkBubbles[1], story.sisterLines, 1050, 3050);
  return story;
}
function fetchGardenShuttle(onDelivery) {
  const dog = gardenActors.dog;
  const [elishaX, elishaY] = gardenSeatPositions().elisha;
  garden.dataset.dogFetch = 'drop';
  gardenSceneTimer = setTimeout(() => {
    garden.dataset.dogFetch = 'pickup';
    gardenSceneTimer = setTimeout(() => {
      garden.dataset.dogFetch = 'carry';
      walkAcrossGarden(dog, [elishaX - 15, elishaY + 2], () => {
        garden.dataset.dogFetch = 'delivered';
        speakGardenLines(gardenTalkBubbles[1], [['elisha', '가져다줘서 고마워!']], 0, 1750);
        gardenSceneTimer = setTimeout(onDelivery, 1750);
      });
    }, 440);
  }, 680);
}
function waterGardenFlowers() {
  if (garden.querySelector('.garden-person:focus-visible')) {
    gardenSceneTimer = setTimeout(waterGardenFlowers, 800);
    return;
  }
  garden.classList.remove('garden-resting', 'garden-cat-greeting', 'garden-rides-coffee');
  garden.classList.add('garden-family-watering');
  clearGardenStory();
  const layout = getComputedStyle(garden);
  const stop = id => ['x', 'y'].map(axis => parseFloat(layout.getPropertyValue('--water-' + id + '-' + axis)));
  const [dadX, dadY] = stop('dad');
  const [momX, momY] = stop('mom');
  const [estherX, estherY] = stop('esther');
  const [elishaX, elishaY] = stop('elisha');
  let remaining = members.length + 2;
  const arrived = () => {
    if (--remaining) return;
    speakGardenLines(gardenTalkBubbles[0], [
      ['dad', '꽃잎보다 흙 쪽에 물을 줘 보자.'],
      ['mom', '난 이쪽에 아직 마른 꽃들이 보여.'],
      ['dad', '여기도 다 줬어. 같이 하니 금방이네.']
    ], 250, 3250);
    speakGardenLines(gardenTalkBubbles[1], [
      ['esther', '여기 보라색 꽃에도 물 줄게.'],
      ['elisha', '강아지가 우리 따라 꽃밭까지 왔어!'],
      ['esther', '고양이는 뒤에서 기다려 주고 있어.']
    ], 950, 3250);
    gardenSceneTimer = setTimeout(gatherGardenFamily, 11000);
  };
  for (const { id } of members) {
    const actor = gardenActors[id];
    walkAcrossGarden(actor, stop(id), () => {
      actor.node.classList.add('is-watering');
      arrived();
    });
  }
  const pets = [
    { id: 'dog', delay: 420, path: [[dadX + 18, dadY + 2], [momX + 13, momY - 8], [dadX + 20, dadY - 3]] },
    { id: 'cat', delay: 600, path: [[estherX - 17, estherY - 12], [elishaX - 21, elishaY - 15], [estherX - 20, estherY - 8]] }
  ];
  for (const { id, delay, path } of pets) {
    const actor = gardenActors[id];
    clearTimeout(actor.timer);
    const follow = (index, onArrival) => {
      walkAcrossGarden(actor, path[index], () => {
        onArrival?.();
        actor.timer = setTimeout(() => follow((index + 1) % path.length), 1100);
      });
    };
    actor.timer = setTimeout(() => follow(0, arrived), delay);
  }
}
function gatherGardenFamily() {
  if (garden.querySelector('.garden-person:focus-visible')) {
    gardenSceneTimer = setTimeout(gatherGardenFamily, 1000);
    return;
  }
  if (garden.classList.contains('garden-family-watering')) {
    garden.classList.remove('garden-family-watering');
    for (const { id } of members) gardenActors[id].node.classList.remove('is-watering');
    for (const id of ['cat', 'dog']) {
      const actor = gardenActors[id];
      clearTimeout(actor.timer);
      scheduleGardenStep(actor, 800);
    }
  }
  garden.dataset.sisterActivity = gardenStories[gardenStory].sisters;
  const seats = Object.entries(gardenSeatPositions());
  if (garden.dataset.sisterActivity === 'badminton') seats.push(['dog', [56, 13]]);
  const parentsSeated = garden.classList.contains('garden-rides-coffee');
  let remaining = seats.length;
  const arrived = () => {
    remaining -= 1;
    if (remaining) return;
    garden.classList.add('garden-together');
    garden.classList.remove('garden-rides-coffee');
    const story = showGardenStory();
    const badminton = story.sisters === 'badminton';
    const rally = garden.querySelector('.garden-shuttle').getAnimations()[0];
    const sceneTime = rally?.effect.getComputedTiming().endTime ?? (story.parents === 'coffee' ? 21000 : 10500);
    const finish = () => {
      garden.classList.replace('garden-together', 'garden-rides-coffee');
      clearGardenStory();
      gardenSceneTimer = setTimeout(startGardenRides, 400);
    };
    gardenSceneTimer = setTimeout(() => {
      if (badminton) fetchGardenShuttle(finish);
      else finish();
    }, sceneTime);
  };
  for (const [id, seat] of seats) {
    if (parentsSeated && (id === 'dad' || id === 'mom')) arrived();
    else walkAcrossGarden(gardenActors[id], seat, arrived);
  }
}
function syncGardenMotion() {
  const available = !me && !document.hidden && byId('garden-welcome').hidden;
  const still = available && gardenMotionPreference.matches;
  const wasStill = garden.classList.contains('garden-still');
  garden.classList.toggle('garden-still', still);
  const shouldMove = available && !still;
  if (gardenMoving === shouldMove) {
    if (still && !wasStill) showGardenStory();
    else if (!still && wasStill) clearGardenStory();
    return;
  }
  gardenMoving = shouldMove;
  clearGardenStory();
  if (shouldMove) gardenSceneTimer = setTimeout(gatherGardenFamily, 2000);
  else {
    clearTimeout(gardenSceneTimer);
    garden.classList.remove('garden-together', 'garden-rides-coffee', 'garden-ball-scene', 'garden-resting', 'garden-cat-greeting', 'garden-family-watering');
  }
  Object.values(gardenActors).forEach(actor => {
    if (shouldMove) {
      if (actor === gardenActors.cat) scheduleGardenStep(actor, 850);
      if (actor === gardenActors.dog) scheduleGardenStep(actor, 2800);
      return;
    }
    clearTimeout(actor.timer);
    stopGardenRide(actor);
    actor.position = 0;
    actor.visits = 0;
    actor.node.removeAttribute('style');
    actor.node.classList.remove('is-walking', 'is-watering');
    actor.node.classList.add('is-at-activity');
  });
  updateGardenActivities();
  if (still) showGardenStory();
}
function welcomeDaughter(member) {
  const welcome = byId('garden-welcome');
  const characters = garden.querySelectorAll('[data-entrance-member]');
  const message = byId('garden-welcome-message');
  garden.classList.add('garden-welcoming', 'welcoming-' + member);
  characters.forEach(button => { button.disabled = true; });
  welcome.hidden = false;
  syncGardenMotion();
  message.textContent = '어서 와, ' + memberName(member) + '! 만나서 반가워 ♥';
  byId('garden-welcome-continue').focus({ preventScroll: true });
  playSound('done');
  return new Promise(resolve => {
    const timer = setTimeout(() => finishEntranceGreeting?.(), 3500);
    finishEntranceGreeting = () => {
      clearTimeout(timer);
      finishEntranceGreeting = undefined;
      welcome.hidden = true;
      message.textContent = '';
      garden.classList.remove('garden-welcoming', 'welcoming-' + member);
      characters.forEach(button => { button.disabled = false; });
      resolve();
    };
  });
}
function renderHeader() {
  const identity = byId('identity');
  identity.innerHTML = me
    ? avatar(me) + `<span>${memberName(me)}</span>`
    : '';
  identity.setAttribute('aria-label', memberName(me) + ' · 나가기');
  const sound = byId('sound');
  sound.innerHTML = svg(muted ? 'mute' : 'sound');
  sound.setAttribute('aria-label', muted ? '소리 켜기' : '소리 끄기');
  byId('connection').hidden = failedReads.size === 0;
}
function homeActivity(label, icon, done, action = '') {
  const content = `<span class="card-activity-symbol">${svg(icon)}${done ? `<span class="card-tick">${svg('check')}</span>` : ''}</span>
    <span>${label}</span><span class="sr-only"> ${done ? '완료' : '미완료'}</span>`;
  const classes = 'card-activity' + (done ? ' is-complete' : '');
  if (action === 'thanks') return `<button class="${classes}" type="button" data-open-thanks>${content}</button>`;
  if (action) return `<a class="${classes}" href="#${action}">${content}</a>`;
  return `<span class="${classes}">${content}</span>`;
}
function renderHome() {
  byId('family-date').textContent = dateText(now.date);
  const checks = records('checks');
  const daily = checks.get(now.date);
  const week = weekDates(now.date);
  const entries = currentEntries(week);
  const todayWritings = counts(entries.filter(entry => entry.date === now.date));
  const thanks = records('thanks');
  const ranks = activityRanks([now.date], checks, entries);
  const streaks = activityStreaks(checks, currentEntries());
  byId('family-cards').innerHTML = activityTotals(week, checks, entries).map(member => {
    const { id, name } = member;
    const mine = me === id;
    const total = periods.filter(period => checked(daily, period.id, id)).length;
    const thanked = hasGratitude(thanks.get(now.date + '_' + id));
    const { rank } = ranks.find(result => result.id === id);
    const { current, longest } = streaks.get(id);
    const editable = canEditMember(id);
    const character = `<span class="character-art">${animalImage(animalFor(member))}${animalCostume(longest)}</span>`;
    return `<article class="family-card ${id}${mine ? ' is-signed-in' : ''}">
      <span class="home-rank">${rankBadge(rank)}</span>
      ${editable ? `<button class="photo-button" type="button" data-photo="${id}" aria-label="${name} 사진 올리기" ${busy('members', id) ? 'disabled' : ''}>
        ${avatar(id)}<span class="camera">${svg('camera')}</span>
      </button>` : `<span class="photo-button">${avatar(id)}</span>`}
      <h3>${name} ${mine ? '<small>나</small>' : ''}</h3>
      <div class="day-status" aria-label="${name}의 오늘 기도">${periods.map(period => {
        const done = checked(daily, period.id, id);
        return `<span class="${done ? 'complete' : ''}" title="${period.name} ${done ? '완료' : '아직'}">${svg(done ? 'check' : period.icon)}<span>${period.name}</span><span class="sr-only"> ${done ? '완료' : '아직'}</span></span>`;
      }).join('')}</div>
      <div class="card-activities" aria-label="${name}의 오늘 활동">
        ${homeActivity('기도', 'prayer', total > 0, mine ? 'prayer' : '')}
        ${homeActivity('필사', 'book', todayWritings[id] > 0, mine ? 'writing' : '')}
        ${homeActivity('감사', 'gratitude', thanked, mine && !thanked ? 'thanks' : '')}
      </div>
      <p class="activity-count card-count"><span class="sr-only">이번 주 </span>${activityCounts(member, true)}</p>
      <p class="streak-label">🔥 연속 ${current}일</p>
      ${editable ? `<button class="small-button character-button" type="button" data-character="${id}" aria-label="${name} · 캐릭터 바꾸기" ${busy('members', id) ? 'disabled' : ''}>
        ${character} 내 캐릭터
      </button>` : `<span class="character-button">${character}</span>`}
    </article>`;
  }).join('');
}
function selectedPeriod() {
  return periods.find(period => period.id === activePeriod)
    ?? periodAt(now.hour) ?? periods[0];
}
function topicsFor(id) {
  return [...records('topics')].filter(([, topic]) => topic.owner === id)
    .sort(([, a], [, b]) => a.at - b.at);
}
function steps() {
  return [...members.map(member => member.id), 'family'];
}
function progressFor(date, period, member) {
  const key = [date, period, member].join('/');
  if (!prayerProgress.has(key)) prayerProgress.set(key, new Set());
  return prayerProgress.get(key);
}
function renderPrayer() {
  const period = selectedPeriod();
  const reading = byId('prayer-reading');
  const previousMeditation = reading.querySelector('.meditation');
  const meditationOpen = reading.dataset.period !== period.id || (previousMeditation?.open ?? true);
  reading.dataset.period = period.id;
  const doc = records('checks').get(now.date);
  const answers = records('answers');
  const unlocked = now.hour >= period.hour;
  const finished = me && checked(doc, period.id, me);
  byId('prayer-scene').dataset.scene = period.id;
  byId('prayer-note').textContent = dateText(now.date);
  byId('periods').innerHTML = periods.map(slot => (
    `<button class="period ${slot.id}" data-period="${slot.id}" aria-pressed="${period.id === slot.id}" type="button">${svg(slot.icon)}
       <strong>${slot.name}</strong><small>${now.hour < slot.hour ? slot.time : '기도 가능'}</small>
    </button>`
  )).join('');

  const visited = progressFor(now.date, period.id, me);
  const queue = steps();
  const next = queue.find(id => !visited.has(id));
  let action;
  if (!unlocked) action = `<p class="locked">${period.name} 기도는 ${period.time}에 열려요. <small>한국 시간 기준</small></p>`;
  else if (finished) action = '<p class="prayer-done">✦ 기도를 마쳤어요</p>';
  else if (next) {
    const topics = topicsFor(next);
    action = `<div class="prayer-step">
      <div class="step-heading">${next === 'family' ? '<span class="family-emblem">♥</span>' : avatar(next)}
        <div><h3>${memberName(next)}</h3><small>${visited.size + 1} / ${queue.length}</small></div>
      </div>
      ${topics.length ? `<ul class="step-topics">${topics.map(([, topic]) => `<li>${escapeHTML(topic.text)}</li>`).join('')}</ul>`
        : '<p>하나님, 오늘도 지켜 주시고 평안을 주세요.</p>'}
      <button class="primary" type="button" data-step="${next}">기도합니다 ✓</button>
    </div>`;
  } else action = '<button class="primary" type="button" data-finish>기도 완료 다시 저장</button>';
  reading.innerHTML = `<section class="panel prayer-panel">
    <h2>${period.name} 기도</h2>
    ${unlocked ? `<details class="meditation" ${meditationOpen ? 'open' : ''}><summary>묵상 말씀과 기도문</summary>
      <blockquote><cite>${period.ref}</cite><p>${period.meditation}</p></blockquote><p>${period.prayer}</p></details>` : ''}
    ${action}
  </section>`;
  const total = members.filter(member => checked(doc, period.id, member.id)).length;
  byId('prayer-family').innerHTML = `<section class="panel shared-prayers ${total === 4 ? 'gleam' : ''}">
    <div class="section-head"><h2>함께 드린 기도</h2><span>${total} / 4명 완료</span></div>
    <div class="praying-members">${members.map(({ id, name }) => {
      const done = checked(doc, period.id, id);
      return `<div class="praying-member ${done ? 'complete' : ''}"><div class="shared-avatar">${avatar(id)}${done ? '<span aria-hidden="true">✦</span>' : ''}</div>
        <strong>${name}</strong><small>${done ? '완료' : '아직'}</small></div>`;
    }).join('')}</div>
    ${total === 4 ? '<p class="all-prayed">우리 가족 모두 함께 기도했어요!</p>' : ''}
  </section>`;
  byId('topic-list').innerHTML = steps().map(id => {
    const topics = topicsFor(id);
    return `<section class="topic-group"><h3>${memberName(id)}</h3>
      ${topics.length ? topics.map(([key, topic]) => {
        const answered = answers.has(key);
        return `<article class="topic-item ${answered ? 'answered-topic' : ''}"><p>${escapeHTML(topic.text)}</p>
        ${answered ? '<small>✨ 응답 기록 완료</small>' : ''}
        ${recordActions('topics', key, topic)}
        ${answered ? '' : `<button class="small-button" type="button" data-answer="${escapeHTML(key)}">응답됐어요 ✨</button>`}</article>`;
      }).join('')
        : '<p class="empty">아직 기도제목이 없어요.</p>'}
    </section>`;
  }).join('');
}
async function advancePrayer(expected) {
  refreshSchedule();
  const period = selectedPeriod();
  if (!me || now.hour < period.hour) return;
  const id = me;
  const date = now.date;
  if (checked(records('checks').get(date), period.id, id)) return;
  const visited = progressFor(date, period.id, id);
  const next = steps().find(owner => !visited.has(owner));
  if (next !== expected) return;
  if (next) visited.add(next);
  if (steps().some(owner => !visited.has(owner))) {
    playSound('drop');
    renderPrayer();
    byId('prayer-reading').querySelector('[data-step]')?.focus();
    return;
  }
  const field = period.id + '_' + id;
  const saved = await saveChange('checks', date, { [field]: true }, { patch: true, token: 'checks/' + date + '/' + field });
  const rankCelebrated = celebrateRankChange();
  if (!saved || now.date !== date) return;
  const confirmedDay = confirmed.checks.get(date);
  if (!celebrateFamily({ ...confirmedDay, [field]: false, [period.id]: [] }, confirmedDay, rankCelebrated) && !rankCelebrated) {
    celebrate(memberName(id) + '의 ' + period.name + ' 기도가 저장됐어요! ✨');
  }
}

function entryList(entries, empty) {
  return entries.length ? `<div class="entry-list">${entries.map(entry => `<article class="entry">
    <div>${avatar(entry.member)}<div><h3>${escapeHTML(entry.ref)}</h3>
    <small>${memberName(entry.member)} · ${shortDate.format(utcDate(entry.date))}</small></div></div>
    <p>${escapeHTML(entry.text)}</p>${stickerButton(entry.member, 'entries/' + entry.entryId)}
    ${recordActions('entries', entry.entryId, entry)}</article>`).join('')}</div>` : `<p class="empty">${empty}</p>`;
}
function weeklyWriting(entries, dates, showStreak = false) {
  const totals = counts(entries);
  const leader = Math.max(...Object.values(totals));
  const allEntries = showStreak ? currentEntries() : [];
  return `<table class="weekly-table"><thead><tr><th scope="col">식구</th>${[...'일월화수목금토'].map(day => `<th scope="col">${day}</th>`).join('')}<th scope="col">합계</th></tr></thead>
    <tbody>${members.map(({ id, name }) => {
      const entriesByDate = dates.map(date => entries.filter(entry => entry.member === id && entry.date === date).length);
      const run = streak(id, allEntries);
      return `<tr><th scope="row">${name}${leader && totals[id] === leader ? '<span title="공동 1등 포함" aria-label="1등"> 👑</span>' : ''}${showStreak && run ? `<small aria-label="${run}일 연속">🔥 ${run}일</small>` : ''}</th>
        ${entriesByDate.map(number => `<td class="${number ? 'has-record' : ''}">${number || '–'}</td>`).join('')}
        <td><strong>${totals[id]}</strong></td></tr>`;
    }).join('')}</tbody></table>`;
}
function renderWriting() {
  const days = weekDates(now.date);
  const entries = currentEntries();
  const period = periodAt(now.hour);
  const done = period && me && entries.some(entry => matchesWritingSlot(entry, { member: me, date: now.date, period: period.id }));
  byId('writing-date').textContent = dateText(now.date);
  const [ref, quote] = verses[utcDate(now.date).getUTCDay()];
  byId('daily-verse').innerHTML = `<p>${quote}</p><cite>${ref}</cite>`;
  const status = byId('writing-status');
  const message = period
    ? `${period.name} 필사 · ${done ? '작성 완료' : me ? '아직 쓰지 않았어요' : '이름을 고르면 작성 여부를 볼 수 있어요'}`
    : '아침 필사는 오전 6시에 열려요. (한국 시간)';
  if (status.textContent !== message) status.textContent = message;
  status.classList.toggle('complete', Boolean(done));
  const locked = savingEntry || !period || Boolean(done);
  byId('verse-ref').readOnly = byId('verse-text').readOnly = locked;
  byId('save-entry').textContent = savingEntry ? '공유하는 중…' : done ? '작성 완료' : '필사 저장';
  byId('save-entry').disabled = locked;
  byId('writing-stats').innerHTML = weeklyWriting(entries.filter(entry => days.includes(entry.date)), days, true);
  byId('recent-entries').innerHTML = entryList(entries.slice(0, 8), '첫 필사를 기다리고 있어요.');
}
function renderRecords() {
  const days = weekDates(now.date, weekOffset);
  byId('week-label').textContent = shortDate.format(utcDate(days[0])) + ' ~ ' + shortDate.format(utcDate(days[6]));
  byId('next-week').disabled = weekOffset >= 0;
  const checks = records('checks');
  byId('prayer-history').innerHTML = `<p class="table-note">아침 · 점심 · 저녁 중 마친 횟수</p>
    <table class="weekly-table"><thead><tr><th scope="col">식구</th>${[...'일월화수목금토'].map(day => `<th scope="col">${day}</th>`).join('')}<th scope="col">합계</th></tr></thead>
    <tbody>${members.map(({ id, name }) => {
      const week = days.map(date => periods.filter(period => checked(checks.get(date), period.id, id)).length);
      return `<tr><th scope="row">${name}</th>${week.map(number => `<td class="${number ? 'has-record' : ''}">${number || '–'}</td>`).join('')}
        <td><strong>${week.reduce((sum, number) => sum + number, 0)}</strong></td></tr>`;
    }).join('')}</tbody></table>`;
  const prayerCheers = [...days].reverse().flatMap(date => periods.flatMap(period => members
    .filter(({ id }) => id !== me && checked(checks.get(date), period.id, id))
    .map(({ id, name }) => `<li><span>${shortDate.format(utcDate(date))} ${period.name} · ${name}</span>
      ${prayerSticker(date, period.id, id)}</li>`))).join('');
  const stickerHistory = byId('prayer-sticker-history');
  stickerHistory.hidden = !prayerCheers;
  byId('prayer-sticker-list').innerHTML = prayerCheers;
  const entries = currentEntries(days);
  byId('writing-history').innerHTML = weeklyWriting(entries, days);
  byId('record-entries').innerHTML = entries.length ? `<section class="panel"><h2>이번에 쓴 말씀</h2>${entryList(entries)}</section>` : '';
  byId('record-answers').innerHTML = diaryAnswers();
}

function renderRace() {
  const month = monthDates(now.date);
  const lastMonth = monthDates(now.date, -1);
  const checks = records('checks');
  const entries = currentEntries();
  const today = activityRanks([now.date], checks, entries);
  const race = activityRanks(month, checks, entries, true);
  const last = activityRanks(lastMonth, checks, entries, true);
  const streaks = activityStreaks(checks, entries);
  const goal = month.length * dailyGoal;
  const prizes = prizeConfig();
  const end = month.at(-1);
  const daysLeft = month.length - Number(now.date.slice(-2));
  byId('race-deadline').textContent = `${shortDate.format(utcDate(end))} 마감 · ${daysLeft ? daysLeft + '일 남음' : '오늘 마감'} · 목표 ${goal}점`;

  const lanes = byId('race-lanes');
  const markup = members.map(({ id }) => {
    const member = race.find(result => result.id === id);
    const { name, score, rank } = member;
    const leading = rank === 1;
    const ahead = race.findLast(result => result.score > score);
    const placeText = ahead ? `${ahead.rank}등까지 ${ahead.score - score}점`
      : race[1].score === score ? '공동 1등' : '현재 1등';
    const progress = Math.max(0, Math.min(100, score / goal * 100));
    return `<li class="race-lane ${leading ? 'race-leader' : ''}" style="--progress:${progress}%">
      <div class="lane-heading">
        <span class="activity-count">${activityCounts(member)}<span class="bonus-label">보너스 ${member.bonus >= 0 ? '+' : ''}${member.bonus}점</span></span>
        <p class="lane-gap">${placeText}</p>
      </div>
      <div class="race-track" aria-hidden="true">
        <div class="race-course">
          <div class="race-runner">
            ${leading ? '<span class="runner-rays"></span><span class="runner-crown">👑</span>' : ''}
            <span class="runner-dust"><i></i><i></i><i></i></span>
            ${animalImage(animalFor(member))}${animalCostume(streaks.get(id).longest)}${avatar(id)}
          </div>
        </div>
        <span class="race-finish"><span class="finish-trophy">🏆</span></span>
      </div>
      <div class="race-award-track"><p class="race-award">
        <strong>${name} ${score}점</strong> · ${rank}등 ${prizeLabel(prizes, rank)}
      </p></div>
    </li>`;
  }).join('');
  const playIntro = raceNeedsIntro && scoresLoaded();
  if (lastRaceMarkup !== markup || playIntro) {
    lanes.classList.toggle('race-intro', playIntro);
    lanes.innerHTML = markup;
    lastRaceMarkup = markup;
    if (playIntro) raceNeedsIntro = false;
  }

  byId('today-ranks').innerHTML = today.filter(member => member.rank <= 3).map(member => `
    <li class="today-rank rank-${member.rank}">
      <span class="today-place">${rankBadge(member.rank)} <strong>${member.name}</strong> <b>${member.score}점</b></span>
      <span class="activity-count">${activityCounts(member)}</span>
    </li>`).join('');
  byId('edit-prizes').hidden = !isDadAdmin();
  byId('edit-prizes').disabled = busy('prizes', 'config');
  byId('prize-table').innerHTML = prizes.map((_, index) => `
    <tr><th scope="row">${index + 1}등</th><td>${prizeLabel(prizes, index + 1)}</td></tr>`).join('');
  byId('last-results').innerHTML = last.map(({ name, rank, score }) => `
    <tr><td>${rank}등</td><th scope="row">${name}<small>${score}점</small></th>
      <td>${prizeLabel(prizes, rank)}</td></tr>`).join('');
}

function missionConfig(config = records('mission').get('config')) {
  return {
    goal: Number.isSafeInteger(config?.goal) && config.goal > 0 ? config.goal : missionDefaults.goal,
    prize: typeof config?.prize === 'string' && config.prize.trim() ? config.prize : missionDefaults.prize
  };
}
function missionResult(days, checks, entries, config, thanks = records('thanks')) {
  const score = activityRanks(days, checks, entries, false, thanks).reduce((sum, member) => sum + member.score, 0);
  return { week: days[0], score, ...config, success: score >= config.goal };
}
function celebrateMission(result) {
  if (document.hidden || readLocal('missionCelebrated', '') === result.week) return;
  writeLocal('missionCelebrated', result.week);
  celebrate('가족 팀 미션 성공! ' + result.prize, true);
}
async function reconcileMission(week, previous) {
  missionHistoryLoading = true;
  try {
    // 주간 결과는 캐시 대신 공유 저장소를 다시 확인한 후 확정해요.
    const snapshots = await Promise.all(['checks', 'entries', 'mission', 'thanks'].map(type => db.collection(type).get()));
    if (snapshots.some(snapshot => snapshot.metadata.fromCache)) return;
    const [checks, entries, mission, thanks] = snapshots.map(snapshot => new Map(snapshot.docs.map(doc => [doc.id, doc.data()])));
    if (week[0] !== weekDates(now.date, 0, 1)[0]) return;
    const config = missionConfig(mission.get('config') ?? null);
    for (const days of [previous, week]) {
      const saved = mission.get(days[0]);
      if (saved) {
        confirmed.mission.set(days[0], saved);
        if (days === week && saved.success) celebrateMission(saved);
        continue;
      }
      if (records('mission').has(days[0])) continue;
      const result = missionResult(days, checks, [...entries.values()], config, thanks);
      if (days === previous || result.success) {
        const stored = await saveChange('mission', result.week, result);
        if (stored && days === week) celebrateMission(result);
      }
    }
    if (page === 'more') renderMore();
  } catch {
    // 연결이 돌아오면 다음 기록 확인에서 다시 시도해요.
  } finally { missionHistoryLoading = false; }
}
function syncMission() {
  if (!me || document.hidden || !scoresLoaded() || !loaded.has('mission')) return;
  const week = weekDates(now.date, 0, 1);
  const previous = weekDates(now.date, -1, 1);
  const saved = confirmed.mission.get(week[0]);
  if (saved?.success) celebrateMission(saved);
  if (missionHistoryLoading) return;
  const needsResult = !records('mission').has(previous[0]);
  const reached = !saved && missionResult(week, confirmed.checks, [...confirmed.entries.values()],
    missionConfig(confirmed.mission.get('config') ?? null), confirmed.thanks).success;
  if (needsResult || reached) void reconcileMission(week, previous);
}
function renderMission() {
  const days = weekDates(now.date, 0, 1);
  const store = records('mission');
  const achieved = store.get(days[0]);
  const config = missionConfig(achieved?.success ? achieved : store.get('config'));
  const { goal, prize, score, success } = missionResult(days, records('checks'), currentEntries(days), config);
  const previous = store.get(weekDates(now.date, -1, 1)[0]);
  byId('mission-content').innerHTML = `
    <p class="table-note">${shortDate.format(utcDate(days[0]))} ~ ${shortDate.format(utcDate(days.at(-1)))} · 월~일 기도·필사·감사 점수</p>
    <p class="mission-total">모두 합쳐 <strong>${score}/${goal}점</strong></p>
    <progress class="mission-progress" aria-label="가족 팀 미션 진행률" max="${goal}" value="${Math.min(score, goal)}"></progress>
    <p>${achieved?.success || success ? '🎉 미션 성공 · ' : '성공 상품 · '}${escapeHTML(prize)}</p>
    <p class="table-note">${previous ? `지난주 ${previous.success ? '성공' : '목표 미달'} · ${Number(previous.score)}/${Number(previous.goal)}점` : '지난주 결과를 확인하고 있어요.'}</p>`;
}

function makeQuiz(date, member) {
  const wordsIn = text => [...text.matchAll(/[\p{L}\p{N}]+/gu)];
  const fallback = verses.map(([ref, text]) => ({ ref, text }));
  const entries = currentEntries(weekDates(date, 0, 1)).filter(entry =>
    entry.date <= date && typeof entry.text === 'string' && wordsIn(entry.text).length >= 3);
  const pool = entries.length ? entries : fallback;
  const seed = Array.from(date + member).reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 19);
  const { ref, text } = pool[seed % pool.length];
  const words = wordsIn(text);
  const stride = Math.floor(words.length / 3);
  const blanks = [0, 1, 2].map(index => (seed + index * stride) % words.length).sort((a, b) => a - b);
  const dictionary = [...new Set([...words, ...fallback.flatMap(({ text }) => wordsIn(text))].map(match => match[0]))];
  let cursor = 0;
  const questions = blanks.map((position, index) => {
    const match = words[position];
    const answer = match[0];
    const before = text.slice(cursor, match.index);
    cursor = match.index + answer.length;
    const distractors = dictionary.filter(word => word !== answer);
    const options = Array.from({ length: 3 }, (_, offset) => distractors[(seed + index * 7 + offset) % distractors.length]);
    const correct = (seed + index) % 4;
    options.splice(correct, 0, answer);
    return { before, options, correct };
  });
  return { date, member, ref, questions, tail: text.slice(cursor) };
}
function renderQuiz() {
  const region = byId('quiz-content');
  const key = now.date + '_' + me;
  const result = records('quiz').get(key);
  if (result) {
    region.innerHTML = result.correct
      ? '<p class="quiz-result">🎉 세 문제 정답! 보너스 1점을 받았어요.</p>'
      : `<p class="quiz-result">오늘 퀴즈를 마쳤어요. ${Number(result.matched)} / 3 정답</p>`;
    return;
  }
  if (!loaded.has('entries') && !failedReads.has('entries')) {
    region.innerHTML = '<p class="empty">이번 주 필사 기록을 불러오는 중이에요.</p>';
    return;
  }
  if (quizRound?.date !== now.date || quizRound.member !== me) quizRound = makeQuiz(now.date, me);
  if (region.querySelector('#quiz-form')?.dataset.round === key) return;
  region.innerHTML = `<form id="quiz-form" data-round="${key}">
    <p class="table-note">하루 한 번, 빈칸 세 개를 모두 맞히면 보너스 1점이에요.</p>
    <strong>${escapeHTML(quizRound.ref)}</strong>
    <p class="quiz-verse">${quizRound.questions.map(({ before, options }, index) => `${escapeHTML(before)}
      <select name="answer" aria-label="${index + 1}번 빈칸" required>
        <option value="">${index + 1}번 빈칸</option>${options.map((word, choice) => `<option value="${choice}">${escapeHTML(word)}</option>`).join('')}
      </select>`).join('')}${escapeHTML(quizRound.tail)}</p>
    <button class="primary" type="submit">정답 확인</button>
  </form>`;
}
function recordPreview(type, item) {
  if (type === 'cheers') return `${memberName(item.from)} → ${memberName(item.to)} ${item.kind}`;
  if (type === 'entries') return [item.ref, item.text].filter(Boolean).join(' · ');
  return String(item.text ?? '');
}
function recordList(type, entries) {
  return entries.length ? `<ul class="family-list">${entries.map(([id, item]) => `<li>
    <small>${memberName(recordOwner(type, item))}${typeof item.date === 'string' ? ' · ' + escapeHTML(item.date) : ''}</small>
    <p>${escapeHTML(recordPreview(type, item).slice(0, 180))}</p>
    ${recordActions(type, id, item)}
  </li>`).join('')}</ul>` : '<p class="empty">기록이 아직 없어요.</p>';
}
function renderAdminRecords() {
  if (!isDadAdmin()) return;
  const type = byId('admin-record-type').value;
  if (!Object.hasOwn(recordLabels, type)) return;
  byId('admin-records').innerHTML = recordList(type, [...records(type)].sort(([, a], [, b]) => b.at - a.at));
}
function renderAdminBonus() {
  const month = now.date.slice(0, 7);
  const member = byId('admin-bonus-member').value;
  const saved = records('bonus').get(month + '_' + member)?.points ?? 0;
  byId('admin-bonus-month').textContent = month;
  byId('admin-bonus-current').textContent = '현재 보정 ' + (saved >= 0 ? '+' : '') + saved + '점';
}
function renderMore() {
  byId('more-answers-list').innerHTML = diaryAnswers();
  renderQuiz();
  renderMission();
  const admin = isDadAdmin();
  byId('dad-admin').hidden = !admin;
  byId('jump-admin').hidden = !admin;
  byId('sent-stickers').innerHTML = recordList('cheers', [...records('cheers')].filter(([, sticker]) => sticker.from === me)
    .sort(([, a], [, b]) => b.at - a.at));
  if (admin) {
    byId('admin-members').innerHTML = `<ul class="family-list">${members.map(({ id, name }) => `<li class="admin-member">
      ${avatar(id)}<strong>${name}</strong>
      <div class="record-actions">
        <button class="small-button" type="button" data-photo="${id}">사진</button>
        <button class="small-button" type="button" data-character="${id}">캐릭터</button>
      </div>
    </li>`).join('')}</ul>`;
    renderAdminBonus();
    renderAdminRecords();
  } else {
    byId('admin-members').replaceChildren();
    byId('admin-records').replaceChildren();
  }
  const events = familyEvents().sort(([, a], [, b]) => a.month - b.month || a.day - b.day);
  byId('event-list').innerHTML = events.length ? `<ul class="family-list">${events.map(([id, event]) => `<li class="event-list-item">
    <span><strong>${eventIcon(event)} ${escapeHTML(eventName(event))}</strong><small> ${event.month}월 ${event.day}일</small></span>
    ${isDadAdmin() ? `<button class="small-button" type="button" data-edit-event="${escapeHTML(id)}">수정</button>` : ''}
  </li>`).join('')}</ul>` : '<p class="empty">등록된 생일·기념일이 없어요.</p>';
}

function render() {
  byId('family-app').hidden = !me;
  byId('entrance').hidden = Boolean(me);
  syncGardenMotion();
  if (!me) { renderEntrance(); return; }
  renderHeader();
  if (page === 'family') renderHome();
  if (page === 'prayer') renderPrayer();
  if (page === 'writing') renderWriting();
  if (page === 'records') {
    renderRace();
    renderRecords();
  }
  if (page === 'more') renderMore();
  if (page === 'family' || page === 'prayer') renderEventNotices();
  if (page === 'family' || page === 'more') renderThanks();
}
function showPage() {
  if (!me) { render(); return; }
  const hash = location.hash.slice(1);
  const next = hash === 'rankings' ? 'records' : pages.includes(hash) ? hash : 'family';
  if (next !== page) {
    if (page === 'more') {
      byId('admin-password').value = '';
      byId('dad-password-form').reset();
    }
    if (next === 'records') raceNeedsIntro = true;
    else {
      stopRaceMusic();
      playSound('drop');
    }
    window.scrollTo(0, 0);
  }
  page = next;
  for (const name of pages) byId('page-' + name).hidden = name !== page;
  byId('navigation').querySelectorAll('a').forEach(link => {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  render();
}
function leaveFamily() {
  memberSession += 1;
  stopFamilyChat();
  finishEntranceGreeting?.();
  me = '';
  db.clearMasterKey();
  byId('admin-password').value = '';
  byId('dad-password-form').reset();
  stopRaceMusic();
  stopAnimalMusic();
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  document.querySelectorAll('dialog input, dialog textarea').forEach(input => { input.value = ''; });
  byId('effects').replaceChildren();
  byId('sticker-effects').replaceChildren();
  byId('cheer').hidden = true;
  byId('toast').hidden = true;
  stickerSoundPending = false;
  previousRanks = null;
  entryDraft = false;
  entryAttempt = null;
  topicDraft = null;
  quizRound = null;
  byId('writing-form').reset();
  activePeriod = null;
  weekOffset = 0;
  entranceMember = '';
  entranceMessage = '';
  page = 'family';
  history.replaceState(null, '', '#family');
  window.scrollTo(0, 0);
  render();
  byId('entrance-members').querySelector('button')?.focus();
}
function openAnimal(id) {
  if (!canEditMember(id) || busy('members', id)) return;
  const member = members.find(member => member.id === id);
  const selected = animalFor(member);
  animalOwner = id;
  byId('animal-title').textContent = member.name + '의 캐릭터';
  byId('animal-options').innerHTML = Object.entries(animals).map(([animal, name]) => `
    <button class="identity-option animal-option" type="button" data-animal="${animal}" aria-pressed="${animal === selected}">
      ${animalImage(animal)}<strong>${name}</strong>
    </button>`).join('');
  byId('animal-dialog').showModal();
  playAnimalMusic();
}
function openTopic(id) {
  const old = id ? records('topics').get(id) : null;
  if (!me || (id && (!canChangeRecord('topics', old) || busy('topics', id)))) return;
  topicId = id;
  const draft = topicDraft?.id === id ? topicDraft : null;
  byId('topic-title').textContent = id ? '기도제목 수정' : '기도제목 추가';
  byId('topic-owner').innerHTML = steps().map(owner => `<option value="${owner}">${memberName(owner)}</option>`).join('');
  byId('topic-owner').value = draft?.owner ?? old?.owner ?? 'family';
  byId('topic-text').value = draft?.text ?? old?.text ?? '';
  byId('topic-dialog').showModal();
}
function openRecordEdit(type, id) {
  if (!Object.hasOwn(recordLabels, type)) return;
  if (type === 'topics') { openTopic(id); return; }
  const item = records(type).get(id);
  if (!canChangeRecord(type, item) || busy(type, id)) return;
  recordToEdit = { type, id };
  byId('record-title').textContent = recordLabels[type] + ' 수정';
  byId('record-ref-field').hidden = type !== 'entries';
  byId('record-ref').value = item.ref ?? '';
  byId('record-text-field').hidden = type === 'cheers';
  byId('record-text').maxLength = type === 'entries' ? 6000 : type === 'thanks' ? 100 : 200;
  byId('record-text').value = item.text ?? '';
  byId('record-sticker-field').hidden = type !== 'cheers';
  byId('record-sticker').innerHTML = stickerKinds.map((kind, index) => `<option value="${index}">${kind}</option>`).join('');
  byId('record-sticker').value = stickerKinds.indexOf(item.kind);
  byId('record-dialog').showModal();
}
function openDelete(type, id) {
  if (!Object.hasOwn(recordLabels, type)) return;
  const item = records(type).get(id);
  if (!canChangeRecord(type, item, true) || busy(type, id)) return;
  recordToDelete = { type, id };
  byId('delete-title').textContent = recordLabels[type] + ' 기록을 지울까요?';
  byId('delete-preview').textContent = recordPreview(type, item);
  byId('delete-dialog').showModal();
}
function openSticker(to, target) {
  if (!me) return;
  if (to === me || !validStickerTarget({ to, target })) return;
  stickerTarget = { from: me, to, target };
  byId('sticker-title').textContent = memberName(to) + '에게 응원 보내기';
  byId('sticker-options').innerHTML = stickerKinds.map((kind, index) =>
    `<button class="small-button" type="button" data-sticker="${index}">${kind}</button>`).join('');
  byId('sticker-dialog').showModal();
}
function openAnswer(id) {
  const topic = records('topics').get(id);
  if (!topic || records('answers').has(id) || busy('answers', id)) return;
  if (!me) return;
  answerTopic = id;
  byId('answer-topic').textContent = topic.text;
  byId('answer-text').value = '';
  byId('answer-dialog').showModal();
}
function openThanks() {
  refreshSchedule();
  if (!me) return;
  if (records('thanks').has(now.date + '_' + me)) return;
  byId('thanks-text').value = '';
  byId('thanks-dialog').showModal();
}
function showEventFields() {
  const birthday = byId('event-kind').value === 'birthday';
  byId('event-member-field').hidden = !birthday;
  byId('event-name-field').hidden = birthday;
}
function openEvent(id) {
  if (!isDadAdmin() || byId('event-form').querySelector('[type="submit"]').disabled) return;
  const event = id ? records('events').get(id) : null;
  if (id && (!event || busy('events', id))) return;
  editingEvent = id;
  byId('event-kind').value = event?.kind ?? 'birthday';
  byId('event-kind').disabled = Boolean(event);
  byId('event-member').innerHTML = members.map(({ id, name }) => `<option value="${id}">${name}</option>`).join('');
  byId('event-member').value = event?.member ?? members[0].id;
  byId('event-member').disabled = Boolean(event);
  byId('event-name').value = event?.title ?? '';
  byId('event-month').value = event?.month ?? '';
  byId('event-day').value = event?.day ?? '';
  byId('delete-event').hidden = !event;
  showEventFields();
  byId('event-dialog').showModal();
}
async function existingSharedRecord(type, id) {
  const existing = await db.doc(type + '/' + id).get();
  if (existing.exists) {
    confirmed[type].set(id, existing.data());
    render();
  }
  return existing.exists || records(type).has(id);
}
async function saveFromForm(form, task) {
  const button = form.querySelector('[type="submit"]');
  if (button.disabled) return;
  button.disabled = true;
  try { await task(); }
  catch { announce('공유 기록을 확인하지 못했어요. 다시 시도해 주세요.'); }
  finally { button.disabled = false; }
}
async function resizePhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 240;
    const edge = Math.min(img.naturalWidth, img.naturalHeight);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff6e9';
    ctx.fillRect(0, 0, 240, 240);
    ctx.drawImage(img, (img.naturalWidth - edge) / 2, (img.naturalHeight - edge) / 2, edge, edge, 0, 0, 240, 240);
    for (const quality of [.86, .72, .56, .42, .28, .15, .05]) {
      const photo = canvas.toDataURL('image/jpeg', quality);
      if (photo.length < 44000) return photo;
    }
    throw new Error('사진 용량 초과');
  } finally {
    URL.revokeObjectURL(url);
  }
}

byId('navigation').querySelectorAll('[data-icon]').forEach(link => link.insertAdjacentHTML('afterbegin', svg(link.dataset.icon)));
byId('navigation').querySelector('[href="#records"]').addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  playRaceMusic();
  if (page === 'records') {
    raceNeedsIntro = true;
    renderRace();
    window.scrollTo(0, 0);
  }
});
byId('identity').addEventListener('click', () => {
  if (me) byId('logout-dialog').showModal();
});
byId('logout-confirm').addEventListener('click', leaveFamily);
byId('entrance-members').addEventListener('click', event => {
  const member = event.target.closest('[data-entrance-member]')?.dataset.entranceMember;
  if (!member || entranceBusy || me) return;
  playSound('drop');
  openEntrance(member);
});
byId('garden-welcome-continue').addEventListener('click', () => finishEntranceGreeting?.());
byId('entrance-dialog').addEventListener('cancel', event => {
  if (entranceBusy) event.preventDefault();
});
byId('entrance-dialog').addEventListener('close', event => {
  if (event.target.open) return;
  byId('entrance-password').value = '';
  entranceMember = '';
  entranceMessage = '';
});
byId('entrance-form').addEventListener('submit', async event => {
  event.preventDefault();
  const member = entranceMember;
  if (!member || me || entranceBusy || !byId('entrance-dialog').open || entranceAttempts.until > Date.now()) return;
  const input = byId('entrance-password');
  const password = input.value;
  if (!password) return;
  const session = memberSession;
  input.value = '';
  entranceBusy = true;
  entranceMessage = '';
  renderEntrance();
  try {
    const valid = member === 'dad'
      ? await db.setMasterKey(password)
      : await db.check('keys/' + member, 'value', password);
    if (session !== memberSession) {
      if (valid && member === 'dad' && me !== 'dad') db.clearMasterKey();
      return;
    }
    if (valid) {
      if (member !== 'dad') db.clearMasterKey();
      entranceAttempts = { count: 0, until: 0 };
      writeLocal('entranceAttempts', entranceAttempts);
      byId('entrance-dialog').close();
      if (member === 'esther' || member === 'elisha') {
        await welcomeDaughter(member);
        if (session !== memberSession) return;
      }
      me = member;
      void startFamilyChat(member, password);
      if (location.hash !== '#family') history.replaceState(null, '', '#family');
      refreshSchedule();
      showPage();
      receiveStickers();
      celebrateEvents();
      syncMission();
      byId('identity').focus();
    } else {
      entranceAttempts.count += 1;
      if (entranceAttempts.count >= 5) entranceAttempts.until = Date.now() + 30000;
      writeLocal('entranceAttempts', entranceAttempts);
      entranceMessage = '비밀번호가 달라요.';
      if (member !== 'dad' && !records('members').get(member)?.hasPassword) {
        entranceMessage += ' 아빠가 아직 비밀번호를 정하지 않았을 수 있어요.';
      }
      event.target.classList.remove('entrance-error');
      void event.target.offsetWidth;
      event.target.classList.add('entrance-error');
    }
  } catch {
    if (session === memberSession) entranceMessage = '공유 저장소에 연결하지 못했어요. 다시 시도해 주세요.';
  } finally {
    entranceBusy = false;
    if (!me && byId('entrance-dialog').open) {
      renderEntrance();
      if (!input.disabled) input.focus();
    }
  }
});
byId('sound').addEventListener('click', () => {
  muted = !muted;
  writeLocal('mute', muted);
  renderHeader();
  if (muted) {
    stickerSoundPending = false;
    stopRaceMusic();
    stopAnimalMusic();
  }
  else if (byId('animal-dialog').open) playAnimalMusic();
  else if (page === 'records') playRaceMusic();
  else playSound('drop');
});
byId('main').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || !me) return;
  if (button.dataset.editRecord) openRecordEdit(button.dataset.recordType, button.dataset.editRecord);
  if (button.dataset.deleteRecord) openDelete(button.dataset.recordType, button.dataset.deleteRecord);
  if (button.dataset.cheerTarget) openSticker(button.dataset.cheerTo, button.dataset.cheerTarget);
  if ('openThanks' in button.dataset) openThanks();
  if (button.dataset.editEvent) openEvent(button.dataset.editEvent);
  if (button.dataset.jump) {
    const section = byId(button.dataset.jump);
    if (!section || section.hidden) return;
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start' });
  }
});
for (const gesture of ['pointerdown', 'keydown']) {
  document.addEventListener(gesture, event => {
    if (!stickerSoundPending || event.target.closest?.('#sound')) return;
    stickerSoundPending = false;
    playSound('grand');
  });
}
byId('sticker-options').addEventListener('click', async event => {
  const choice = event.target.closest('[data-sticker]');
  const target = stickerTarget;
  const kind = stickerKinds[Number(choice?.dataset.sticker)];
  if (!kind || !target || target.from !== me || target.to === me || !validStickerTarget(target)) return;
  const buttons = byId('sticker-options').querySelectorAll('button');
  buttons.forEach(button => { button.disabled = true; });
  const saved = await saveChange('cheers', crypto.randomUUID(), { ...target, kind, at: Date.now() });
  buttons.forEach(button => { button.disabled = false; });
  if (saved) {
    if (stickerTarget === target) byId('sticker-dialog').close();
    announce('응원 스티커를 보냈어요!');
  }
});
byId('answer-form').addEventListener('submit', event => {
  event.preventDefault();
  const id = answerTopic;
  const topic = records('topics').get(id);
  const createdBy = me;
  const text = byId('answer-text').value.trim();
  if (!me || !topic || !text || text.length > 200) return;
  void saveFromForm(event.target, async () => {
    if (await existingSharedRecord('answers', id)) {
      announce('이 기도제목의 응답이 이미 기록됐어요.');
      byId('answer-dialog').close();
      return;
    }
    if (await saveChange('answers', id, { topicId: id, owner: topic.owner, createdBy, text, at: Date.now() })) {
      byId('answer-dialog').close();
      celebrate('기도 응답을 기록했어요! ✨');
    }
  });
});
byId('thanks-form').addEventListener('submit', event => {
  event.preventDefault();
  refreshSchedule();
  const date = now.date;
  const member = me;
  const id = date + '_' + member;
  const text = byId('thanks-text').value.trim();
  if (!member || !text || text.length > 100 || records('thanks').has(id)) return;
  void saveFromForm(event.target, async () => {
    if (await existingSharedRecord('thanks', id)) return;
    if (await saveChange('thanks', id, { date, member, text, at: Date.now() })) {
      if (!celebrateRankChange()) celebrate('감사 한 줄을 저장했어요! +1점 ✨');
    }
  });
});
byId('add-event').addEventListener('click', () => openEvent());
byId('event-kind').addEventListener('change', showEventFields);
byId('event-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!isDadAdmin()) return;
  const kind = byId('event-kind').value;
  const member = byId('event-member').value;
  const title = byId('event-name').value.trim();
  const month = byId('event-month').valueAsNumber;
  const day = byId('event-day').valueAsNumber;
  const birthday = kind === 'birthday';
  if (!validEventDate(month, day) || (birthday ? !members.some(person => person.id === member) : !title || title.length > 60)) {
    announce('이름과 달력에 있는 월·일을 입력해 주세요.');
    return;
  }
  const id = editingEvent ?? (birthday ? 'birthday_' + member : crypto.randomUUID());
  const data = { kind, month, day, ...(birthday ? { member } : { title }) };
  void saveFromForm(event.target, async () => {
    if (await saveChange('events', id, data)) {
      byId('event-dialog').close();
      announce('생일·기념일을 저장했어요.');
    }
  });
});
byId('delete-event').addEventListener('click', async () => {
  if (!isDadAdmin() || !editingEvent || busy('events', editingEvent)) return;
  if (await saveChange('events', editingEvent, null)) {
    byId('event-dialog').close();
    announce('생일·기념일을 삭제했어요.');
  }
});
byId('edit-mission').addEventListener('click', () => {
  if (!isDadAdmin() || busy('mission', 'config')) return;
  const { goal, prize } = missionConfig();
  byId('mission-goal').value = goal;
  byId('mission-prize').value = prize;
  byId('mission-dialog').showModal();
});
byId('mission-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!isDadAdmin()) return;
  const goal = byId('mission-goal').valueAsNumber;
  const prize = byId('mission-prize').value.trim();
  if (!Number.isSafeInteger(goal) || goal < 1 || !prize || prize.length > 120) return;
  void saveFromForm(event.target, async () => {
    if (await saveChange('mission', 'config', { goal, prize })) {
      byId('mission-dialog').close();
      announce('팀 미션 설정을 저장했어요.');
    }
  });
});
byId('quiz-content').addEventListener('submit', event => {
  event.preventDefault();
  const { date } = seoulNow();
  const round = quizRound;
  if (!me || round?.date !== date || round.member !== me) { refreshSchedule(); return; }
  const answers = new FormData(event.target).getAll('answer');
  if (answers.length !== 3 || answers.some(value => !/^[0-3]$/.test(value))) return;
  const matched = answers.filter((value, index) => Number(value) === round.questions[index].correct).length;
  const id = date + '_' + me;
  void saveFromForm(event.target, async () => {
    if (await existingSharedRecord('quiz', id)) { announce('오늘 퀴즈를 이미 마쳤어요.'); return; }
    const correct = matched === 3;
    const saved = await saveChange('quiz', id, { date, member: round.member, ref: String(round.ref ?? '').slice(0, 120), correct, matched, at: Date.now() });
    if (saved && correct && !celebrateRankChange()) celebrate('말씀 암송 퀴즈 정답! 보너스 +1점 ✨');
    if (!saved) byId('quiz-form')?.querySelectorAll('select').forEach((select, index) => { select.value = answers[index]; });
  });
});
byId('main').addEventListener('click', event => {
  const character = event.target.closest('[data-character]');
  if (character) { openAnimal(character.dataset.character); return; }
  const button = event.target.closest('[data-photo]');
  if (!button || !canEditMember(button.dataset.photo) || busy('members', button.dataset.photo)) return;
  photoOwner = button.dataset.photo;
  byId('photo-file').click();
});
byId('photo-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  const id = photoOwner;
  event.target.value = '';
  if (!file || !canEditMember(id)) return;
  try {
    const photo = await resizePhoto(file);
    if (await saveChange('members', id, { name: memberName(id), photo }, { patch: true, token: 'members/' + id + '/photo' })) {
      announce(memberName(id) + ' 사진을 저장했어요.');
    }
  } catch {
    announce('사진을 열 수 없어요. 다른 사진을 선택해 주세요.');
  }
});
byId('animal-options').addEventListener('click', async event => {
  const choice = event.target.closest('[data-animal]');
  const id = animalOwner;
  if (!choice || !canEditMember(id) || busy('members', id)) return;
  const options = [...byId('animal-options').querySelectorAll('[data-animal]')];
  const previous = options.find(button => button.getAttribute('aria-pressed') === 'true');
  playSound('drop');
  options.forEach(button => {
    button.classList.remove('animal-picked');
    button.setAttribute('aria-pressed', String(button === choice));
  });
  // 같은 캐릭터를 다시 눌러도 반짝임과 점프를 처음부터 재생해요.
  void choice.offsetWidth;
  choice.classList.add('animal-picked');
  if (choice === previous) return;
  const saved = await saveChange('members', id, { animal: choice.dataset.animal }, { patch: true });
  if (saved) announce(memberName(id) + '의 캐릭터를 저장했어요.');
  else if (choice.isConnected) {
    choice.classList.remove('animal-picked');
    choice.setAttribute('aria-pressed', 'false');
    previous?.setAttribute('aria-pressed', 'true');
  }
});
byId('animal-dialog').addEventListener('close', event => {
  if (!event.currentTarget.open) stopAnimalMusic();
});
function openPrizes() {
  if (!isDadAdmin() || busy('prizes', 'config')) return;
  const prizes = prizeConfig();
  byId('prize-form').querySelectorAll('[name="prize"]').forEach((input, index) => { input.value = prizes[index]; });
  byId('prize-dialog').showModal();
}
byId('edit-prizes').addEventListener('click', openPrizes);
byId('admin-prizes').addEventListener('click', openPrizes);
byId('admin-record-type').addEventListener('change', renderAdminRecords);
byId('admin-bonus-member').addEventListener('change', () => {
  byId('admin-bonus-points').value = '';
  if (isDadAdmin()) renderAdminBonus();
});
byId('dad-password-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!isDadAdmin()) return;
  const form = event.target;
  const input = byId('dad-password');
  const password = input.value;
  const confirmation = byId('dad-password-confirm').value;
  form.reset();
  if (!password || password !== confirmation || password.length > input.maxLength) {
    announce('새 아빠 비밀번호를 두 칸에 똑같이 입력해 주세요.');
    input.focus();
    return;
  }
  const session = memberSession;
  void saveFromForm(form, async () => {
    await db.doc('keys/__admin').set({ value: password });
    if (session !== memberSession) return;
    let renewed = false;
    try { renewed = await db.setMasterKey(password); }
    catch { /* 저장은 완료됐으므로 새 비밀번호로 다시 입장하게 해요. */ }
    if (session !== memberSession) {
      if (renewed && me !== 'dad') db.clearMasterKey();
      return;
    }
    if (renewed) {
      announce('아빠 비밀번호를 바꿨어요.');
      return;
    }
    leaveFamily();
    openEntrance('dad', '아빠 비밀번호는 바뀌었어요. 새 비밀번호로 다시 입장해 주세요.');
  });
});
byId('admin-password-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = byId('admin-password');
  const password = input.value;
  input.value = '';
  const member = byId('admin-password-member').value;
  if (!isDadAdmin() || !members.some(person => person.id === member && person.id !== 'dad') || !password) return;
  void saveFromForm(event.target, async () => {
    await db.doc('keys/' + member).set({ value: password });
    await saveChange('members', member, { hasPassword: true }, { patch: true });
    announce(memberName(member) + ' 비밀번호를 저장했어요.');
  });
});
byId('admin-bonus-form').addEventListener('submit', event => {
  event.preventDefault();
  refreshSchedule();
  const member = byId('admin-bonus-member').value;
  const month = now.date.slice(0, 7);
  const points = byId('admin-bonus-points').valueAsNumber;
  if (!isDadAdmin() || !members.some(person => person.id === member)) return;
  if (!Number.isSafeInteger(points) || !Number.isSafeInteger(points + 31 * (dailyGoal + 2))) {
    announce('보정 점수를 정수로 입력해 주세요.');
    return;
  }
  void saveFromForm(event.target, async () => {
    if (await saveChange('bonus', month + '_' + member, { month, member, points })) {
      byId('admin-bonus-points').value = '';
      if (!celebrateRankChange()) announce(memberName(member) + ' 점수 보정을 저장했어요.');
    }
  });
});
byId('prize-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (!isDadAdmin() || busy('prizes', 'config')) return;
  const prizes = new FormData(event.target).getAll('prize').map(value => value.trim());
  if (prizes.some(prize => !prize)) {
    announce('1등부터 4등까지 상품을 모두 입력해 주세요.');
    return;
  }
  const submit = event.target.querySelector('[type="submit"]');
  submit.disabled = true;
  const saved = await saveChange('prizes', 'config', { prizes });
  submit.disabled = false;
  if (saved) {
    byId('prize-dialog').close();
    announce('상품 안내를 저장했어요.');
  }
});
byId('periods').addEventListener('click', event => {
  const button = event.target.closest('[data-period]');
  if (!button) return;
  activePeriod = button.dataset.period;
  playSound('drop');
  renderPrayer();
  byId('periods').querySelector('[aria-pressed="true"]')?.focus();
});
byId('prayer-reading').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if ('step' in button.dataset || 'finish' in button.dataset) void advancePrayer(button.dataset.step);
});
byId('add-topic').addEventListener('click', () => openTopic());
byId('topic-list').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.answer) openAnswer(button.dataset.answer);
});
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => {
  if (button.dataset.close === 'topic-dialog') topicDraft = null;
  byId(button.dataset.close).close();
}));
byId('topic-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (!me) return;
  const form = new FormData(event.target);
  const text = form.get('text').trim();
  if (!text) { announce('기도제목을 써 주세요.'); return; }
  const original = topicId;
  const id = original ?? crypto.randomUUID();
  const owner = form.get('owner');
  const old = original ? records('topics').get(original) : null;
  if (original && !canChangeRecord('topics', old)) return;
  const at = old?.at ?? Date.now();
  const createdBy = old ? recordOwner('topics', old) : me;
  topicDraft = { id: original, owner, text };
  byId('topic-dialog').close();
  if (await saveChange('topics', id, { owner, text, at, createdBy }, { patch: Boolean(old) })) {
    if (topicDraft?.id === original && topicDraft.text === text) topicDraft = null;
    announce('기도제목을 저장했어요.');
  }
});
byId('delete-record').addEventListener('click', async () => {
  if (!recordToDelete) return;
  const { type, id } = recordToDelete;
  if (!canChangeRecord(type, records(type).get(id), true)) return;
  if (await saveChange(type, id, null)) {
    byId('delete-dialog').close();
    announce('기록을 지웠어요.');
  }
});
byId('record-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!recordToEdit) return;
  const { type, id } = recordToEdit;
  if (!canChangeRecord(type, records(type).get(id))) return;
  const text = byId('record-text').value.trim();
  const ref = byId('record-ref').value.trim();
  const sticker = byId('record-sticker').value;
  const kind = sticker === '' ? undefined : stickerKinds[Number(sticker)];
  if (type === 'cheers' ? !kind : (!text || text.length > byId('record-text').maxLength || (type === 'entries' && !ref))) {
    announce('수정할 내용을 입력해 주세요.');
    return;
  }
  const data = type === 'cheers' ? { kind } : type === 'entries' ? { ref, text } : { text };
  void saveFromForm(event.target, async () => {
    if (await saveChange(type, id, data, { patch: true })) {
      byId('record-dialog').close();
      announce('기록을 수정했어요.');
    }
  });
});

const writingForm = byId('writing-form');
for (const type of ['paste', 'drop', 'beforeinput']) {
  writingForm.addEventListener(type, event => {
    if (!event.target.matches('#verse-ref, #verse-text')) return;
    if (type === 'beforeinput' && !/^insertFrom(?:Paste|Drop)/.test(event.inputType)) return;
    event.preventDefault();
    announce('말씀을 직접 써 주세요. 붙여넣기는 사용할 수 없어요.');
  });
}
writingForm.addEventListener('input', () => {
  entryDraft = Boolean(byId('verse-ref').value || byId('verse-text').value);
});
let entryAttempt;
writingForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (savingEntry) return;
  const at = Date.now();
  const { date, hour } = seoulNow(at);
  const period = periodAt(hour);
  refreshSchedule();
  if (!period) { announce('아침 필사는 오전 6시에 열려요.'); return; }
  if (!me) return;
  const slot = { member: me, date, period: period.id };
  if (currentEntries([date]).some(entry => matchesWritingSlot(entry, slot))) {
    announce(period.name + ' 필사는 이미 썼어요.');
    return;
  }
  const form = new FormData(writingForm);
  const ref = form.get('ref').trim();
  const text = form.get('text').trim();
  if (!ref || !text) { announce('구절과 본문을 모두 써 주세요.'); return; }
  savingEntry = true;
  render();
  try {
    const snapshot = await db.collection('entries').where('date', '==', date).where('member', '==', slot.member).get();
    const existing = snapshot.docs.find(doc => matchesWritingSlot(doc.data(), slot));
    if (existing) {
      confirmed.entries.set(existing.id, existing.data());
      announce(period.name + ' 필사는 이미 썼어요.');
      return;
    }
    const data = { ...slot, ref, text };
    const fingerprint = JSON.stringify(data);
    if (entryAttempt?.fingerprint !== fingerprint) entryAttempt = { fingerprint, id: crypto.randomUUID(), at };
    const saved = await saveChange('entries', entryAttempt.id, { ...data, at: entryAttempt.at });
    const rankCelebrated = celebrateRankChange();
    if (saved) {
      writingForm.reset();
      entryDraft = false;
      entryAttempt = null;
      if (!rankCelebrated) celebrate(memberName(slot.member) + '의 필사를 저장했어요! ✨');
    }
  } catch {
    announce('공유 저장소에서 필사 기록을 확인하지 못했어요. 다시 시도해 주세요.');
  } finally {
    savingEntry = false;
    render();
  }
});
byId('previous-week').addEventListener('click', () => { weekOffset -= 1; playSound('drop'); renderRecords(); });
byId('next-week').addEventListener('click', () => { weekOffset = Math.min(0, weekOffset + 1); playSound('drop'); renderRecords(); });

function refreshSchedule() {
  const next = seoulNow();
  if (next.date === now.date && next.hour === now.hour) return;
  if (next.date !== now.date) {
    activePeriod = null;
    prayerProgress.clear();
    celebrated.clear();
  }
  now = next;
  celebrateRankChange();
  render();
  celebrateEvents();
  syncMission();
}

const appVersion = document.querySelector('meta[name="app-version"]').content;
let checkingVersion = false;
const editing = () => entranceBusy || familyChat?.sending || byId('family-chat-text').value ||
  byId('entrance-password').value || byId('admin-password').value ||
  byId('dad-password').value || byId('dad-password-confirm').value ||
  pending.size > 0 || savingEntry || entryDraft || topicDraft || document.querySelector('dialog[open]');
async function refreshPublishedApp() {
  if (!appVersion || checkingVersion || document.hidden || editing()) return;
  checkingVersion = true;
  try {
    const response = await fetch('version.json', { cache: 'no-store' });
    if (!response.ok) return;
    const { version } = await response.json();
    if (!/^[a-f0-9]{16}$/.test(version) || version === appVersion || editing() || document.hidden) return;
    const url = new URL(location.href);
    if (url.searchParams.get('v') === version) return;
    url.searchParams.set('v', version);
    location.replace(url);
  } catch {
    // 다음 확인 시 다시 요청한다.
  } finally {
    checkingVersion = false;
  }
}

window.addEventListener('hashchange', showPage);
window.addEventListener('focus', refreshSchedule);
gardenMotionPreference.addEventListener('change', syncGardenMotion);
document.addEventListener('visibilitychange', syncGardenMotion);
document.addEventListener('visibilitychange', refreshSchedule);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  receiveStickers();
  celebrateEvents();
  syncMission();
});
setInterval(refreshSchedule, 5000);
setInterval(() => {
  if (!me && entranceAttempts.until) renderEntrance();
}, 1000);
window.addEventListener('pageshow', event => {
  if (event.persisted) leaveFamily();
  void refreshPublishedApp();
});
window.addEventListener('pagehide', stopRaceMusic);
window.addEventListener('pagehide', stopAnimalMusic);
document.addEventListener('visibilitychange', refreshPublishedApp);
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('close', refreshPublishedApp));
if (appVersion) setInterval(refreshPublishedApp, 30000);

showPage();
function acceptSnapshot(type, snapshot) {
  refreshSchedule();
  const before = type === 'checks' ? confirmed.checks.get(now.date) : undefined;
  confirmed[type] = new Map(snapshot.docs.map(doc => [doc.id, doc.data()]));
  loaded.add(type);
  const rankCelebrated = scoreTypes.includes(type) && celebrateRankChange();
  if (!snapshot.metadata.fromCache) {
    failedReads.delete(type);
    if (type === 'checks' && loadedChecks) celebrateFamily(before, confirmed.checks.get(now.date), rankCelebrated);
  }
  if (type === 'checks') loadedChecks = true;
  render();
  if (type === 'cheers') receiveStickers();
  if (type === 'events') celebrateEvents();
  if (type === 'checks' || type === 'entries' || type === 'thanks' || type === 'mission') syncMission();
}

for (const type of types) {
  db.collection(type).onSnapshot(snapshot => acceptSnapshot(type, snapshot), () => {
    failedReads.add(type);
    if (type === 'entries' && page === 'more') render();
    else renderHeader();
  });
}

function checkReconnection() {
  if (document.hidden) return;
  syncMission();
  // 동일한 내용으로 다시 연결되면 구독 콜백이 생략될 수 있다.
  for (const type of failedReads) {
    void db.collection(type).get().then(snapshot => {
      if (!snapshot.metadata.fromCache && failedReads.delete(type)) renderHeader();
    }).catch(() => {});
  }
}
window.addEventListener('online', checkReconnection);
setInterval(checkReconnection, 15000);

