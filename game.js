/* 나라 키우기 — standalone engine and UI. Data is supplied by classic scripts. */
(() => {
  'use strict';
  const SAVE_KEY = 'nation-grow-save-v1';
  const BEST_KEY = 'nation-grow-best-v1';
  const SOUND_KEY = 'nation-grow-muted-v1';
  const STAT = {
    economy: { name: '경제', icon: '💰' }, approval: { name: '민심', icon: '❤️' },
    security: { name: '안보', icon: '🛡️' }, diplomacy: { name: '외교', icon: '🤝' },
    environment: { name: '환경', icon: '🌿' }
  };
  const KEYS = Object.keys(STAT);
  const EFFECT_SCALE = 1.2;   // 선택 효과 배율 (1기 기준)
  const TERM_SCALE = 0.15;    // 임기마다 효과 배율 증가분 (2기 1.38, 3기 1.56)
  const CATEGORIES = { economy: '경제', welfare: '복지', environment: '환경', society: '사회', security: '안보', diplomacy: '외교', politics: '정치', disaster: '재난' };
  const FALLBACK_ENDINGS = {
    economy: { icon: '📉', title: '국가 부도', text: '{country}의 국고가 바닥났습니다. 경제를 다시 일으킬 기회는 다음 지도자에게 맡겨졌습니다.' },
    approval: { icon: '🕯️', title: '국민이 등을 돌렸다', text: '국민의 신뢰를 잃은 {title}은 집무실을 떠났습니다.' },
    security: { icon: '🛡️', title: '무너진 안보', text: '국가의 안전을 지키지 못한 책임을 지고 {title}이 물러났습니다.' },
    diplomacy: { icon: '🚫', title: '국제적 고립', text: '{country}의 외교가 멈췄습니다. 국제사회의 신뢰를 되찾는 일이 과제로 남았습니다.' },
    environment: { icon: '🌿', title: '환경 재앙', text: '{country}의 환경이 한계에 다다랐습니다. 더 늦기 전에 다른 길을 선택했어야 했습니다.' },
    election_lost: { icon: '🗳️', title: '낙선', text: '국민은 새로운 지도자를 선택했습니다. {country}의 다음 이야기가 시작됩니다.' },
    retired: { icon: '🎖️', title: '명예 퇴임', text: '15년 동안 {country}를 이끈 {title}이 마지막 결재를 마치고 집무실을 떠납니다.' }
  };
  const FALLBACK_GRADES = { S: '역사에 남을 지도자입니다.', A: '나라에 좋은 변화를 남겼습니다.', B: '꾸준한 국정 운영이 빛났습니다.', C: '성과와 과제가 함께 남았습니다.', D: '다음에는 더 나은 균형을 찾아보세요.', F: '새로운 출발이 기다립니다.' };
  const FALLBACK_EVENT = {
    id: '__briefing', category: 'politics', icon: '📋', speaker: '국무조정실장',
    title: '정례 국정 점검', text: '{title}님, {country}의 다음 두 달을 준비할 시간입니다. 어디에 힘을 실을까요?', repeatable: true,
    choices: [
      { label: '민생 회복에 예산을 쓴다', effects: { approval: 4, economy: -3 }, result: '생활 지원이 시작됐습니다. 재정 부담도 함께 늘었습니다.' },
      { label: '산업 투자에 집중한다', effects: { economy: 4, environment: -3 }, result: '새로운 투자가 이어졌습니다. 환경 감시가 더 중요해졌습니다.' },
      { label: '녹색 전환을 추진한다', effects: { environment: 4, economy: -3 }, result: '친환경 사업이 출발했습니다. 당장의 비용은 늘었습니다.' }
    ]
  };
  const warn = (...args) => console.warn('[나라 키우기]', ...args);
  const clamp = (n, low = 0, high = 100) => Math.min(high, Math.max(low, n));
  const finite = (n, fallback = 0) => Number.isFinite(Number(n)) ? Number(n) : fallback;
  const list = value => Array.isArray(value) ? value : [];
  const root = document.getElementById('app');
  let state = null;
  let view = 'title';
  let electionTimer = null;
  let electionReady = false;
  let audio = null;
  let storageFailed = false;
  let saveAvailable = true;
  const memoryStorage = new Map();
  function readStorage(key) {
    try { return window.localStorage.getItem(key); }
    catch (error) { storageWarning(error); return memoryStorage.get(key) || null; }
  }
  function writeStorage(key, value) {
    memoryStorage.set(key, value);
    try { window.localStorage.setItem(key, value); return true; }
    catch (error) { storageWarning(error); return false; }
  }
  function removeStorage(key) {
    memoryStorage.delete(key);
    try { window.localStorage.removeItem(key); }
    catch (error) { storageWarning(error); }
  }
  function storageWarning(error) {
    if (!storageFailed) warn('브라우저 저장소를 사용할 수 없습니다. 현재 창에서는 계속 플레이할 수 있습니다.', error.message);
    storageFailed = true;
    saveAvailable = false;
  }
  function readJSON(key) {
    try { const raw = readStorage(key); return raw ? JSON.parse(raw) : null; }
    catch (error) { warn('저장 기록을 읽을 수 없습니다.', error.message); return null; }
  }
  let muted = readStorage(SOUND_KEY) === 'true';
  const countries = list(window.COUNTRIES).filter(country => {
    if (!country || typeof country.id !== 'string' || !country.name || !country.stats || !Number.isFinite(country.gdp) || country.gdp <= 0) {
      warn('잘못된 나라 데이터를 건너뜁니다.', country && country.id); return false;
    }
    return true;
  }).map(country => ({ ...country, tags: list(country.tags), stats: Object.fromEntries(KEYS.map(key => [key, clamp(Math.round(finite(country.stats[key], 50)))])) }));
  const world = list(window.WORLD_GDP).filter(row => row && typeof row.name === 'string' && Number.isFinite(row.gdp) && row.gdp >= 0);
  const events = [];
  const eventIds = new Set();
  for (const event of list(window.EVENTS)) {
    if (!event || !event.id || eventIds.has(event.id) || !Array.isArray(event.choices) || event.choices.length < 2 || event.choices.length > 3 || event.choices.some(choice => !choice || typeof choice.label !== 'string')) {
      warn('잘못되거나 중복된 사건을 건너뜁니다.', event && event.id); continue;
    }
    eventIds.add(event.id);
    events.push({ ...event, choices: event.choices.map(choice => ({ ...choice, effects: Object.fromEntries(KEYS.filter(key => Number.isFinite(choice.effects && choice.effects[key])).map(key => [key, Math.round(choice.effects[key])])) })) });
  }
  if (!countries.length) warn('COUNTRIES 데이터가 비어 있습니다. data/countries.js를 확인해 주세요.');
  if (!world.length) warn('WORLD_GDP가 없어 세계 순위 비교가 제한됩니다.');
  if (!events.length) warn('EVENTS가 없어 정례 국정 점검으로 진행합니다.');
  if (!window.ENDINGS) warn('ENDINGS가 없어 기본 엔딩 문구를 사용합니다.');
  const countryById = id => countries.find(country => country.id === id);
  const currentCountry = () => state && countryById(state.countryId);
  function substitute(value, country = currentCountry()) {
    const replacements = { country: country ? country.name : '우리나라', capital: country ? country.capital : '수도', title: country ? country.title : '대통령' };
    return String(value == null ? '' : value).replace(/\{(country|capital|title)\}/g, (_, key) => replacements[key] || '');
  }
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const text = (value, country) => escape(substitute(value, country));
  function formatGDP(value) {
    const n = Math.max(0, finite(value));
    if (n >= 10000) return `${(n / 10000).toLocaleString('ko-KR', { maximumFractionDigits: 2 })}조 달러`;
    return `${n.toLocaleString('ko-KR', { maximumFractionDigits: n < 10 ? 2 : 0 })}억 달러`;
  }
  function rank(gdp, turn = 0, country = currentCountry()) {
    return 1 + world.filter(row => (!country || row.name !== country.name) && row.gdp * Math.pow(1.0041, turn) > gdp).length;
  }
  function dateLabel(turn) {
    const month = turn * 2;
    return `${2027 + Math.floor(month / 12)}년 ${month % 12 + 1}월`;
  }
  function yearsLabel(turn) {
    const months = turn * 2;
    return `${Math.floor(months / 12)}년${months % 12 ? ` ${months % 12}개월` : ''}`;
  }
  const seedParam = new URLSearchParams(window.location.search).get('seed');
  const seeded = seedParam !== null && /^[-+]?\d+$/.test(seedParam);
  function newSeed() { return seeded ? Number(seedParam) >>> 0 : Math.floor(Math.random() * 4294967296) >>> 0; }
  // Mulberry32: the RNG state is saved together with the current briefing.
  function random() {
    state.rng = (state.rng + 0x6D2B79F5) >>> 0;
    let n = state.rng;
    n = Math.imul(n ^ n >>> 15, n | 1);
    n ^= n + Math.imul(n ^ n >>> 7, n | 61);
    return ((n ^ n >>> 14) >>> 0) / 4294967296;
  }
  function eligible(event, allowUsed = false, context = state) {
    if (!context) return false;
    const country = countryById(context.countryId);
    if (!country) return false;
    const turn = context.turn + 1;
    if (event.minTurn != null && turn < event.minTurn || event.maxTurn != null && turn > event.maxTurn) return false;
    if (list(event.tags).length && !event.tags.some(tag => country.tags.includes(tag))) return false;
    if (list(event.countries).length && !event.countries.includes(country.id)) return false;
    if (list(event.requires).some(flag => !context.flags.includes(flag))) return false;
    if (list(event.excludes).some(flag => context.flags.includes(flag))) return false;
    for (const [key, condition] of Object.entries(event.when || {})) {
      const match = /^\s*([<>])\s*(-?\d+(?:\.\d+)?)\s*$/.exec(condition);
      if (!KEYS.includes(key) || !match) { warn('잘못된 사건 조건', event.id, key, condition); return false; }
      if (match[1] === '<' ? !(context.stats[key] < Number(match[2])) : !(context.stats[key] > Number(match[2]))) return false;
    }
    return allowUsed || event.repeatable === true || !context.used.includes(event.id);
  }
  function pickEvent() {
    let candidates = events.filter(event => eligible(event));
    if (!candidates.length) candidates = events.filter(event => event.repeatable === true && eligible(event, true));
    // Reuse only the used-once rule. Country, flag and time conditions always hold.
    if (!candidates.length) candidates = events.filter(event => eligible(event, true));
    if (!candidates.length) return FALLBACK_EVENT;
    const weighted = candidates.map(event => ({ event, weight: Math.max(0, finite(event.weight, 1)) * (event.category === state.previousCategory ? 1 / 3 : 1) }));
    const total = weighted.reduce((sum, row) => sum + row.weight, 0);
    if (total <= 0) return FALLBACK_EVENT;
    let draw = random() * total;
    for (const row of weighted) { draw -= row.weight; if (draw < 0) return row.event; }
    return weighted[weighted.length - 1].event;
  }
  function drawEvent() {
    state.event = pickEvent();
    if (!state.used.includes(state.event.id)) state.used.push(state.event.id);
    state.phase = 'choice';
    state.last = null;
    state.pending = null;
  }
  function save() {
    if (!state || state.phase === 'ending') return;
    saveAvailable = writeStorage(SAVE_KEY, JSON.stringify(state));
  }
  function validSave(saved) {
    if (!saved || saved.version !== 1 || !countryById(saved.countryId) || !Number.isInteger(saved.turn) || saved.turn < 0 || saved.turn > 90 || !Number.isFinite(saved.gdp) || saved.gdp <= 0) return false;
    if (!['choice', 'result', 'election'].includes(saved.phase) || !saved.stats || KEYS.some(key => !Number.isInteger(saved.stats[key]) || saved.stats[key] < 0 || saved.stats[key] > 100)) return false;
    if (!Array.isArray(saved.flags) || !Array.isArray(saved.used) || !Array.isArray(saved.log) || !Number.isInteger(saved.rng) || !Number.isFinite(saved.startRank) || !Number.isFinite(saved.startGDP)) return false;
    if (saved.phase === 'result' && (!saved.last || !saved.event)) return false;
    if (saved.phase === 'election' && (![30, 60].includes(saved.turn) || !saved.election || typeof saved.election.won !== 'boolean' || !Number.isFinite(saved.election.share))) return false;
    if (saved.phase === 'choice' && (saved.turn >= 90 || !saved.event || !Array.isArray(saved.event.choices) || saved.event.choices.length < 2)) return false;
    return true;
  }
  function start(countryId) {
    const country = countryById(countryId);
    if (!country) { warn('나라를 찾을 수 없습니다.', countryId); return false; }
    state = { version: 1, countryId, turn: 0, stats: { ...country.stats }, gdp: country.gdp, startGDP: country.gdp, rank: rank(country.gdp, 0, country), startRank: rank(country.gdp, 0, country), flags: [], used: [], previousCategory: null, rng: newSeed(), log: [], phase: 'choice', event: null, pending: null, last: null, election: null, ending: null };
    drawEvent(); view = 'game'; save(); render(); return true;
  }
  function continueGame() {
    const saved = readJSON(SAVE_KEY);
    if (!validSave(saved)) { warn('이어갈 수 없는 저장 기록입니다.'); return false; }
    state = saved;
    state.rank = rank(state.gdp, state.turn);
    view = 'game'; render(); return true;
  }
  function choose(index) {
    if (!state || state.phase !== 'choice' || !Number.isInteger(index) || !state.event.choices[index]) return false;
    const choice = state.event.choices[index];
    const beforeGDP = state.gdp;
    const deltas = {};
    // 난이도(팀장 밸런스): 선택 효과 ×1.2, 임기가 거듭될수록 +15%씩 커짐.
    // 집권 피로: 4개월(짝수 턴)마다 민심이 임기 수만큼 깎임. 시뮬레이션 근거는 SPEC.md 3장.
    const term = Math.floor(state.turn / 30) + 1;
    const scale = EFFECT_SCALE * (1 + (term - 1) * TERM_SCALE);
    const fatigue = (state.turn + 1) % 2 === 0 ? term : 0;
    for (const key of KEYS) {
      const before = state.stats[key];
      const raw = Math.round(finite(choice.effects && choice.effects[key]) * scale) - (key === 'approval' ? fatigue : 0);
      state.stats[key] = clamp(before + raw);
      deltas[key] = state.stats[key] - before;
    }
    const flags = new Set(state.flags);
    list(choice.setFlags).forEach(flag => flags.add(flag));
    list(choice.clearFlags).forEach(flag => flags.delete(flag));
    state.flags = [...flags];
    const growth = (state.stats.economy - 50) * 0.0006 + (state.stats.security - 50) * 0.0001 + (state.stats.diplomacy - 50) * 0.0002 + 0.002;
    const adjustment = finite(choice.gdp) / 100;
    state.gdp *= (1 + growth) * (1 + adjustment);
    state.turn += 1;
    state.rank = rank(state.gdp, state.turn);
    state.previousCategory = state.event.category;
    state.last = { result: choice.result || '결정이 국정에 반영됐습니다.', label: choice.label, deltas, growth, adjustment, gdpDelta: state.gdp - beforeGDP, gdpPercent: (state.gdp / beforeGDP - 1) * 100 };
    state.log.push({ turn: state.turn, eventId: state.event.id, title: state.event.title, category: state.event.category, icon: state.event.icon, choice: choice.label, result: state.last.result, deltas, gdpPercent: state.last.gdpPercent, impact: Object.values(deltas).reduce((sum, n) => sum + Math.abs(n), 0) + Math.abs(adjustment * 100) * 3 });
    // Keep the result readable before showing the terminal or election screen.
    state.pending = KEYS.find(key => state.stats[key] === 0) || ([30, 60].includes(state.turn) ? 'election' : state.turn >= 90 ? 'retired' : null);
    state.phase = 'result';
    beep('choice'); save(); render(); return true;
  }
  function election() {
    const approval = state.stats.approval;
    const won = approval >= 50 || (approval >= 40 && random() < (approval - 40) * 0.05);
    const rawShare = approval + (random() - 0.5) * 6;
    const share = Math.round(clamp(won ? Math.max(50.1, rawShare) : Math.min(49.9, rawShare), 5, 95) * 10) / 10;
    state.election = { won, share, turn: state.turn };
    state.phase = 'election'; state.pending = null;
    save(); render(); beep(won ? 'win' : 'end');
  }
  function grade(context = state) {
    const average = KEYS.reduce((sum, key) => sum + context.stats[key], 0) / KEYS.length;
    // SPEC defines the three inputs but no thresholds. Rank improvement is
    // relative to the starting rank, so both large and small economies count.
    const gain = (context.startRank - context.rank) / Math.max(1, context.startRank);
    const score = clamp(average * 0.55 + context.turn / 90 * 30 + gain * 35);
    return score >= 80 ? 'S' : score >= 68 ? 'A' : score >= 55 ? 'B' : score >= 40 ? 'C' : score >= 25 ? 'D' : 'F';
  }
  function finish(reason) {
    state.phase = 'ending'; state.ending = reason; state.pending = null;
    state.grade = grade();
    const best = readJSON(BEST_KEY);
    const gain = state.startRank - state.rank;
    const order = 'FDCBAS';
    const isBest = !best || order.indexOf(state.grade) > order.indexOf(best.grade) || (state.grade === best.grade && (gain > best.gain || gain === best.gain && state.turn > best.turn));
    state.newBest = isBest;
    if (isBest) writeStorage(BEST_KEY, JSON.stringify({ grade: state.grade, gain, turn: state.turn, countryId: state.countryId, name: currentCountry().name, rank: state.rank, gdp: state.gdp }));
    removeStorage(SAVE_KEY); beep(reason === 'retired' ? 'win' : 'end'); render();
  }
  function next() {
    if (!state) return false;
    if (state.phase === 'result') {
      if (state.pending === 'election') election();
      else if (state.pending) finish(state.pending);
      else { drawEvent(); save(); render(); }
      return true;
    }
    if (state.phase === 'election') {
      if (!state.election.won) finish('election_lost');
      else { drawEvent(); save(); render(); }
      return true;
    }
    return false;
  }
  function beep(kind) {
    if (muted) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!audio) audio = new Audio();
      if (audio.state === 'suspended') audio.resume().catch(() => {});
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const now = audio.currentTime;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(kind === 'win' ? 660 : kind === 'end' ? 220 : 440, now);
      oscillator.frequency.exponentialRampToValueAtTime(kind === 'win' ? 880 : kind === 'end' ? 150 : 520, now + 0.11);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      oscillator.connect(gain); gain.connect(audio.destination); oscillator.start(now); oscillator.stop(now + 0.18);
    } catch (error) { warn('효과음을 재생할 수 없습니다.', error.message); }
  }
  function rankChange() {
    const change = state.startRank - state.rank;
    return `<span class="rank-change ${change > 0 ? 'up' : change < 0 ? 'down' : ''}" aria-label="시작 대비 ${Math.abs(change)}계단 ${change > 0 ? '상승' : change < 0 ? '하락' : '변동 없음'}">${change > 0 ? `▲${change}` : change < 0 ? `▼${-change}` : '―'}</span>`;
  }
  function statBars(stats, deltas = {}) {
    return `<div class="stats">${KEYS.map(key => `<div class="stat ${stats[key] <= 20 ? 'critical' : ''} ${deltas[key] ? 'changed' : ''}" style="--stat-color:var(--${key});--previous-value:${stats[key] - (deltas[key] || 0)}%"><div class="stat-label"><span>${STAT[key].icon} <span class="stat-name">${STAT[key].name}</span></span><strong>${stats[key]}</strong></div><div class="stat-track" role="meter" aria-label="${STAT[key].name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats[key]}"><i class="stat-fill" style="width:${stats[key]}%"></i></div>${deltas[key] ? `<span class="delta ${deltas[key] > 0 ? 'positive' : 'negative'}" aria-hidden="true">${deltas[key] > 0 ? '+' : ''}${deltas[key]}</span>` : ''}</div>`).join('')}</div>`;
  }
  function titleScreen() {
    const best = readJSON(BEST_KEY);
    const saved = readJSON(SAVE_KEY);
    const canContinue = validSave(saved);
    return `<section class="title-screen"><div class="title-copy"><p class="eyebrow">당신의 선택, 나라의 내일</p><h1>나라 키우기<span>대통령 시뮬레이션</span></h1><p class="title-intro">한 장의 보고서, 하나의 결정.<br>경제를 키우고 국민의 마음을 지키며<br>당신의 나라를 세계의 중심으로.</p><div class="button-row"><button class="primary" data-action="select" ${countries.length ? '' : 'disabled'}>새 게임 <span aria-hidden="true">→</span></button>${canContinue ? `<button class="secondary" data-action="continue">이어하기 <span aria-hidden="true">↗</span></button>` : ''}</div><p class="title-footnote">한 번의 선택은 두 달 · 한 번의 임기는 5년 · 최대 15년</p><div class="best-record">${best ? `최고 기록 <strong>${text(best.grade)}등급 · ${text(best.name)} · ${Number(best.gain) > 0 ? `▲${text(best.gain)}` : `순위 ${text(best.rank)}위`}</strong>` : '아직 비어 있는 역사책, 첫 기록을 남겨보세요.'}</div>${!countries.length ? '<div class="data-notice">나라 정보를 불러오지 못했습니다.<br><code>data/countries.js</code> 파일을 같은 폴더 구조에 두고 다시 열어 주세요.</div>' : ''}${storageFailed ? '<div class="data-notice">현재 브라우저에서 저장이 제한되어 있습니다. 이 창을 열어 둔 동안 플레이할 수 있습니다.</div>' : ''}</div><div class="office-scene" aria-hidden="true"><div class="office-window"></div><div class="desk-file"><p class="eyebrow">대통령비서실 · 취임 준비 문서</p><div class="seal">✦</div><h2>첫 번째 결재</h2><p class="file-subtitle">새로운 나라의 이야기가 시작됩니다</p><div class="brief-line"><span>취임 일자</span><b>2027년 1월</b></div><div class="brief-line"><span>국정 과제</span><b>다섯 가지 균형, 하나의 미래</b></div><div class="brief-line"><span>임기</span><b>국민의 선택에 달려 있습니다</b></div><div class="stamp">결재 대기</div></div></div></section>`;
  }
  function countryScreen() {
    return `<section><div class="section-header"><div><p class="eyebrow">취임 준비 / 01</p><h1>어떤 나라를 이끄시겠습니까?</h1><p>출발점은 달라도, 미래를 바꾸는 건 당신의 선택입니다.</p></div><button class="text-button" data-action="home">← 처음으로</button></div><div class="country-grid">${countries.map(country => `<button class="country-card" data-action="start" data-country="${escape(country.id)}" aria-label="${text(country.name, country)}, 난이도 ${country.difficulty}, 세계 ${rank(country.gdp, 0, country)}위. 취임하기"><div class="country-top"><span class="country-flag">${text(country.flag, country)}</span><span class="difficulty">${'★'.repeat(clamp(finite(country.difficulty, 2), 1, 3))}${'☆'.repeat(3 - clamp(finite(country.difficulty, 2), 1, 3))}<br>${['', '쉬움', '보통', '어려움'][clamp(finite(country.difficulty, 2), 1, 3)]}</span></div><h2>${text(country.name, country)}</h2><p class="country-desc">${text(country.desc, country)}</p><div class="mini-stats">${KEYS.map(key => `<span class="mini-stat" style="--stat-color:var(--${key})" aria-label="${STAT[key].name} ${country.stats[key]}"><span aria-hidden="true">${STAT[key].icon}</span><span class="mini-track"><i style="width:${country.stats[key]}%"></i></span><small>${country.stats[key]}</small></span>`).join('')}</div><div class="country-bottom"><span>${formatGDP(country.gdp)}</span><b>세계 ${rank(country.gdp, 0, country)}위 ↗</b></div></button>`).join('') || '<p class="empty-country muted">선택할 나라가 없습니다. 나라 데이터 파일을 확인해 주세요.</p>'}</div></section>`;
  }
  function hud() {
    const country = currentCountry();
    const term = Math.min(3, Math.floor((state.phase === 'result' ? Math.max(0, state.turn - 1) : state.turn) / 30) + 1);
    const remaining = Math.max(0, term * 60 - state.turn * 2);
    return `<aside class="hud-panel" aria-label="국가 현황"><div class="nation-identity"><span class="flag">${text(country.flag)}</span><div><h2>${text(country.name)}</h2><p>${text(country.capital)} · ${text(country.title)} 집무실</p></div></div><div class="date-block"><strong>${dateLabel(state.turn)}</strong><span class="term-label">${term}기 · 남은 ${remaining}개월</span><div class="term-track" aria-hidden="true"><i style="width:${clamp((60 - remaining) / 60 * 100)}%"></i></div></div><div class="gdp-block"><div><small>국내총생산 · GDP</small><strong class="gdp-value">${formatGDP(state.gdp)}</strong></div><div class="rank">세계 ${state.rank}위 ${rankChange()}</div></div><div class="stats-block"><div class="stats-heading">국가 핵심 지표 <span>0 – 100</span></div>${statBars(state.stats, state.phase === 'result' && state.last ? state.last.deltas : {})}</div><p class="hud-note">지표 하나라도 0이 되면 임기가 끝납니다.<br>20 이하의 지표에 주의해 주세요.</p></aside>`;
  }
  function logHTML(log = state ? state.log : [], keyDecisions = false) {
    if (!log.length) return '<div class="log-empty"><span aria-hidden="true">🖋️</span>아직 첫 결재 전입니다.<br>당신의 결정이 이곳에 기록됩니다.</div>';
    const rows = keyDecisions ? [...log].sort((a, b) => b.impact - a.impact || a.turn - b.turn).slice(0, 5).sort((a, b) => a.turn - b.turn) : [...log].reverse();
    return `<ol class="log-list">${rows.map(row => `<li class="log-item"><div class="log-meta"><span>${dateLabel(row.turn)} · ${row.turn}번째 결정</span><span>${text(CATEGORIES[row.category] || '국정')}</span></div><h3>${text(row.icon || '📋')} ${text(row.title)}</h3><p>↳ ${text(row.choice)}</p><p class="log-result">${text(row.result)}</p></li>`).join('')}</ol>`;
  }
  function choicesHTML() {
    return `<section class="decision-area" aria-label="결정 선택"><p class="choices-heading">${text(currentCountry().title)}님의 결정을 기다립니다 <span>숫자 키 1 · 2 · 3으로 선택</span></p><div class="choices">${state.event.choices.map((choice, index) => `<button class="choice" data-action="choose" data-index="${index}"><span class="choice-key" aria-hidden="true">${index + 1}</span><span class="choice-label">${text(choice.label)}</span><span class="impact-dots" role="img" aria-label="영향 지표: ${KEYS.filter(key => finite(choice.effects && choice.effects[key]) !== 0).map(key => STAT[key].name).join(', ') || '없음'}">${KEYS.filter(key => finite(choice.effects && choice.effects[key]) !== 0).map(key => `<i class="impact-dot" aria-hidden="true" style="--stat-color:var(--${key});--size:${5 + Math.min(10, Math.abs(choice.effects[key]) * 0.5)}px"></i>`).join('')}</span></button>`).join('')}</div><div class="impact-legend" aria-hidden="true">${KEYS.map(key => `<span><i style="--stat-color:var(--${key})"></i>${STAT[key].name}</span>`).join('')}</div></section>`;
  }
  function resultHTML() {
    const last = state.last;
    const positive = last.gdpDelta >= 0;
    const nextLabel = state.pending === 'election' ? '선거 개표 보기' : state.pending ? '국정 결산 보기' : '다음 보고서';
    return `<section class="result-panel" aria-label="결정 결과"><p class="result-label">결재 완료 · ${text(last.label)}</p><p class="result-text" role="status">${text(last.result)}</p><p class="result-gdp">GDP <strong class="${positive ? 'up' : 'down'}">${positive ? '+' : '−'}${formatGDP(Math.abs(last.gdpDelta))} (${last.gdpPercent >= 0 ? '+' : ''}${last.gdpPercent.toFixed(2)}%)</strong></p><p class="result-growth">기본 성장 ${(last.growth * 100).toFixed(2)}%${last.adjustment ? ` · 정책 보정 ${last.adjustment > 0 ? '+' : ''}${(last.adjustment * 100).toFixed(2)}%` : ''} · 두 달 경과</p><button class="primary next-button" data-action="next">${nextLabel} <span aria-hidden="true">→</span></button></section>`;
  }
  function gameScreen() {
    const event = state.event;
    return `<section aria-label="집무실"><div class="game-topline"><span class="eyebrow">대통령 집무실 · 국정 브리핑</span><p>모든 결정에는 무게가 있습니다</p><button class="log-open" data-action="log">🖋️ 국정 기록 <span>${state.log.length}</span></button></div><div class="game-layout">${hud()}<div class="briefing-column"><article class="briefing-card" aria-labelledby="event-title"><div class="document-head"><span>대통령비서실 · 보고 문서</span><b>No. ${String(state.phase === 'result' ? state.turn : state.turn + 1).padStart(3, '0')}</b></div><div class="document-body"><div class="speaker-row"><span class="speaker-icon" aria-hidden="true">${text(event.icon || '📋')}</span><div><p class="speaker-name">${text(event.speaker || '비서실장')}</p><p class="speaker-role">${state.phase === 'result' ? '결정 사항 보고' : '대면 보고 · 검토 요청'}</p></div><span class="category-badge">${text(CATEGORIES[event.category] || event.category || '국정')}</span></div><h1 id="event-title">${text(event.title)}</h1><p class="event-text">${text(event.text)}</p><div class="document-footer"><span>${state.phase === 'result' ? '처리 완료' : '검토 후 아래에서 결재해 주세요'}</span><span class="sign-line">${text(currentCountry().title)} 귀하</span></div></div></article>${state.phase === 'result' ? resultHTML() : choicesHTML()}</div><aside class="log-panel" aria-label="국정 기록"><div class="log-header"><h2>국정 기록</h2><span>${state.log.length}건의 결정</span></div>${logHTML()}</aside></div><footer class="game-footer"><span>${state.turn} / 90턴 · 1턴 = 2개월</span><span>${state.phase === 'choice' ? '점이 클수록 영향도 큽니다. 방향은 선택 뒤에 공개됩니다.' : '다음 버튼 또는 Enter / Space로 계속'}</span></footer></section>`;
  }
  function electionScreen() {
    const { won, share } = state.election;
    return `<section class="election-screen"><p class="eyebrow">국민의 선택 · ${state.turn / 30}기 임기 종료</p><div class="ballot-icon" aria-hidden="true">🗳️</div><h1>${dateLabel(state.turn)} 대통령 선거</h1><p>지난 5년의 결정, 이제 국민이 답할 차례입니다.</p><div class="vote-card"><div class="vote-row"><div class="vote-label"><span>${text(currentCountry().flag)} 현직 ${text(currentCountry().title)}</span><b id="incumbent-vote" aria-label="득표율 ${share}%">0.0%</b></div><div class="vote-track"><div class="vote-fill" style="--vote:${share}%"></div></div></div><div class="vote-row"><div class="vote-label"><span>새로운 도전자</span><b id="opponent-vote" aria-label="득표율 ${(100 - share).toFixed(1)}%">0.0%</b></div><div class="vote-track"><div class="vote-fill opponent" style="--vote:${100 - share}%"></div></div></div><p class="vote-threshold">최종 개표 · 유효표 기준</p></div><div class="election-outcome"><h2>${won ? '재선 확정' : '정권 교체, 낙선'}</h2><p>${won ? '국민이 다시 한번 신뢰를 보냈습니다. 다음 5년을 시작합니다.' : '국민의 선택을 받아들이고, 마지막 국정 결산을 준비합니다.'}</p></div><button id="election-next" class="primary" data-action="next" disabled>${won ? `${state.turn / 30 + 1}기 집무 시작` : '국정 결산 보기'} <span aria-hidden="true">→</span></button><p class="keyboard-help">개표가 끝나면 <kbd>Enter</kbd> / <kbd>Space</kbd>로 계속</p></section>`;
  }
  function endingScreen() {
    const fallback = FALLBACK_ENDINGS[state.ending] || FALLBACK_ENDINGS.retired;
    const ending = { ...fallback, ...(window.ENDINGS && window.ENDINGS[state.ending] || {}) };
    const gradeLine = window.ENDINGS && window.ENDINGS.grades && window.ENDINGS.grades[state.grade] || FALLBACK_GRADES[state.grade];
    return `<section class="ending-screen"><div class="ending-hero"><p class="eyebrow">국정 운영 최종 보고서</p><div class="ending-icon" aria-hidden="true">${text(ending.icon)}</div><h1>${text(ending.title)}</h1><p>${text(ending.text)}</p>${state.last ? `<div class="last-result">마지막 결재 · ${text(state.last.label)}<br>${text(state.last.result)}</div>` : ''}</div><div class="ending-grid"><div class="summary-card"><div class="grade-row"><span class="grade-letter">${state.grade}</span><div class="grade-caption"><small>종합 국정 평가 · ${state.grade}등급</small><p>${text(gradeLine)}</p></div></div><div class="summary-numbers"><div class="summary-number"><span>재임 기간</span><strong>${yearsLabel(state.turn)}</strong></div><div class="summary-number"><span>세계 GDP 순위</span><strong>${state.startRank}위 → ${state.rank}위 ${rankChange()}</strong></div><div class="summary-number"><span>최종 국내총생산</span><strong>${formatGDP(state.gdp)}</strong></div><div class="summary-number"><span>취임 대비 GDP</span><strong class="${state.gdp >= state.startGDP ? 'up' : 'down'}">${state.gdp >= state.startGDP ? '+' : ''}${((state.gdp / state.startGDP - 1) * 100).toFixed(1)}%</strong></div></div>${statBars(state.stats)}</div><div class="legacy-card"><h2>역사에 남은 결정 ${Math.min(5, state.log.length)}가지</h2>${logHTML(state.log, true)}</div></div>${state.newBest ? '<p class="ending-best">✦ 새로운 최고 기록을 남겼습니다</p>' : ''}<div class="button-row ending-actions"><button class="primary" data-action="retry">다시 하기 <span aria-hidden="true">↻</span></button><button class="secondary" data-action="select">다른 나라로 <span aria-hidden="true">→</span></button></div></section>`;
  }
  function render() {
    if (electionTimer !== null) { clearTimeout(electionTimer); electionTimer = null; }
    root.innerHTML = view === 'title' ? titleScreen() : view === 'select' ? countryScreen() : state.phase === 'ending' ? endingScreen() : state.phase === 'election' ? electionScreen() : gameScreen();
    document.documentElement.dataset.screen = view === 'game' ? state.phase : view;
    const status = document.getElementById('save-status');
    status.textContent = view === 'game' ? state.phase === 'ending' ? '국정 기록 보관 완료' : saveAvailable ? '● 국정 자동 저장됨' : '현재 창에 임시 저장 중' : '집무실에 오신 것을 환영합니다';
    document.getElementById('sound-button').textContent = muted ? '🔇 효과음 켜기' : '🔊 효과음 끄기';
    if (view === 'game' && state.phase === 'election') animateElection();
    scrollForPhone();
  }
  // 폰(한 열 배치)에서는 페이지 스크롤: 새 사건이면 맨 위로, 결과가 나오면 결과 패널이 보이게
  let lastScrollKey = '';
  function scrollForPhone() {
    const key = view === 'game' ? `${state.phase}:${state.turn}` : view;
    if (key === lastScrollKey) return;
    lastScrollKey = key;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const panel = view === 'game' && state.phase === 'result' ? root.querySelector('.result-panel') : null;
    if (panel && window.matchMedia('(max-width: 899px)').matches) panel.scrollIntoView({ block: 'nearest', behavior });
    else if (!panel) window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function animateElection() {
    electionReady = false;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0 : 1600;
    const electionState = state.election;
    const update = progress => {
      if (view !== 'game' || state.phase !== 'election' || state.election !== electionState) return;
      const one = document.getElementById('incumbent-vote');
      const two = document.getElementById('opponent-vote');
      if (one) one.textContent = (electionState.share * progress).toFixed(1) + '%';
      if (two) two.textContent = ((100 - electionState.share) * progress).toFixed(1) + '%';
    };
    if (!duration) update(1);
    else {
      let began;
      const tick = now => {
        if (view !== 'game' || state.phase !== 'election' || state.election !== electionState) return;
        if (began === undefined) began = now;
        const progress = Math.min(1, (now - began) / duration);
        update(1 - Math.pow(1 - progress, 2));
        if (progress < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    }
    electionTimer = setTimeout(() => {
      if (view !== 'game' || state.phase !== 'election' || state.election !== electionState) return;
      update(1); electionReady = true;
      const button = document.getElementById('election-next');
      if (button) button.disabled = false;
    }, duration);
  }
  function closeDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog.open) dialog.close();
  }
  function focusMain() { root.focus({ preventScroll: true }); }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    switch (button.dataset.action) {
      case 'start': start(button.dataset.country); focusMain(); break;
      case 'choose': choose(Number(button.dataset.index)); focusMain(); break;
      case 'next': if (state.phase !== 'election' || electionReady) { next(); focusMain(); } break;
      case 'continue': if (continueGame()) focusMain(); break;
      case 'retry': start(state.countryId); focusMain(); break;
      case 'home': closeDialog('settings'); closeDialog('log-sheet'); view = 'title'; render(); focusMain(); break;
      case 'select': view = 'select'; render(); focusMain(); break;
      case 'settings': document.getElementById('settings').showModal(); break;
      case 'close-settings': closeDialog('settings'); break;
      case 'sound': muted = !muted; writeStorage(SOUND_KEY, String(muted)); document.getElementById('sound-button').textContent = muted ? '🔇 효과음 켜기' : '🔊 효과음 끄기'; if (!muted) beep('choice'); break;
      case 'log': document.getElementById('sheet-content').innerHTML = logHTML(); document.getElementById('log-sheet').showModal(); break;
      case 'close-log': closeDialog('log-sheet'); break;
    }
  });
  document.addEventListener('keydown', event => {
    if (view !== 'game' || !state || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.isComposing || document.getElementById('settings').open || document.getElementById('log-sheet').open) return;
    const tag = event.target && event.target.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || event.target && event.target.isContentEditable) return;
    if (/^[123]$/.test(event.key) && state.phase === 'choice') { event.preventDefault(); choose(Number(event.key) - 1); focusMain(); }
    else if ((event.key === 'Enter' || event.key === ' ' || event.code === 'Space') && (state.phase === 'result' || state.phase === 'election' && electionReady)) {
      // Let native button activation handle focused controls, preventing two turns.
      if (tag === 'BUTTON') return;
      event.preventDefault(); next(); focusMain();
    }
  });
  window.__game = {
    get state() { return state; }, get countries() { return countries; }, get events() { return events; },
    start, choose, next, continue: continueGame, eligible, pickEvent, rank, grade, formatGDP, substitute,
    get screen() { return view; }, get muted() { return muted; }
  };
  render();
})();
