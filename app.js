'use strict';

const members = [
  { id: 'dad', name: '아빠' }, { id: 'mom', name: '엄마' },
  { id: 'esther', name: '에스더' }, { id: 'elisha', name: '엘리사' }
];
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
  records: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 5h2m4 0h2m-8 3h2"/>',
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
function seoulNow() {
  const [date, hour] = clock.format(new Date()).split(' ');
  return { date, hour: Number(hour) };
}
function weekDates(date, offset = 0) {
  const start = offset * 7 - utcDate(date).getUTCDay();
  return Array.from({ length: 7 }, (_, index) => shiftDate(date, start + index));
}
const dateText = date => dateLabel.format(utcDate(date));
const pages = ['family', 'prayer', 'writing', 'records'];
let page = 'family';
let now = seoulNow();
let activePeriod = null;
let weekOffset = 0;
let me = readLocal('member', '');
if (!members.some(member => member.id === me)) me = '';
let muted = readLocal('mute', false);
let audio;
let noticeTimer;
let cheerTimer;
let photoOwner;
let topicId;
let deleteId;
let savingEntry = false;
let entryDraft = false;
let topicDraft = null;
const db = createSharedDb('family');
const types = ['members', 'topics', 'checks', 'entries'];
const confirmed = Object.fromEntries(types.map(type => [type, new Map()]));
const pending = new Map();
const failedReads = new Set();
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
  if (pending.has(token)) return false;
  const change = { type, id, data, patch };
  const ref = db.doc(type + '/' + id);
  pending.set(token, change);
  render();
  try {
    if (data === null) await ref.delete();
    else if (patch) await ref.update(data);
    else await ref.set(data);
    applyChange(confirmed[type], change);
    return true;
  } catch {
    announce('공유 저장에 실패했어요. 다시 시도해 주세요.');
    return false;
  } finally {
    pending.delete(token);
    render();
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
  return [...records('entries').values()].filter(entry => members.some(member => member.id === entry.member)
    && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && (!dateSet || dateSet.has(entry.date)))
    .sort((a, b) => b.date.localeCompare(a.date) || b.at - a.at);
}
function counts(entries) {
  return Object.fromEntries(members.map(member => [member.id, entries.filter(entry => entry.member === member.id).length]));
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
  const toast = byId('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { toast.hidden = true; }, 3600);
}
function playSound(kind) {
  if (muted) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    audio ??= new Audio();
    if (audio.state === 'suspended' || audio.state === 'interrupted') void audio.resume().catch(() => {});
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
function celebrate(message, grand = false) {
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
function celebrateFamily(before, after) {
  for (const period of periods) {
    const key = now.date + period.id;
    const allDone = doc => members.every(member => checked(doc, period.id, member.id));
    if (allDone(after) && !allDone(before) && !celebrated.has(key)) {
      celebrated.add(key);
      celebrate('우리 가족 모두 ' + period.name + ' 기도를 마쳤어요! ✨', true);
      return true;
    }
  }
  return false;
}

function renderHeader() {
  const identity = byId('identity');
  identity.innerHTML = me
    ? avatar(me) + `<span>${memberName(me)}</span>`
    : svg('person') + '<span>나는 누구?</span>';
  identity.setAttribute('aria-label', me ? '내 이름 바꾸기, 현재 ' + memberName(me) : '나는 누구? 이름 고르기');
  const sound = byId('sound');
  sound.innerHTML = svg(muted ? 'mute' : 'sound');
  sound.setAttribute('aria-label', muted ? '소리 켜기' : '소리 끄기');
  byId('connection').hidden = failedReads.size === 0;
}
function renderHome() {
  byId('family-date').textContent = dateText(now.date);
  const daily = records('checks').get(now.date);
  const week = counts(currentEntries(weekDates(now.date)));
  byId('family-cards').innerHTML = members.map(({ id, name }) => {
    const total = periods.filter(period => checked(daily, period.id, id)).length;
    return `<article class="family-card ${id} ${total === 3 ? 'gleam' : ''}">
      <button class="photo-button" type="button" data-photo="${id}" aria-label="${name} 사진 올리기" ${busy('members', id) ? 'disabled' : ''}>
        ${avatar(id)}<span class="camera">${svg('camera')}</span>
      </button>
      <h3>${name} ${me === id ? '<small>나</small>' : ''}</h3>
      <div class="day-status" aria-label="${name}의 오늘 기도">${periods.map(period => {
        const done = checked(daily, period.id, id);
        return `<span class="${done ? 'complete' : ''}" title="${period.name} ${done ? '완료' : '아직'}">${svg(period.icon)}<span>${period.name}</span><span class="sr-only"> ${done ? '완료' : '아직'}</span></span>`;
      }).join('')}</div>
      <p class="card-count">${svg('book')} 필사 <strong>${week[id]}회</strong></p>
    </article>`;
  }).join('');
}
function selectedPeriod() {
  return periods.find(period => period.id === activePeriod)
    ?? periods.filter(period => period.hour <= now.hour).at(-1) ?? periods[0];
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
  else if (!me) action = '<button class="primary" type="button" data-pick>내 이름 고르고 기도하기</button>';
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
      ${topics.length ? topics.map(([key, topic]) => `<article class="topic-item"><p>${escapeHTML(topic.text)}</p>
        <div><button class="small-button" type="button" data-edit="${escapeHTML(key)}" ${busy('topics', key) ? 'disabled' : ''}>수정</button>
        <button class="small-button" type="button" data-delete="${escapeHTML(key)}" ${busy('topics', key) ? 'disabled' : ''}>삭제</button></div></article>`).join('')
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
  if (!saved || now.date !== date) return;
  const confirmedDay = confirmed.checks.get(date);
  if (!celebrateFamily({ ...confirmedDay, [field]: false, [period.id]: [] }, confirmedDay)) {
    celebrate(memberName(id) + '의 ' + period.name + ' 기도가 저장됐어요! ✨');
  }
}

function entryList(entries, empty) {
  return entries.length ? `<div class="entry-list">${entries.map(entry => `<article class="entry">
    <div>${avatar(entry.member)}<div><h3>${escapeHTML(entry.ref)}</h3>
    <small>${memberName(entry.member)} · ${shortDate.format(utcDate(entry.date))}</small></div></div>
    <p>${escapeHTML(entry.text)}</p></article>`).join('')}</div>` : `<p class="empty">${empty}</p>`;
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
  byId('writing-date').textContent = dateText(now.date);
  const [ref, quote] = verses[utcDate(now.date).getUTCDay()];
  byId('daily-verse').innerHTML = `<p>${quote}</p><cite>${ref}</cite>`;
  byId('save-entry').textContent = savingEntry ? '공유하는 중…' : me ? '필사 저장' : '내 이름 고르고 저장';
  byId('save-entry').disabled = savingEntry;
  byId('writing-stats').innerHTML = weeklyWriting(currentEntries(days), days, true);
  byId('recent-entries').innerHTML = entryList(currentEntries().slice(0, 8), '첫 필사를 기다리고 있어요.');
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
  const entries = currentEntries(days);
  byId('writing-history').innerHTML = weeklyWriting(entries, days);
  byId('record-entries').innerHTML = entries.length ? `<section class="panel"><h2>이번에 쓴 말씀</h2>${entryList(entries)}</section>` : '';
}

function render() {
  renderHeader();
  if (page === 'family') renderHome();
  if (page === 'prayer') renderPrayer();
  if (page === 'writing') renderWriting();
  if (page === 'records') renderRecords();
}
function showPage() {
  const hash = location.hash.slice(1);
  const next = pages.includes(hash) ? hash : 'family';
  if (next !== page) {
    playSound('drop');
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
function openIdentity() {
  byId('identity-options').innerHTML = members.map(({ id, name }) => (
    `<button class="identity-option" data-member="${id}" type="button" aria-pressed="${id === me}">${avatar(id)}<strong>${name}</strong></button>`
  )).join('');
  if (!byId('identity-dialog').open) byId('identity-dialog').showModal();
}
function openTopic(id) {
  const old = id ? records('topics').get(id) : null;
  if (id && (!old || busy('topics', id))) return;
  topicId = id;
  const draft = topicDraft?.id === id ? topicDraft : null;
  byId('topic-title').textContent = id ? '기도제목 수정' : '기도제목 추가';
  byId('topic-owner').innerHTML = steps().map(owner => `<option value="${owner}">${memberName(owner)}</option>`).join('');
  byId('topic-owner').value = draft?.owner ?? old?.owner ?? 'family';
  byId('topic-text').value = draft?.text ?? old?.text ?? '';
  byId('topic-dialog').showModal();
}
function openDelete(id) {
  const topic = records('topics').get(id);
  if (!topic || busy('topics', id)) return;
  deleteId = id;
  byId('delete-preview').textContent = topic.text;
  byId('delete-dialog').showModal();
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

byId('navigation').querySelectorAll('a').forEach(link => link.insertAdjacentHTML('afterbegin', svg(link.dataset.icon)));
byId('identity').addEventListener('click', openIdentity);
byId('identity-options').addEventListener('click', event => {
  const choice = event.target.closest('[data-member]');
  if (!choice) return;
  me = choice.dataset.member;
  writeLocal('member', me);
  byId('identity-dialog').close();
  render();
});
byId('sound').addEventListener('click', () => {
  muted = !muted;
  writeLocal('mute', muted);
  renderHeader();
  playSound('drop');
});
byId('family-cards').addEventListener('click', event => {
  const button = event.target.closest('[data-photo]');
  if (!button) return;
  photoOwner = button.dataset.photo;
  byId('photo-file').click();
});
byId('photo-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  const id = photoOwner;
  event.target.value = '';
  if (!file || !id) return;
  try {
    const photo = await resizePhoto(file);
    if (await saveChange('members', id, { name: memberName(id), photo })) announce(memberName(id) + ' 사진을 저장했어요.');
  } catch {
    announce('사진을 열 수 없어요. 다른 사진을 선택해 주세요.');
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
  if ('pick' in button.dataset) openIdentity();
  if ('step' in button.dataset || 'finish' in button.dataset) void advancePrayer(button.dataset.step);
});
byId('add-topic').addEventListener('click', () => openTopic());
byId('topic-list').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.edit) openTopic(button.dataset.edit);
  if (button.dataset.delete) openDelete(button.dataset.delete);
});
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => {
  if (button.dataset.close === 'topic-dialog') topicDraft = null;
  byId(button.dataset.close).close();
}));
byId('topic-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const text = form.get('text').trim();
  if (!text) { announce('기도제목을 써 주세요.'); return; }
  const original = topicId;
  const id = original ?? crypto.randomUUID();
  const owner = form.get('owner');
  const at = records('topics').get(id)?.at ?? Date.now();
  topicDraft = { id: original, owner, text };
  byId('topic-dialog').close();
  if (await saveChange('topics', id, { owner, text, at })) {
    if (topicDraft?.id === original && topicDraft.text === text) topicDraft = null;
    announce('기도제목을 저장했어요.');
  }
});
byId('delete-topic').addEventListener('click', async () => {
  const id = deleteId;
  byId('delete-dialog').close();
  if (await saveChange('topics', id, null)) announce('기도제목을 지웠어요.');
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
  if (!me) { openIdentity(); return; }
  refreshSchedule();
  const form = new FormData(writingForm);
  const ref = form.get('ref').trim();
  const text = form.get('text').trim();
  if (!ref || !text) { announce('구절과 본문을 모두 써 주세요.'); return; }
  const data = { member: me, date: now.date, ref, text };
  const fingerprint = JSON.stringify(data);
  if (entryAttempt?.fingerprint !== fingerprint) entryAttempt = { fingerprint, id: crypto.randomUUID(), at: Date.now() };
  savingEntry = true;
  byId('verse-ref').readOnly = byId('verse-text').readOnly = true;
  const saved = await saveChange('entries', entryAttempt.id, { ...data, at: entryAttempt.at });
  savingEntry = false;
  byId('verse-ref').readOnly = byId('verse-text').readOnly = false;
  if (saved) {
    writingForm.reset();
    entryDraft = false;
    entryAttempt = null;
    celebrate(memberName(data.member) + '의 필사를 저장했어요! ✨');
  }
  render();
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
  render();
}

const appVersion = document.querySelector('meta[name="app-version"]').content;
let checkingVersion = false;
const editing = () => pending.size > 0 || savingEntry || entryDraft || topicDraft || document.querySelector('dialog[open]');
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
document.addEventListener('visibilitychange', refreshSchedule);
setInterval(refreshSchedule, 5000);
window.addEventListener('pageshow', refreshPublishedApp);
document.addEventListener('visibilitychange', refreshPublishedApp);
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('close', refreshPublishedApp));
if (appVersion) setInterval(refreshPublishedApp, 30000);

showPage();
function acceptSnapshot(type, snapshot) {
  const before = type === 'checks' ? confirmed.checks.get(now.date) : undefined;
  confirmed[type] = new Map(snapshot.docs.map(doc => [doc.id, doc.data()]));
  if (!snapshot.metadata.fromCache) {
    failedReads.delete(type);
    if (type === 'checks' && loadedChecks) celebrateFamily(before, confirmed.checks.get(now.date));
  }
  if (type === 'checks') loadedChecks = true;
  render();
}

for (const type of types) {
  db.collection(type).onSnapshot(snapshot => acceptSnapshot(type, snapshot), () => {
    failedReads.add(type);
    renderHeader();
  });
}

function checkReconnection() {
  if (document.hidden) return;
  // 동일한 내용으로 다시 연결되면 구독 콜백이 생략될 수 있다.
  for (const type of failedReads) {
    void db.collection(type).get().then(snapshot => {
      if (!snapshot.metadata.fromCache && failedReads.delete(type)) renderHeader();
    }).catch(() => {});
  }
}
window.addEventListener('online', checkReconnection);
setInterval(checkReconnection, 15000);

