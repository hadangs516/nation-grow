/* 나라 키우기 v2 — 엔진 (game.js)
 *
 * 구조
 *   1. TUNING          조정 가능한 숫자 전부
 *   2. 상수·유틸       난수(mulberry32), 조사, 서식, 저장소
 *   3. 데이터 정리     window.COUNTRIES / LOGS / DECISIONS / WORLD_EVENTS / ENDINGS → 안전한 형태
 *   4. 시뮬레이션 코어 DOM 없이 돈다 (node에서 require 가능)
 *   5. 화면 (UI)       브라우저에서만
 *   6. 디버그 API      window.__game
 *
 * 규칙은 SPEC.md 4장·6장을 따른다.
 */
(function (root) {
  'use strict';

  // ======================================================================
  // 1. TUNING
  // ======================================================================
  const TUNING = {
    DECISION_SCALE: 1.0,          // 결정(선택지·ongoing·followup) 효과 배율 (SPEC 6-3)

    // 시간
    startYear: 2027, startMonth: 1,
    monthMs: 3000,                // 1× 속도에서 한 달 길이(ms)
    speeds: [0, 1, 2, 4, 8],
    skipMonthMs: 70,              // "다음 결정까지" 진행 속도 (한 달 ms)
    maxMonthsPerFrame: 4,
    capMonths: 360,               // 최대 재임 30년 → cap 엔딩

    // 스탯 기본 흐름 (SPEC 6-2 ①)
    zeroLine: 0.5,                // 이 아래로 떨어지면(화면상 0) 그 스탯 엔딩
    lowStatLine: 20,              // 화면 경고 표시
    meanRevert: 0.004,            // (50 − s) × 0.004
    noise: 0.3,                   // 매달 ±0.3
    fatigue: 0.12,                // 두 번째 임기부터 민심 −0.12 × (임기 − 1)
    fatigueStepMonths: 60,        // party·life는 5년마다 1단계

    // 국정 기조 (SPEC 6-1). stats: 매달 스탯, growth: 연 성장률 %p, debt: 부채 %p/월, tech: 기술 축적/월
    focus: {
      growth:      { stats: { economy: 0.45, environment: -0.25 }, growth: 0.6, debt: 0.05 },
      welfare:     { stats: { approval: 0.45, economy: -0.1 }, debt: 0.15 },
      security:    { stats: { security: 0.45, diplomacy: -0.1, economy: -0.05 }, debt: 0.08 },
      diplomacy:   { stats: { diplomacy: 0.45, security: -0.05 } },
      environment: { stats: { environment: 0.45, economy: -0.15 } },
      tech:        { stats: { economy: 0.1 }, tech: 1 }
    },
    techDivisor: 60,              // 기술 보너스 = min(1.5, 기술/60) %p
    techMaxBonus: 1.5,
    tax: {
      low:    { stats: { approval: 0.2 }, debt: 0.25, growth: 0.3 },
      normal: {},
      high:   { stats: { approval: -0.25 }, debt: -0.25, growth: -0.3 }
    },
    alignPartner: { stats: { diplomacy: 0.1, economy: 0.05 } },
    alignBalance: { stats: { diplomacy: 0.05 } },

    // 성장률 (SPEC 6-2 ②)
    growthFromStat: { economy: 0.05, security: 0.01, diplomacy: 0.02 },
    lowEnvLine: 25, lowEnvGrowth: -0.5,
    growthClamp: 15,

    // 물가·실업 (SPEC 6-2 ③④)
    approachRate: 0.05,
    inflation: { base: 2.5, baseDeveloping: 5, debtLine: 90, debtFactor: 0.05, lowTax: 0.5, growthFactor: 0.3, min: -5, max: 80 },
    unemployment: { base: 5, baseDeveloping: 7, growthFactor: 0.6, econLine: 40, econFactor: 0.1, min: 0.5, max: 60 },
    inflationPain: { line: 4, factor: 0.04 },
    unemploymentPain: { line: 7, factor: 0.05 },
    debtPain: { line: 100, factor: 0.02 },   // 경제 −0.02 × (부채 − 100)/10
    debtMax: 400,

    // 로그 (SPEC 6-2 ⑤)
    logFirstChance: 0.85,
    logSecondChance: 0.35,
    logFocusMult: 3,
    logFilterMult: 2,
    logCooldown: 24,

    // 정례 기록 (SPEC 6-2 ⑥)
    routineQuarterEvery: 3,
    routinePollEvery: 2,
    routineYearEvery: 12,

    // 결정 (SPEC 6-2 ⑩)
    decisionGap: [3, 6],
    firstDecisionGap: [2, 4],
    decisionFocusMult: 2,
    decisionFilterMult: 2,
    decisionRepeatCooldown: 36,
    autoRandom: 0.25,             // 자동 결정에서 무작위로 고를 확률

    // 세계 사건 (SPEC 5-6)
    worldChance: 1 / 36,

    // 선거 (SPEC 4-1)
    election: { base: 20, approval: 0.5, economy: 0.12, noise: 6, winLine: 50, min: 3, max: 97, incumbency: 2.5 },  // incumbency: 이긴 임기마다 득표율 −
    partyLineStep: 2,             // 당 대회를 넘길 때마다 유임 기준 +2
    partyHoldLine: 35,
    electionManage: {
      crackdown: { vote: 6, effects: { diplomacy: -6, approval: -3 } },
      rig:       { vote: 15, effects: { diplomacy: -12, security: -4 } },
      fraudChance: 0.3,
      fraudDelay: [2, 8]
    },
    lifeUnrest: { line: 25, months: 6 },

    // 같은 날 취임한 지도자들
    peers: { count: 3, drift: 0.03, noise: 3.0, outLine: 12, retarget: 1 / 60 },

    // 점수 (SPEC 6-5)
    score: {
      growthCenter: 1, growthRange: 3, growthMax: 30,   // 성장률 차이(실제−기본)를 center 기준으로 ±range
      rankCenter: 2, rankRange: 10, rankMax: 20,
      apprLow: 20, apprHigh: 70, apprMax: 25,
      ending: { retired: 25, cap: 25, election_lost: 12, purged: 12 }
    },
    grades: [['S', 88], ['A', 74], ['B', 58], ['C', 42], ['D', 26]],   // 팀장 시뮬레이션(206개국×무작위/요령 플레이)으로 조정

    // 나라 뽑기 (SPEC 6-4)
    playedWeight: 0.35,
    lastWeight: 0.1,

    // 화면·저장
    logKeepState: 3000,
    logKeepDom: 400,
    logMoreStep: 200,
    saveThrottleMs: 900,
    electionAnimMs: 1500,
    historyKeep: 50,

    powers: ['USA', 'CHN', 'RUS', 'JPN', 'DEU', 'IND', 'GBR', 'FRA']
  };
  const T = TUNING;

  // ======================================================================
  // 2. 상수·유틸
  // ======================================================================
  const STATS = ['economy', 'approval', 'security', 'diplomacy', 'environment'];
  const STAT_NAME = { economy: '경제', approval: '민심', security: '안보', diplomacy: '외교', environment: '환경' };
  const STAT_ICON = { economy: '💰', approval: '❤️', security: '🛡️', diplomacy: '🤝', environment: '🌿' };
  const FOCUS_NAME = { growth: '성장', welfare: '복지', security: '안보', diplomacy: '외교', environment: '환경', tech: '기술·교육' };
  const TAX_NAME = { low: '감세', normal: '유지', high: '증세' };
  const GOV_TYPES = ['single', 'limited', 'parliament', 'open', 'party', 'life'];
  const WHEN_KEYS = STATS.concat(['debt', 'inflation', 'unemployment', 'growth']);
  const TONES = ['good', 'bad', 'neutral'];
  const POWER_NAME = { USA: '미국', CHN: '중국', RUS: '러시아', JPN: '일본', DEU: '독일', IND: '인도', GBR: '영국', FRA: '프랑스' };
  const SAVE_KEY = 'nation-grow-save-v2';
  const HISTORY_KEY = 'nation-grow-history-v2';

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const isNum = (v) => typeof v === 'number' && isFinite(v);
  const numOr = (v, d) => (isNum(v) ? v : d);
  const arr = (v) => (Array.isArray(v) ? v : []);
  const str = (v) => (typeof v === 'string' ? v : '');
  const strList = (v) => (typeof v === 'string' ? [v] : arr(v).filter((x) => typeof x === 'string' && x));
  const round1 = (v) => Math.round(v * 10) / 10;
  const lerpPts = (v, a, b, max) => clamp((v - a) / (b - a), 0, 1) * max;

  /** 현재 판 상태 (저장 대상) */
  let S = null;
  /** 현재 판 실행용 캐시 (저장하지 않음): 나라별로 미리 거른 로그·결정 풀 */
  let RT = null;

  // ---- 난수: mulberry32. 상태(S.rng)를 저장하므로 이어하기도 결정적이다.
  function rand() {
    let t = (S.rng = (S.rng + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const randInt = (a, b) => a + Math.floor(rand() * (b - a + 1));
  const pick = (list) => (list && list.length ? list[Math.floor(rand() * list.length)] : undefined);
  function weightedPick(list, wfn) {
    let total = 0;
    const ws = new Array(list.length);
    for (let i = 0; i < list.length; i++) {
      const w = Math.max(0, Number(wfn(list[i])) || 0);
      ws[i] = w; total += w;
    }
    if (!(total > 0)) return undefined;
    let r = rand() * total;
    for (let i = 0; i < list.length; i++) { r -= ws[i]; if (r < 0) return list[i]; }
    return list[list.length - 1];
  }

  // ---- 조사: 마지막 글자의 받침으로 고른다.
  function finalJong(word) {
    const w = String(word).replace(/\s*[([][^)\]]*[)\]]\s*$/, '').trim();
    const ch = w.charAt(w.length - 1);
    if (!ch) return 0;
    const code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28;
    const digit = { 0: 21, 1: 8, 3: 16, 6: 1, 7: 8, 8: 8 }; // 영·일·삼·육·칠·팔
    if (ch in digit) return digit[ch];
    return 0;
  }
  function josa(word, j) {
    const jong = finalJong(word);
    switch (j) {
      case '은': case '는': return jong ? '은' : '는';
      case '이': case '가': return jong ? '이' : '가';
      case '과': case '와': return jong ? '과' : '와';
      case '을': case '를': return jong ? '을' : '를';
      case '로': case '으로': return jong === 0 || jong === 8 ? '로' : '으로';
      default: return j || '';
    }
  }

  // ---- 서식
  const fmtInt = (n) => Math.round(n).toLocaleString('ko-KR');
  function fmtMoney(eok) {                         // 억 달러
    if (!isNum(eok)) return '-';
    if (Math.abs(eok) >= 10000) {
      const jo = eok / 10000;
      return (jo >= 100 ? fmtInt(jo) : jo.toFixed(jo >= 10 ? 1 : 2)) + '조 달러';
    }
    return fmtInt(eok) + '억 달러';
  }
  function fmtPop(man) {                           // 만 명
    if (!isNum(man)) return '-';
    if (man >= 10000) return (man / 10000).toFixed(2).replace(/\.?0+$/, '') + '억 명';
    if (man >= 1) return fmtInt(man) + '만 명';
    return fmtInt(man * 10000) + '명';
  }
  const perCapita = (gdp, pop) => (pop > 0 ? (gdp * 1e4) / pop : 0);   // 달러
  const fmtPerCapita = (gdp, pop) => fmtInt(perCapita(gdp, pop)) + '달러';
  function fmtDelta(v) {
    const r = round1(v);
    return (r > 0 ? '+' : r < 0 ? '−' : '±') + String(Math.abs(r));
  }
  function ymOf(month) {
    const t = (T.startMonth - 1) + month;
    return { y: T.startYear + Math.floor(t / 12), m: (t % 12) + 1 };
  }
  const dateDot = (m) => { const d = ymOf(m); return d.y + '.' + String(d.m).padStart(2, '0'); };
  const dateKo = (m) => { const d = ymOf(m); return d.y + '년 ' + d.m + '월'; };
  function fmtDur(months) {
    const y = Math.floor(months / 12), m = months % 12;
    if (!y && !m) return '0개월';
    return (y ? y + '년' : '') + (y && m ? ' ' : '') + (m ? m + '개월' : '');
  }
  const tenureText = (m) => (m <= 0 ? '재임 첫 달' : '재임 ' + fmtDur(m));

  // ---- 저장소 (막혀 있어도 게임은 돈다)
  const store = {
    get(k) { try { return root.localStorage ? root.localStorage.getItem(k) : null; } catch (e) { return null; } },
    set(k, v) { try { if (root.localStorage) root.localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { if (root.localStorage) root.localStorage.removeItem(k); } catch (e) { /* 무시 */ } }
  };
  function readHistory() {
    try {
      const h = JSON.parse(store.get(HISTORY_KEY) || '[]');
      return Array.isArray(h) ? h.filter((x) => x && typeof x.id === 'string') : [];
    } catch (e) { return []; }
  }
  function pushHistory(entry) {
    const h = readHistory();
    h.push(entry);
    store.set(HISTORY_KEY, JSON.stringify(h.slice(-T.historyKeep)));
  }

  // ======================================================================
  // 3. 데이터 정리
  // ======================================================================
  const DATA = {
    countries: [], byId: Object.create(null),
    logs: [], decisions: [], world: [], worldById: Object.create(null),
    endings: {}, grades: {}
  };

  const FALLBACK_ENDINGS = {
    economy: { title: '국가 부도', icon: '📉', text: '나라 곳간이 바닥났습니다. {leader}는 경제 파탄의 책임을 지고 물러났습니다.' },
    approval: { title: '민심이 떠나다', icon: '🕯️', text: '광장을 메운 사람들의 목소리를 더는 외면할 수 없었습니다. {leader}의 시대가 끝났습니다.' },
    security: { title: '무너진 질서', icon: '🪖', text: '치안과 국방이 무너졌습니다. 혼란 속에 {leader}는 {capital}을 떠났습니다.' },
    diplomacy: { title: '고립된 나라', icon: '🚫', text: '{country}는 세계에서 고립됐습니다. 책임을 진 {leader}는 자리에서 물러났습니다.' },
    environment: { title: '환경 재앙', icon: '☠️', text: '땅과 물과 공기가 견디지 못했습니다. {leader}는 재앙의 책임을 지고 물러났습니다.' },
    election_lost: { title: '낙선', icon: '🗳️', text: '국민은 다른 사람에게 {country}를 맡기기로 했습니다. {leader}는 결과를 받아들였습니다.' },
    purged: { title: '권력 투쟁에서 밀려나다', icon: '🚪', text: '당 대회가 끝났을 때, {leader}의 자리는 이미 다른 사람의 것이었습니다.' },
    retired: { title: '임기를 마치다', icon: '🎖️', text: '{leader}는 정해진 임기를 끝까지 마치고 {capital}의 집무실을 떠났습니다.' },
    cap: { title: '긴 집권의 끝', icon: '🌅', text: '30년이 흘렀습니다. {leader}는 후계자에게 자리를 넘기고 물러났습니다.' }
  };
  const FALLBACK_GRADES = {
    S: '역사에 남을 지도자였습니다.', A: '나라를 분명히 더 낫게 만들었습니다.', B: '믿음직한 재임이었습니다.',
    C: '좋은 날도 아쉬운 날도 있었습니다.', D: '아쉬움이 많이 남는 재임이었습니다.', F: '다시는 떠올리고 싶지 않은 재임이었습니다.'
  };

  function normEffects(fx, max) {
    const out = {};
    if (fx && typeof fx === 'object') {
      for (const k of STATS) {
        const v = fx[k];
        if (isNum(v) && v !== 0) out[k] = clamp(v, -max, max);
      }
    }
    return out;
  }
  function parseWhen(w) {
    const out = [];
    if (w && typeof w === 'object') {
      for (const k of Object.keys(w)) {
        if (WHEN_KEYS.indexOf(k) < 0) continue;
        const m = /^\s*([<>])\s*(-?\d+(?:\.\d+)?)\s*$/.exec(String(w[k]));
        if (m) out.push({ key: k, op: m[1], val: +m[2] });
      }
    }
    return out;
  }
  function scanPlaceholders(texts) {
    const found = {};
    const re = /\{(\w+)(?::[^}]*)?\}/g;
    for (const t of texts) {
      if (typeof t !== 'string') continue;
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(t))) found[m[1]] = true;
    }
    return found;
  }
  function normFilters(src, o) {
    o.tags = strList(src.tags); o.notTags = strList(src.notTags); o.regions = strList(src.regions); o.countries = strList(src.countries);
    o.gov = strList(src.gov); o.focus = strList(src.focus); o.tax = strList(src.tax);
    o.requires = strList(src.requires); o.excludes = strList(src.excludes);
    o.when = parseWhen(src.when);
    o.minMonth = isNum(src.minMonth) ? src.minMonth : null;
    o.maxMonth = isNum(src.maxMonth) ? src.maxMonth : null;
    o.world = typeof src.world === 'string' && src.world ? src.world : null;
    o.weight = isNum(src.weight) && src.weight >= 0 ? src.weight : 1;
    o.align = src.align === true;
    o.geo = !!(o.tags.length || o.regions.length || o.countries.length);
    o.filtered = o.geo || o.gov.length > 0 || !!o.world || o.when.length > 0 || o.requires.length > 0;
    return o;
  }

  function normCountry(c) {
    if (!c || typeof c !== 'object' || typeof c.id !== 'string' || !c.id) return null;
    const gdp = Number(c.gdp), pop = Number(c.pop);
    if (!(gdp > 0) || !(pop > 0)) return null;
    const name = str(c.name) || str(c.short) || c.id;
    const g = c.gov && typeof c.gov === 'object' ? c.gov : {};
    const type = GOV_TYPES.indexOf(g.type) >= 0 ? g.type : 'parliament';
    const term = type === 'life' ? 0 : (isNum(g.term) && g.term > 0 ? g.term : 5);
    let limit = isNum(g.limit) && g.limit > 0 ? Math.round(g.limit) : 0;
    if (type === 'single' && !limit) limit = 1;
    const stats = {};
    for (const k of STATS) {
      const v = c.stats && c.stats[k];
      stats[k] = isNum(v) ? clamp(v, 5, 95) : 50;
    }
    const names = strList(c.names);
    const rival = typeof c.rival === 'string' && c.rival && c.rival !== c.id ? c.rival : null;
    const neighbors = strList(c.neighbors).filter((id) => id !== c.id);
    const partners = strList(c.partners).filter((id) => id !== c.id);
    const tags = strList(c.tags);
    return {
      id: c.id, name, short: str(c.short) || name, flag: str(c.flag) || '🏳️',
      capital: str(c.capital) || name, cities: strList(c.cities), region: str(c.region),
      pop, popGrowth: clamp(numOr(c.popGrowth, 0), -10, 10), gdp,
      growth: clamp(numOr(c.growth, 2), -10, 15), debt: clamp(numOr(c.debt, 50), 0, T.debtMax),
      exports: strList(c.exports),
      partners, rival, neighbors,
      neighborPool: neighbors.filter((id) => id !== rival),                       // {neighbor}는 rival이 아닌 이웃만
      sovereign: tags.indexOf('territory') >= 0 && partners.length ? partners[0] : null, // 자치령의 본국 → {power}에서 뺌
      gov: { type, title: str(g.title) || '지도자', term, limit, how: str(g.how) },
      stats, tags, names: names.length ? names : ['이름 없는 지도자'],
      desc: str(c.desc), facts: strList(c.facts)
    };
  }

  function normLog(l) {
    if (!l || typeof l !== 'object' || typeof l.id !== 'string' || !str(l.text).trim()) return null;
    const o = {
      id: l.id, text: l.text, tone: TONES.indexOf(l.tone) >= 0 ? l.tone : 'neutral',
      effects: normEffects(l.effects, 5),
      gdp: isNum(l.gdp) ? clamp(l.gdp, -3, 3) : 0,
      debt: isNum(l.debt) ? clamp(l.debt, -5, 5) : 0,
      note: str(l.note)
    };
    normFilters(l, o);
    o.ph = scanPlaceholders([o.text, o.note]);
    return o;
  }

  function normChoice(ch) {
    if (!ch || typeof ch !== 'object' || !str(ch.label).trim()) return null;
    const o = {
      label: ch.label, result: str(ch.result),
      effects: normEffects(ch.effects, 30),
      gdp: isNum(ch.gdp) ? clamp(ch.gdp, -20, 20) : 0,
      debt: isNum(ch.debt) ? clamp(ch.debt, -30, 30) : 0,
      setFlags: strList(ch.setFlags), clearFlags: strList(ch.clearFlags),
      ongoing: null, followups: [], action: null
    };
    const og = ch.ongoing;
    if (og && typeof og === 'object' && isNum(og.months) && og.months >= 1) {
      o.ongoing = {
        months: Math.min(60, Math.round(og.months)),
        effects: normEffects(og.effects, 3),
        growth: isNum(og.growth) ? clamp(og.growth, -5, 5) : 0
      };
    }
    for (const f of arr(ch.followups)) {
      if (!f || !str(f.text).trim()) continue;
      o.followups.push({
        after: clamp(Math.round(numOr(f.after, 6)), 1, 60), text: f.text,
        tone: TONES.indexOf(f.tone) >= 0 ? f.tone : 'neutral',
        effects: normEffects(f.effects, 10),
        gdp: isNum(f.gdp) ? clamp(f.gdp, -5, 5) : 0,
        debt: isNum(f.debt) ? clamp(f.debt, -10, 10) : 0
      });
    }
    if (ch.action && typeof ch.action === 'object') o.action = ch.action;   // 엔진 내장 결정 전용
    return o;
  }

  function normDecision(d) {
    if (!d || typeof d !== 'object' || typeof d.id !== 'string' || !str(d.title).trim()) return null;
    const choices = arr(d.choices).map((c) => { try { return normChoice(c); } catch (e) { return null; } })
      .filter(Boolean).slice(0, 4);
    if (choices.length < 1) return null;
    const o = {
      id: d.id, category: str(d.category) || 'politics', speaker: str(d.speaker), icon: str(d.icon) || '📋',
      title: d.title, text: str(d.text), note: str(d.note), choices,
      priority: d.priority === true, repeatable: d.repeatable === true, builtin: d.builtin === true
    };
    normFilters(d, o);
    const texts = [o.title, o.text, o.note, o.speaker];
    for (const c of choices) { texts.push(c.label, c.result); for (const f of c.followups) texts.push(f.text); }
    o.ph = scanPlaceholders(texts);
    return o;
  }

  function normWorld(e) {
    if (!e || typeof e !== 'object' || typeof e.id !== 'string' || !str(e.title).trim()) return null;
    const tagGrowth = {};
    if (e.tagGrowth && typeof e.tagGrowth === 'object') {
      for (const k of Object.keys(e.tagGrowth)) if (isNum(e.tagGrowth[k])) tagGrowth[k] = clamp(e.tagGrowth[k], -10, 10);
    }
    return {
      id: e.id, title: e.title, text: str(e.text) || e.title,
      endText: str(e.endText) || e.title + '의 여파가 잦아들었습니다.',
      months: clamp(Math.round(numOr(e.months, 12)), 1, 120),
      growth: clamp(numOr(e.growth, 0), -10, 10),
      effects: normEffects(e.effects, 15), tagGrowth,
      minMonth: numOr(e.minMonth, 0),
      weight: isNum(e.weight) && e.weight >= 0 ? e.weight : 1
    };
  }

  function collect(list, norm, into, byId) {
    const seen = new Set();
    for (const raw of arr(list)) {
      let o = null;
      try { o = norm(raw); } catch (e) { o = null; }
      if (!o || seen.has(o.id)) continue;
      seen.add(o.id);
      into.push(o);
      if (byId) byId[o.id] = o;
    }
  }

  function loadData() {
    DATA.countries = []; DATA.byId = Object.create(null);
    DATA.logs = []; DATA.decisions = []; DATA.world = []; DATA.worldById = Object.create(null);
    collect(root.COUNTRIES, normCountry, DATA.countries, DATA.byId);
    collect(root.LOGS, normLog, DATA.logs, null);
    collect(root.DECISIONS, normDecision, DATA.decisions, null);
    collect(root.WORLD_EVENTS, normWorld, DATA.world, DATA.worldById);

    const src = root.ENDINGS && typeof root.ENDINGS === 'object' ? root.ENDINGS : {};
    DATA.endings = {};
    for (const k of Object.keys(FALLBACK_ENDINGS)) {
      const e = src[k];
      DATA.endings[k] = e && typeof e === 'object' && str(e.title) && str(e.text)
        ? { title: e.title, icon: str(e.icon) || FALLBACK_ENDINGS[k].icon, text: e.text,
            textByGov: e.textByGov && typeof e.textByGov === 'object' ? e.textByGov : {} }
        : Object.assign({ textByGov: {} }, FALLBACK_ENDINGS[k]);
    }
    const gr = src.grades && typeof src.grades === 'object' ? src.grades : {};
    DATA.grades = {};
    for (const g of ['S', 'A', 'B', 'C', 'D', 'F']) DATA.grades[g] = str(gr[g]) || FALLBACK_GRADES[g];
    return DATA;
  }

  // ---- 엔진 내장 결정 (선거 관리·부정선거 폭로·궁정 안의 불안)
  const EM = T.electionManage;
  const BUILTIN = {};
  [
    {
      id: 'eng_election_manage', builtin: true, category: 'politics', speaker: '선거대책본부장', icon: '🗳️',
      title: '선거 관리',
      text: '{title}님, 다음 달이 선거입니다. 이번 선거를 어떻게 치를지 정해 주십시오. 어떤 방식을 고르든 그 흔적은 남습니다.',
      choices: [
        { label: '공정하게 치른다', result: '선거관리위원회에 모든 절차를 맡겼습니다. 결과는 유권자의 몫입니다.' },
        { label: '언론과 야당을 단속한다', effects: EM.crackdown.effects, action: { vote: EM.crackdown.vote },
          result: '비판 언론 몇 곳이 문을 닫고 야당 집회가 막혔습니다. 해외 언론이 이를 크게 다뤘습니다.' },
        { label: '개표를 조작한다', effects: EM.rig.effects, action: { vote: EM.rig.vote, fraud: true },
          result: '개표 과정에 손을 대기로 했습니다. 아는 사람이 적을수록 좋다는 말만 오갔습니다.' }
      ]
    },
    {
      id: 'eng_fraud_exposed', builtin: true, category: 'crisis', speaker: '대변인', icon: '📰',
      title: '부정선거 폭로',
      text: '{title}님, 지난 선거의 개표 조작 정황이 담긴 내부 문건이 공개됐습니다. {capital} 거리에 시위대가 모이고 있습니다.',
      choices: [
        { label: '사과하고 관련자를 처벌한다', effects: { approval: -12, diplomacy: 3 },
          result: '대국민 사과문을 발표하고 관련자를 수사에 넘겼습니다. 신뢰는 크게 무너졌습니다.' },
        { label: '조작된 문건이라고 맞선다', effects: { approval: -18, security: 2, diplomacy: -4 },
          result: '정부는 문건이 가짜라고 주장했지만, 믿는 사람은 많지 않았습니다.' },
        { label: '시위를 강제로 해산한다', effects: { approval: -15, security: -5, diplomacy: -6 },
          result: '시위는 흩어졌지만 거리의 분노는 더 깊어졌습니다.' }
      ]
    },
    {
      id: 'eng_court_unrest', builtin: true, category: 'crisis', speaker: '경호실장', icon: '🏰',
      title: '궁정 안의 불안',
      text: '{title}님, 민심이 바닥을 친 지 반년이 넘었습니다. 측근들 사이에서도 수군거림이 들립니다. 이대로 두면 위험합니다.',
      choices: [
        { label: '강경하게 단속한다', effects: { security: -6, diplomacy: -8, approval: 4 },
          result: '불온한 움직임을 보인 측근들을 잡아들였습니다. 겉으로는 조용해졌습니다.' },
        { label: '개혁을 약속한다', effects: { economy: -5, approval: 10 },
          result: '세금 감면과 정치 개혁을 약속했습니다. 사람들은 반신반의하며 지켜봅니다.' },
        { label: '해외로 몸을 피한다', action: { end: 'approval' },
          result: '한밤중에 전용기가 이륙했습니다. 다음 날 아침, 집무실은 비어 있었습니다.' }
      ]
    }
  ].forEach((d) => {
    // 내장 결정은 effects가 비어 있어도 된다 → normDecision 대신 직접 정리
    const o = normDecision(Object.assign({}, d, {
      choices: d.choices.map((c) => Object.assign({ effects: {} }, c))
    }));
    if (o) BUILTIN[o.id] = o;
  });

  // ======================================================================
  // 4. 시뮬레이션 코어
  // ======================================================================
  const cname = (id) => {
    const c = DATA.byId[id];
    return c ? (c.short || c.name || id) : (POWER_NAME[id] || id);
  };

  /** 한 문장(또는 한 결정) 안에서 같은 치환자는 같은 값 */
  function makeResolver() {
    const bind = Object.create(null);
    const c = S.country;
    let failed = false;
    function value(key) {
      if (key in bind) return bind[key];
      let v;
      switch (key) {
        case 'country': v = c.name; break;
        case 'short': v = c.short || c.name; break;
        case 'capital': v = c.capital || c.name; break;
        case 'city': v = c.cities.length ? pick(c.cities) : (c.capital || c.short); break;
        case 'title': v = c.gov.title; break;
        case 'leader': v = S.leader; break;
        case 'export': v = c.exports.length ? pick(c.exports) : null; break;
        case 'ally':
          v = S.policy.align !== 'balance' ? cname(S.policy.align) : (c.partners.length ? cname(pick(c.partners)) : null);
          break;
        case 'partner': v = c.partners.length ? cname(pick(c.partners)) : null; break;
        case 'rival': v = c.rival && DATA.byId[c.rival] ? cname(c.rival) : null; break;
        case 'neighbor': v = c.neighborPool.length ? cname(pick(c.neighborPool)) : null; break;
        case 'power': {
          const l = T.powers.filter((p) => p !== c.id && p !== c.sovereign);
          v = l.length ? cname(pick(l)) : null;
          break;
        }
        default: return undefined;   // 모르는 치환자는 그대로 둔다
      }
      bind[key] = v;
      return v;
    }
    function res(s) {
      if (typeof s !== 'string' || !s) return '';
      return s.replace(/\{(\w+)(?::([^}]*))?\}/g, (m, key, j) => {
        const v = value(key);
        if (v === undefined) return m;
        if (v === null || v === '') { failed = true; return ''; }
        return j ? v + josa(v, j) : v;
      });
    }
    return { res, isFailed: () => failed };
  }

  /** 나라에 따라 고정되는 조건: tags/regions/countries/gov(각각 하나라도 맞으면) + 치환자 사용 가능 여부 */
  function staticMatch(e, c) {
    if (e.tags.length && !e.tags.some((t) => c.tags.indexOf(t) >= 0)) return false;
    if (e.notTags.length && e.notTags.some((t) => c.tags.indexOf(t) >= 0)) return false;
    if (e.regions.length && e.regions.indexOf(c.region) < 0) return false;
    if (e.countries.length && e.countries.indexOf(c.id) < 0) return false;
    if (e.gov.length && e.gov.indexOf(c.gov.type) < 0) return false;
    const ph = e.ph || {};
    if (ph.rival && !(c.rival && DATA.byId[c.rival])) return false;
    if ((ph.partner || ph.ally) && !c.partners.length) return false;
    if (ph.neighbor && !c.neighborPool.length) return false;
    if (ph.export && !c.exports.length) return false;
    return true;
  }
  function buildRuntime() {
    const c = S.country;
    RT = {
      logPool: DATA.logs.filter((l) => staticMatch(l, c)),
      decPool: DATA.decisions.filter((d) => staticMatch(d, c))
    };
  }

  const metric = (k) => (k in S.stats ? S.stats[k] : S[k]);
  /** 매달 바뀌는 조건 */
  function dynamicOk(e) {
    if (e.minMonth !== null && S.month < e.minMonth) return false;
    if (e.maxMonth !== null && S.month > e.maxMonth) return false;
    if (e.tax.length && e.tax.indexOf(S.policy.tax) < 0) return false;
    if (e.align && S.policy.align === 'balance') return false;
    if (e.world && (!S.world || S.world.id !== e.world)) return false;
    for (const f of e.requires) if (!S.flags[f]) return false;
    for (const f of e.excludes) if (S.flags[f]) return false;
    for (const w of e.when) {
      const v = metric(w.key);
      if (!isNum(v)) return false;
      if (w.op === '<' ? !(v < w.val) : !(v > w.val)) return false;
    }
    return true;
  }

  // ---- 적용 도우미
  function addStats(fx, mult) {
    const m = mult === undefined ? 1 : mult;
    const out = {};
    let any = false;
    if (fx) {
      for (const k of STATS) {
        const v = fx[k];
        if (!v) continue;
        const d = v * m;
        S.stats[k] = clamp(S.stats[k] + d, 0, 100);
        out[k] = Math.round(d * 100) / 100;
        any = true;
      }
    }
    return any ? out : undefined;
  }
  function applyGdpDebt(gdp, debt) {
    if (gdp) S.gdp = Math.max(1, S.gdp * (1 + gdp / 100));
    if (debt) S.debt = clamp(S.debt + debt, 0, T.debtMax);
  }
  function clampStats() { for (const k of STATS) S.stats[k] = clamp(S.stats[k], 0, 100); }
  function addLog(e) {
    e.id = ++S.logSeq;
    e.m = S.month;
    S.log.push(e);
    if (S.log.length > T.logKeepState) S.log.splice(0, S.log.length - T.logKeepState);
    return e;
  }
  function toneOfFx(fx) {
    if (!fx) return 'neutral';
    let s = 0;
    for (const k in fx) s += fx[k];
    return s > 0.5 ? 'good' : s < -0.5 ? 'bad' : 'neutral';
  }

  // ---- 임기
  function termInfo() {
    if (!S) return null;
    const g = S.country.gov, type = g.type;
    if (type === 'life') return { type, life: true };
    const termLen = Math.max(6, Math.round((g.term || 5) * 12));
    let limit = g.limit || 0;
    if (limit > 0 && S.flags.gov_amend && (type === 'single' || type === 'limited')) limit += 1;
    const end = S.term * termLen;
    return { type, termLen, limit, end, last: limit > 0 && S.term >= limit, left: Math.max(0, end - S.month) };
  }
  /** 의원내각제라도 직함이 총리·수상 같은 것일 때만 '총선·과반 의석' 표현을 쓴다 (지사·대통령 등은 '선거') */
  function isGeneralElection() {
    const g = S.country.gov;
    return g.type === 'parliament' && /총리|수상|내각/.test(g.title);
  }
  function nextEventLabel() {
    const ti = termInfo();
    if (!ti) return '';
    if (ti.life) return '종신 집권';
    const what = ti.last ? '퇴임' : ti.type === 'party' ? '다음 당 대회' : isGeneralElection() ? '다음 총선' : '다음 선거';
    return what + '까지 ' + fmtDur(ti.left);
  }
  function termRuleText(c) {
    const g = c.gov;
    const lim = g.limit > 0 ? ' · 최대 ' + g.limit + '번' : ' · 연임 제한 없음';
    switch (g.type) {
      case 'single': return g.term + '년 단임';
      case 'limited': return g.term + '년 · 최대 ' + (g.limit || 2) + '번';
      case 'parliament': return '총선 ' + g.term + '년마다' + lim;
      case 'open': return g.term + '년마다 선거' + lim;
      case 'party': return '당 대회 ' + g.term + '년마다';
      default: return '종신';
    }
  }
  function fatigueNow() {
    const type = S.country.gov.type;
    const level = type === 'party' || type === 'life' ? Math.floor(S.month / T.fatigueStepMonths) : S.term - 1;
    return T.fatigue * Math.max(0, level);
  }

  // ---- 국정 기조
  function policyEffect() {
    const out = { stats: {}, growth: 0, debt: 0, tech: 0 };
    const add = (p) => {
      if (!p) return;
      if (p.stats) for (const k in p.stats) out.stats[k] = (out.stats[k] || 0) + p.stats[k];
      out.growth += p.growth || 0; out.debt += p.debt || 0; out.tech += p.tech || 0;
    };
    add(T.focus[S.policy.focus]);
    add(T.tax[S.policy.tax]);
    add(S.policy.align === 'balance' ? T.alignBalance : T.alignPartner);
    return out;
  }
  const techBonus = () => Math.min(T.techMaxBonus, (S.tech || 0) / T.techDivisor);
  function worldGrowthFor(tags) {
    if (!S.world) return 0;
    const ev = DATA.worldById[S.world.id];
    if (!ev) return 0;
    let g = ev.growth;
    for (const t of tags) if (ev.tagGrowth[t]) g += ev.tagGrowth[t];
    return g;
  }

  /** 국정 기조 바꾸기. 반환: 기록에서 지운 항목 id 목록(같은 달에 같은 종류를 또 바꾸면 한 줄로 합침) */
  function setPolicy(p) {
    const removed = [];
    if (!S || !p || S.ended) return removed;
    const put = (kind, text) => {
      const last = S.log[S.log.length - 1];
      if (last && last.kind === 'policy' && last.pk === kind && last.m === S.month) {
        S.log.pop();
        removed.push(last.id);
      }
      addLog({ kind: 'policy', pk: kind, icon: '🧭', tone: 'neutral', t: text });
    };
    if (p.focus && FOCUS_NAME[p.focus] && p.focus !== S.policy.focus) {
      S.policy.focus = p.focus;
      const n = FOCUS_NAME[p.focus];
      put('focus', '국정 과제를 ' + n + josa(n, '로') + ' 바꿨습니다.');
    }
    if (p.tax && TAX_NAME[p.tax] && p.tax !== S.policy.tax) {
      S.policy.tax = p.tax;
      put('tax', { low: '세금을 낮추기로 했습니다.', normal: '세율을 지금 수준으로 유지하기로 했습니다.', high: '세금을 올리기로 했습니다.' }[p.tax]);
    }
    if (p.align && p.align !== S.policy.align &&
        (p.align === 'balance' || S.country.partners.indexOf(p.align) >= 0)) {
      S.policy.align = p.align;
      put('align', p.align === 'balance' ? '외교 노선을 균형으로 되돌렸습니다.'
        : '외교 노선을 ' + cname(p.align) + ' 중심으로 바꿨습니다.');
    }
    return removed;
  }

  function setAuto(on) {
    if (!S) return;
    const v = !!on;
    if (S.autoDecide === v) return;
    S.autoDecide = v;
    if (!S.ended) {
      addLog({ kind: 'system', icon: '🤖', tone: 'neutral',
        t: v ? '이제부터 결정을 참모진에게 맡기기로 했습니다.' : '결정을 다시 직접 내리기로 했습니다.' });
    }
    if (v && S.pendingDecision) choose(autoIndex(S.pendingDecision), true);
  }

  // ---- 새 판
  function drawCountry() {
    const hist = readHistory();
    const played = new Set(hist.map((h) => h.id));
    const last = hist.length ? hist[hist.length - 1].id : null;
    return weightedPick(DATA.countries, (c) => (c.id === last ? T.lastWeight : played.has(c.id) ? T.playedWeight : 1));
  }

  function newGame(opts) {
    opts = opts || {};
    if (!DATA.countries.length) return null;
    const seed = isNum(opts.seed) ? (opts.seed >>> 0) : ((Math.random() * 4294967296) >>> 0);
    S = { rng: seed };
    const c = (opts.countryId && DATA.byId[opts.countryId]) || drawCountry() || DATA.countries[0];
    const dev = c.tags.indexOf('developing') >= 0;
    const st = {
      v: 2, seed, rng: S.rng, started: false, countryId: c.id, country: c,
      leader: pick(c.names), month: 0, term: 1,
      stats: Object.assign({}, c.stats),
      gdp: c.gdp, growth: c.growth, debt: c.debt, pop: c.pop, tech: 0,
      inflation: (dev ? T.inflation.baseDeveloping : T.inflation.base) + Math.max(0, c.debt - T.inflation.debtLine) * T.inflation.debtFactor,
      unemployment: dev ? T.unemployment.baseDeveloping : T.unemployment.base,
      policy: { focus: 'growth', tax: 'normal', align: 'balance' },
      flags: {}, ongoing: [], followups: [], forced: [],
      logSeen: {}, decSeen: {},
      nextDecisionAt: 0, voteBonus: 0, manageTerm: 0, lowAppr: 0,
      world: null, lastWorld: null,
      wgdp: {}, rank: 1, startRank: 1, startGdp: c.gdp, yearGdp: c.gdp, yearRank: 1, lastPoll: null,
      qSum: 0, qN: 0, qGrowthSum: 0, qGrowthN: 0, quarters: [], apprSum: 0, apprN: 0,
      peers: [], log: [], logSeq: 0, decisionsMade: [], elections: [],
      pendingDecision: null, pendingElection: null, ended: null, grade: null, score: null,
      historySaved: false, autoDecide: false, speed: 1
    };
    S = st;
    S.nextDecisionAt = randInt(T.firstDecisionGap[0], T.firstDecisionGap[1]);
    for (const o of DATA.countries) S.wgdp[o.id] = o.gdp;
    S.rank = S.startRank = S.yearRank = computeRank();
    S.lastPoll = Math.round(S.stats.approval);

    const others = DATA.countries.filter((o) => o.id !== c.id);
    for (let i = 0; i < T.peers.count && others.length; i++) {
      const p = others.splice(Math.floor(rand() * others.length), 1)[0];
      const a = p.stats.approval;
      S.peers.push({ id: p.id, name: pick(p.names), title: p.gov.title, approval: a, start: a,
        target: clamp(a + randInt(-18, 8), 5, 90), out: null });
    }
    buildRuntime();
    addLog({ kind: 'system', icon: '🏛️', tone: 'neutral',
      t: S.leader + ' ' + c.gov.title + josa(c.gov.title, '이') + ' 취임했습니다. 첫 국정 과제는 성장입니다.' });
    return S;
  }

  function computeRank() {
    let r = 1;
    for (const o of DATA.countries) {
      if (o.id === S.country.id) continue;
      const g = S.wgdp[o.id];
      if ((isNum(g) ? g : o.gdp) > S.gdp) r++;
    }
    return r;
  }

  // ---- 한 달 진행 (SPEC 6-2 순서)
  function stepMonth() {
    if (!S || S.ended || S.pendingDecision || S.pendingElection) return false;
    const c = S.country, st = S.stats;
    S.month++;

    // ① 국정 기조, ongoing, 평균 회귀, 잡음, 집권 피로
    const pol = policyEffect();
    for (const k in pol.stats) st[k] += pol.stats[k];
    S.debt = clamp(S.debt + pol.debt, 0, T.debtMax);
    S.tech = (S.tech || 0) + pol.tech;
    let ongoingGrowth = 0;
    if (S.ongoing.length) {
      S.ongoing = S.ongoing.filter((o) => {
        for (const k in o.effects) st[k] += o.effects[k] * T.DECISION_SCALE;
        ongoingGrowth += o.growth || 0;
        o.left -= 1;
        return o.left > 0;
      });
    }
    for (const k of STATS) st[k] += (50 - st[k]) * T.meanRevert + (rand() * 2 - 1) * T.noise;
    st.approval -= fatigueNow();
    clampStats();

    // ② 성장률과 GDP
    const gf = T.growthFromStat;
    let g = c.growth + (st.economy - 50) * gf.economy + (st.security - 50) * gf.security + (st.diplomacy - 50) * gf.diplomacy
      + (st.environment < T.lowEnvLine ? T.lowEnvGrowth : 0)
      + pol.growth + techBonus() + worldGrowthFor(c.tags) + ongoingGrowth;
    S.growth = clamp(g, -T.growthClamp, T.growthClamp);
    S.gdp = Math.max(1, S.gdp * (1 + S.growth / 1200));
    S.pop = Math.max(0.01, S.pop * (1 + c.popGrowth / 1200));

    // ③ 물가·실업
    const dev = c.tags.indexOf('developing') >= 0;
    const gap = S.growth - c.growth;
    const I = T.inflation, U = T.unemployment;
    const infT = (dev ? I.baseDeveloping : I.base) + Math.max(0, S.debt - I.debtLine) * I.debtFactor
      + (S.policy.tax === 'low' ? I.lowTax : 0) + gap * I.growthFactor;
    const unT = (dev ? U.baseDeveloping : U.base) - gap * U.growthFactor
      + (st.economy < U.econLine ? (U.econLine - st.economy) * U.econFactor : 0);
    S.inflation = clamp(S.inflation + (infT - S.inflation) * T.approachRate, I.min, I.max);
    S.unemployment = clamp(S.unemployment + (unT - S.unemployment) * T.approachRate, U.min, U.max);

    // ④ 물가·실업·부채의 고통
    if (S.inflation > T.inflationPain.line) st.approval -= T.inflationPain.factor * (S.inflation - T.inflationPain.line);
    if (S.unemployment > T.unemploymentPain.line) st.approval -= T.unemploymentPain.factor * (S.unemployment - T.unemploymentPain.line);
    if (S.debt > T.debtPain.line) st.economy -= T.debtPain.factor * (S.debt - T.debtPain.line) / 10;
    clampStats();

    // ⑤ 예약된 followup, 그다음 무작위 로그
    runFollowups();
    if (rand() < T.logFirstChance) randomLog();
    if (rand() < T.logSecondChance) randomLog();

    // ⑥ 정례 기록 (+ 재임 지도용 지지율 기록)
    recordApproval();
    routineLogs();

    // ⑦ 다른 나라 GDP와 세계 순위
    worldEconomy();
    peersStep();

    // ⑧ 세계 사건
    worldEvents();

    // ⑨ 스탯 0 → 엔딩, 30년 → cap, 임기 끝 → 선거·당 대회·퇴임
    if (checkStatEnd()) return true;
    if (S.month >= T.capMonths) {
      addLog({ kind: 'system', icon: '🌅', tone: 'neutral', t: '재임 30년을 채웠습니다.' });
      endGame('cap');
      return true;
    }
    termCheck();
    if (S.ended) return true;

    // ⑩ 결정 타이머
    decisionStep();
    return true;
  }

  function runFollowups() {
    if (!S.followups.length) return;
    const due = [], rest = [];
    for (const f of S.followups) (f.at <= S.month ? due : rest).push(f);
    S.followups = rest;
    for (const f of due) {
      const fx = addStats(f.effects, T.DECISION_SCALE);
      applyGdpDebt(f.gdp, f.debt);
      addLog({ kind: 'followup', icon: '↪', tone: f.tone || 'neutral', t: f.text, fx,
        gdp: f.gdp || undefined, debt: f.debt || undefined });
    }
  }

  function randomLog() {
    const cands = [];
    for (const l of RT.logPool) {
      const seen = S.logSeen[l.id];
      if (seen !== undefined && S.month - seen < T.logCooldown) continue;
      if (!dynamicOk(l)) continue;
      cands.push(l);
    }
    for (let attempt = 0; attempt < 3 && cands.length; attempt++) {
      const l = weightedPick(cands, (x) => x.weight * (x.focus.indexOf(S.policy.focus) >= 0 ? T.logFocusMult : 1) * (x.geo ? T.logFilterMult : 1));
      if (!l) return;
      S.logSeen[l.id] = S.month;
      const r = makeResolver();
      const text = r.res(l.text), note = r.res(l.note);
      if (r.isFailed()) { cands.splice(cands.indexOf(l), 1); continue; }
      const fx = addStats(l.effects);
      applyGdpDebt(l.gdp, l.debt);
      addLog({ kind: 'log', tone: l.tone, t: text, fx, gdp: l.gdp || undefined, debt: l.debt || undefined, note: note || undefined });
      return;
    }
  }

  function recordApproval() {
    const a = S.stats.approval;
    S.apprSum += a; S.apprN++;
    S.qSum += a; S.qN++;
    S.qGrowthSum += S.growth; S.qGrowthN++;
  }

  function routineLogs() {
    const c = S.country;
    if (S.month % T.routineQuarterEvery === 0) {
      const avg = S.qGrowthN ? S.qGrowthSum / S.qGrowthN : S.growth;
      const d = ymOf(S.month - 1);
      const q = Math.floor((d.m - 1) / 3) + 1;
      addLog({ kind: 'routine', icon: '📊',
        tone: avg >= c.growth + 0.5 ? 'good' : avg < Math.min(0, c.growth - 1) ? 'bad' : 'neutral',
        t: d.y + '년 ' + q + '분기 성장률은 연율 ' + avg.toFixed(1) + '%였습니다.' });
      S.quarters.push(Math.round(S.qN ? S.qSum / S.qN : S.stats.approval));
      S.qSum = 0; S.qN = 0; S.qGrowthSum = 0; S.qGrowthN = 0;
    }
    if (S.month % T.routinePollEvery === 0) {
      const a = Math.round(S.stats.approval);
      const diff = a - (S.lastPoll === null ? a : S.lastPoll);
      const t = diff > 0 ? '여론조사 지지율이 ' + a + '%로 두 달 전보다 ' + diff + '%p 올랐습니다.'
        : diff < 0 ? '여론조사 지지율이 ' + a + '%로 두 달 전보다 ' + (-diff) + '%p 내렸습니다.'
        : '여론조사 지지율은 ' + a + '%로 두 달 전과 같았습니다.';
      addLog({ kind: 'routine', icon: '🗒️', tone: diff >= 2 ? 'good' : diff <= -2 ? 'bad' : 'neutral', t });
      S.lastPoll = a;
    }
    if (S.month % T.routineYearEvery === 0) {
      const y = ymOf(S.month - 1).y;
      const chg = (S.gdp / S.yearGdp - 1) * 100;
      const dr = S.yearRank - S.rank;
      const rankText = dr > 0 ? '세계 ' + S.rank + '위로 ' + dr + '계단 올랐습니다'
        : dr < 0 ? '세계 ' + S.rank + '위로 ' + (-dr) + '계단 내려갔습니다' : '세계 ' + S.rank + '위를 지켰습니다';
      addLog({ kind: 'routine', icon: '📅', tone: chg > 0 && dr >= 0 ? 'good' : chg < 0 || dr < 0 ? 'bad' : 'neutral',
        t: y + '년 결산: GDP는 ' + fmtMoney(S.gdp) + '(' + fmtDelta(chg) + '%)였고, ' + rankText + '.' });
      S.yearGdp = S.gdp; S.yearRank = S.rank;
    }
  }

  function worldEconomy() {
    const ev = S.world ? DATA.worldById[S.world.id] : null;
    for (const o of DATA.countries) {
      if (o.id === S.country.id) continue;
      if (!isNum(S.wgdp[o.id])) S.wgdp[o.id] = o.gdp;
      let g = o.growth;
      if (ev) { g += ev.growth; for (const t of o.tags) if (ev.tagGrowth[t]) g += ev.tagGrowth[t]; }
      S.wgdp[o.id] *= 1 + clamp(g, -T.growthClamp, T.growthClamp) / 1200;
    }
    S.rank = computeRank();
  }

  function peersStep() {
    const P = T.peers;
    for (const p of S.peers) {
      if (p.out !== null) continue;
      if (rand() < P.retarget) p.target = clamp(p.target + randInt(-12, 10), 5, 90);
      p.approval = clamp(p.approval + (p.target - p.approval) * P.drift + (rand() * 2 - 1) * P.noise, 0, 100);
      if (p.approval < P.outLine) {
        p.out = S.month;
        const n = cname(p.id);
        addLog({ kind: 'peer', icon: '📰', tone: 'neutral',
          t: '같은 날 취임했던 ' + n + '의 ' + p.title + ' ' + p.name + josa(p.name, '이') + ' 자리에서 물러났습니다.' });
      }
    }
  }

  function worldEvents() {
    if (S.world) {
      S.world.left -= 1;
      if (S.world.left <= 0) {
        const ev = DATA.worldById[S.world.id];
        const r = makeResolver();
        addLog({ kind: 'world', tone: 'neutral', t: r.res(ev ? ev.endText : '세계 정세가 진정됐습니다.') });
        S.lastWorld = S.world.id;
        S.world = null;
      }
      return;
    }
    if (!DATA.world.length || rand() >= T.worldChance) return;
    const cands = DATA.world.filter((e) => S.month >= e.minMonth && e.id !== S.lastWorld);
    const ev = weightedPick(cands, (e) => e.weight);
    if (!ev) return;
    S.world = { id: ev.id, left: ev.months, start: S.month };
    const fx = addStats(ev.effects);
    const r = makeResolver();
    addLog({ kind: 'world', tone: ev.growth < 0 ? 'bad' : ev.growth > 0 ? 'good' : 'neutral', t: r.res(ev.text), fx, title: ev.title });
  }

  function checkStatEnd() {
    if (S.ended) return true;
    let worst = null;
    for (const k of STATS) {
      if (S.stats[k] < T.zeroLine && (worst === null || S.stats[k] < S.stats[worst])) worst = k;
    }
    if (!worst) return false;
    S.stats[worst] = 0;
    addLog({ kind: 'system', icon: STAT_ICON[worst], tone: 'bad', t: STAT_NAME[worst] + ' 지수가 바닥났습니다.' });
    endGame(worst);
    return true;
  }

  function termCheck() {
    const ti = termInfo();
    if (ti.life) {
      // 종신: 민심 20 미만이 6개월 이어지면 '궁정 안의 불안'
      if (S.stats.approval < T.lifeUnrest.line) S.lowAppr++; else S.lowAppr = 0;
      if (S.lowAppr >= T.lifeUnrest.months) {
        S.lowAppr = 0;
        if (!S.forced.some((f) => f.id === 'eng_court_unrest')) S.forced.push({ id: 'eng_court_unrest', at: S.month });
      }
      return;
    }
    // 선거형 권위주의: 선거 한 달 전 '선거 관리'
    if (ti.type === 'open' && !ti.last && S.month === ti.end - 1 && S.manageTerm !== S.term) {
      S.manageTerm = S.term;
      S.forced.push({ id: 'eng_election_manage', at: S.month });
    }
    if (S.month < ti.end) return;
    if (ti.last) {
      addLog({ kind: 'system', icon: '🎖️', tone: 'good', t: '헌법이 정한 임기를 모두 마쳤습니다.' });
      endGame('retired');
      return;
    }
    if (ti.type === 'party') {
      const hold = (S.stats.approval + S.stats.security) / 2;
      const line = T.partyHoldLine + (S.term - 1) * T.partyLineStep;
      const won = hold >= line;
      S.pendingElection = { kind: 'congress', value: round1(hold), line, won, month: S.month };
      S.elections.push({ m: S.month, kind: 'congress', value: round1(hold), won });
      if (won) {
        S.term++;
        addLog({ kind: 'election', icon: '🏛️', tone: 'good', t: '당 대회가 ' + S.leader + josa(S.leader, '을') + ' 유임시켰습니다. 장악력은 ' + Math.round(hold) + '이었습니다.' });
      } else {
        addLog({ kind: 'election', icon: '🏛️', tone: 'bad', t: '당 대회에서 장악력이 ' + Math.round(hold) + '에 그쳐 자리를 지키지 못했습니다.' });
        endGame('purged');
      }
      return;
    }
    const E = T.election;
    const share = clamp(E.base + S.stats.approval * E.approval + S.stats.economy * E.economy
      + (rand() * 2 - 1) * E.noise + (S.voteBonus || 0) - (S.term - 1) * E.incumbency, E.min, E.max);
    const won = share > E.winLine;
    const kind = isGeneralElection() ? 'general' : 'election';
    S.voteBonus = 0;
    S.pendingElection = { kind, value: round1(share), line: E.winLine, won, month: S.month };
    S.elections.push({ m: S.month, kind, value: round1(share), won });
    if (won) {
      S.term++;
      addLog({ kind: 'election', icon: '🗳️', tone: 'good',
        t: kind === 'general'
          ? '총선에서 과반 의석을 지켰습니다(득표율 ' + round1(share) + '%). ' + S.term + '번째 임기를 시작합니다.'
          : '선거에서 득표율 ' + round1(share) + '%로 이겼습니다. ' + S.term + '번째 임기를 시작합니다.' });
    } else {
      addLog({ kind: 'election', icon: '🗳️', tone: 'bad',
        t: kind === 'general' ? '총선에서 과반 의석을 잃었습니다(득표율 ' + round1(share) + '%).'
          : '선거에서 득표율 ' + round1(share) + '%에 그쳐 졌습니다.' });
      endGame('election_lost');
    }
  }

  // ---- 결정
  function decisionAvailable(d) {
    const seen = S.decSeen[d.id];
    if (seen !== undefined && (!d.repeatable || S.month - seen < T.decisionRepeatCooldown)) return false;
    return dynamicOk(d);
  }
  function pickDecision(tried) {
    const avail = [];
    for (const d of RT.decPool) if (!tried.has(d.id) && decisionAvailable(d)) avail.push(d);
    const pri = avail.filter((d) => d.priority);
    const list = pri.length ? pri : avail;
    return weightedPick(list, (d) => d.weight * (d.focus.indexOf(S.policy.focus) >= 0 ? T.decisionFocusMult : 1)
      * (d.filtered ? T.decisionFilterMult : 1));
  }
  function decisionStep() {
    if (S.pendingDecision || S.pendingElection || S.ended) return;
    for (let i = 0; i < S.forced.length; i++) {
      if (S.forced[i].at > S.month) continue;
      const f = S.forced.splice(i, 1)[0];
      i--;
      const d = BUILTIN[f.id];
      if (d && presentDecision(d)) return;
    }
    if (S.month < S.nextDecisionAt) return;
    const tried = new Set();
    for (let a = 0; a < 6; a++) {
      const d = pickDecision(tried);
      if (!d) break;
      if (presentDecision(d)) return;
      tried.add(d.id);
    }
    S.nextDecisionAt = S.month + 1;   // 고를 게 없으면 다음 달에 다시 본다
  }
  /** 결정을 띄운다. 문장은 이 순간 한 번에 치환해 저장한다(이어하기에서도 같은 문장). */
  function presentDecision(d) {
    S.decSeen[d.id] = S.month;
    const r = makeResolver();
    const pd = {
      id: d.id, builtin: !!d.builtin, icon: d.icon, category: d.category, month: S.month,
      speaker: r.res(d.speaker), title: r.res(d.title), text: r.res(d.text), note: r.res(d.note),
      choices: d.choices.map((c) => ({
        label: r.res(c.label), result: r.res(c.result),
        effects: c.effects, gdp: c.gdp, debt: c.debt, setFlags: c.setFlags, clearFlags: c.clearFlags,
        ongoing: c.ongoing, action: c.action || null,
        followups: c.followups.map((f) => ({ after: f.after, text: r.res(f.text), tone: f.tone, effects: f.effects, gdp: f.gdp, debt: f.debt }))
      }))
    };
    if (r.isFailed()) return false;
    S.pendingDecision = pd;
    if (S.autoDecide) choose(autoIndex(pd), true);
    return true;
  }
  /** 자동 결정: 지금 가장 낮은 스탯을 가장 많이 올리는 선택지. 25%는 무작위. 게임을 끝내는 선택지는 피한다. */
  function autoIndex(d) {
    const ok = [];
    d.choices.forEach((c, i) => { if (!(c.action && c.action.end)) ok.push(i); });
    if (!ok.length) return 0;
    if (rand() < T.autoRandom) return pick(ok);
    let low = STATS[0];
    for (const k of STATS) if (S.stats[k] < S.stats[low]) low = k;
    let best = ok[0], bestScore = -Infinity;
    for (const i of ok) {
      const c = d.choices[i], fx = c.effects || {};
      let sc = (fx[low] || 0) * 10;
      for (const k in fx) sc += fx[k];
      if (c.ongoing) sc += ((c.ongoing.effects || {})[low] || 0) * c.ongoing.months * 3;
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    return best;
  }
  function choose(i, auto) {
    const d = S && S.pendingDecision;
    if (!d || S.ended) return false;
    const ch = d.choices[i];
    if (!ch) return false;
    S.pendingDecision = null;
    const fx = addStats(ch.effects, T.DECISION_SCALE);
    applyGdpDebt(ch.gdp, ch.debt);
    for (const f of ch.setFlags || []) S.flags[f] = true;
    for (const f of ch.clearFlags || []) delete S.flags[f];
    if (ch.ongoing && ch.ongoing.months > 0) {
      S.ongoing.push({ left: ch.ongoing.months, effects: ch.ongoing.effects || {}, growth: ch.ongoing.growth || 0, src: d.id });
    }
    for (const f of ch.followups || []) {
      S.followups.push({ at: S.month + f.after, text: f.text, tone: f.tone, effects: f.effects, gdp: f.gdp, debt: f.debt });
    }
    addLog({ kind: 'decision', icon: d.icon, title: d.title, label: ch.label, t: ch.result, fx,
      gdp: ch.gdp || undefined, debt: ch.debt || undefined, auto: !!auto, tone: toneOfFx(fx) });
    S.decisionsMade.push({ m: S.month, title: d.title, label: ch.label, auto: !!auto, icon: d.icon });
    S.nextDecisionAt = S.month + randInt(T.decisionGap[0], T.decisionGap[1]);
    const a = ch.action;
    if (a) {
      if (isNum(a.vote)) S.voteBonus = (S.voteBonus || 0) + a.vote;
      if (a.fraud && rand() < EM.fraudChance) S.forced.push({ id: 'eng_fraud_exposed', at: S.month + randInt(EM.fraudDelay[0], EM.fraudDelay[1]) });
      if (typeof a.end === 'string') { endGame(a.end); return true; }
    }
    checkStatEnd();
    return true;
  }
  function ackElection() { if (S) S.pendingElection = null; }

  // ---- 엔딩과 점수
  function computeScore(key) {
    const P = T.score;
    const months = Math.max(1, S.month), yrs = months / 12;
    const ratio = S.gdp / S.startGdp;
    const annual = ratio > 0 ? (Math.pow(ratio, 1 / yrs) - 1) * 100 : -100;
    const growthDiff = annual - S.country.growth;
    const rankDiff = S.startRank - S.rank;
    const avgAppr = S.apprN ? S.apprSum / S.apprN : S.stats.approval;
    const parts = {
      growth: Math.round(lerpPts(growthDiff - P.growthCenter, -P.growthRange, P.growthRange, P.growthMax)),
      rank: S.rank === 1 ? P.rankMax : Math.round(lerpPts(rankDiff - Math.min(P.rankCenter, S.startRank - 1), -P.rankRange, P.rankRange, P.rankMax)),  // 1위는 더 오를 곳이 없으니 만점
      approval: Math.round(lerpPts(avgAppr, P.apprLow, P.apprHigh, P.apprMax)),
      ending: P.ending[key] || 0
    };
    const total = parts.growth + parts.rank + parts.approval + parts.ending;
    let grade = 'F';
    for (const g of T.grades) if (total >= g[1]) { grade = g[0]; break; }
    return { total, grade, parts, annual: round1(annual), growthDiff: round1(growthDiff), rankDiff, avgApproval: round1(avgAppr) };
  }
  function endGame(key) {
    if (S.ended) return;
    if (S.qN > 0) { S.quarters.push(Math.round(S.qSum / S.qN)); S.qSum = 0; S.qN = 0; }
    S.ended = key;
    S.pendingDecision = null;
    const sc = computeScore(key);
    S.score = sc;
    S.grade = sc.grade;
    if (!S.historySaved) {
      S.historySaved = true;
      pushHistory({ id: S.country.id, ending: key, grade: sc.grade, months: S.month, date: new Date().toISOString().slice(0, 10) });
    }
    store.del(SAVE_KEY);
  }
  function endingInfo() {
    if (!S || !S.ended) return null;
    const e = DATA.endings[S.ended] || FALLBACK_ENDINGS.retired;
    const raw = (e.textByGov && str(e.textByGov[S.country.gov.type])) || e.text;
    const r = makeResolver();
    return { key: S.ended, title: e.title, icon: e.icon, text: r.res(raw), gradeText: r.res(DATA.grades[S.grade] || '') };
  }

  // ---- 저장·불러오기
  function serialize() { return JSON.stringify(S, (k, v) => (k === 'country' ? undefined : v)); }
  function save() {
    if (!S || S.ended || !S.started) return false;
    return store.set(SAVE_KEY, serialize());
  }
  function hasSave() {
    const raw = store.get(SAVE_KEY);
    if (!raw) return null;
    try {
      const o = JSON.parse(raw);
      if (!o || o.v !== 2 || !DATA.byId[o.countryId] || o.ended) return null;
      return { country: DATA.byId[o.countryId], month: o.month | 0, leader: o.leader };
    } catch (e) { return null; }
  }
  function load() {
    const raw = store.get(SAVE_KEY);
    if (!raw) return false;
    let o;
    try { o = JSON.parse(raw); } catch (e) { return false; }
    if (!o || o.v !== 2 || !DATA.byId[o.countryId] || o.ended) return false;
    const defaults = {
      flags: {}, ongoing: [], followups: [], forced: [], logSeen: {}, decSeen: {}, wgdp: {}, quarters: [],
      peers: [], log: [], decisionsMade: [], elections: [], policy: { focus: 'growth', tax: 'normal', align: 'balance' },
      pendingDecision: null, pendingElection: null, ended: null, tech: 0, voteBonus: 0, logSeq: 0, speed: 1
    };
    for (const k in defaults) if (o[k] === undefined) o[k] = defaults[k];
    o.country = DATA.byId[o.countryId];
    for (const k of STATS) if (!isNum(o.stats && o.stats[k])) { o.stats = o.stats || {}; o.stats[k] = 50; }
    if (o.policy.align !== 'balance' && o.country.partners.indexOf(o.policy.align) < 0) o.policy.align = 'balance';
    o.started = true;
    S = o;
    buildRuntime();
    return true;
  }
  function discardSave() { store.del(SAVE_KEY); }

  /** n달을 즉시 진행. 자동 결정이 켜져 있으면 결정도 알아서 고른다. 선거 결과 창은 바로 넘긴다. */
  function tick(n) {
    n = Math.max(1, Math.floor(n || 1));
    for (let i = 0; i < n && S && !S.ended; i++) {
      if (S.pendingElection) S.pendingElection = null;
      if (S.pendingDecision) {
        if (S.autoDecide) choose(autoIndex(S.pendingDecision), true);
        else break;
        if (S.ended) break;
      }
      stepMonth();
    }
    if (S && S.pendingElection) S.pendingElection = null;
    return S ? S.month : 0;
  }

  loadData();

  const Core = {
    TUNING, DATA, STATS, STAT_NAME, STAT_ICON, FOCUS_NAME, TAX_NAME, BUILTIN,
    get state() { return S; },
    loadData, newGame, step: stepMonth, tick, choose, autoIndex, setPolicy, setAuto, ackElection,
    termInfo, nextEventLabel, termRuleText, endingInfo, computeScore, policyEffect, techBonus,
    save, load, hasSave, discardSave, readHistory, serialize,
    josa, cname, fmtMoney, fmtPop, fmtPerCapita, perCapita, fmtDur, dateDot, dateKo, tenureText,
    resolve: (s) => makeResolver().res(s)
  };
  if (typeof module === 'object' && module && module.exports) module.exports = Core;

  // ======================================================================
  // 5. 화면 (브라우저에서만)
  // ======================================================================
  if (typeof document === 'undefined' || !root.document) return;
  const doc = document;

  const esc = (s) => String(s === undefined || s === null ? '' : s)
    .replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, el) => (el || doc).querySelector(sel);
  const reduceMotion = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const UI = {
    screen: 'title', els: {}, progress: 0, lastTs: 0,
    skipping: false, skipPrev: 1, lastSpeed: 1,
    lastSave: 0, dirty: false, renderedSeq: 0, elShown: null, elReady: false,
    mapCount: -1, gamesStarted: 0
  };

  function params() {
    try { return new URLSearchParams(root.location ? root.location.search : ''); } catch (e) { return { get: () => null }; }
  }
  const P = params();
  const urlSeed = P.get('seed') !== null && P.get('seed') !== '' && isFinite(+P.get('seed')) ? (+P.get('seed') >>> 0) : null;
  const urlCountry = P.get('country') ? String(P.get('country')).toUpperCase() : null;

  function openDlg(d) {
    if (!d) return;
    if (typeof d.showModal === 'function') { if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } } }
    else d.setAttribute('open', '');
  }
  function closeDlg(d) {
    if (!d || !d.open) return;
    if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
  }

  // ---- 뼈대
  function buildSkeleton() {
    const body = doc.body;
    const top = doc.createElement('header');
    top.id = 'topbar'; top.className = 'topbar'; top.hidden = true;
    top.innerHTML =
      '<div class="tb-inner">' +
        '<div class="tb-main">' +
          '<div class="tb-nation"><span class="tb-flag" id="tbFlag"></span><span class="tb-short" id="tbShort"></span></div>' +
          '<div class="tb-time"><strong id="tbTenure"></strong><span id="tbDate"></span></div>' +
          '<div class="tb-next" id="tbNext"></div>' +
        '</div>' +
        '<div class="tb-controls" role="toolbar" aria-label="시간 흐름">' +
          '<button type="button" class="spd" data-speed="0" aria-pressed="false">⏸ 멈춤</button>' +
          '<button type="button" class="spd" data-speed="1" aria-pressed="false">1×</button>' +
          '<button type="button" class="spd" data-speed="2" aria-pressed="false">2×</button>' +
          '<button type="button" class="spd" data-speed="4" aria-pressed="false">4×</button>' +
          '<button type="button" class="spd" data-speed="8" aria-pressed="false">8×</button>' +
          '<button type="button" class="spd spd-skip" data-speed="skip" aria-pressed="false">다음 결정까지 »</button>' +
          '<button type="button" class="tb-auto" id="tbAuto" aria-pressed="false">자동 결정 <b>끔</b></button>' +
          '<button type="button" class="tb-exit" id="tbExit" title="저장하고 처음 화면으로">나가기</button>' +
        '</div>' +
      '</div>' +
      '<div class="tb-progress" aria-hidden="true"><i id="tbBar"></i></div>';
    body.insertBefore(top, body.firstChild);

    let app = $('#app');
    if (!app) { app = doc.createElement('main'); app.id = 'app'; body.appendChild(app); }
    app.tabIndex = -1;

    const dec = doc.createElement('dialog');
    dec.id = 'decisionDialog'; dec.className = 'decision';
    dec.setAttribute('aria-labelledby', 'decTitle');
    dec.innerHTML =
      '<div class="dec-head"><div><span class="dec-kicker">결정의 순간</span><span class="dec-date" id="decDate"></span></div>' +
      '<button type="button" class="dec-stow" id="decStow">내려 두기 ▼</button></div>' +
      '<div class="dec-body">' +
        '<div class="dec-who"><span class="dec-icon" id="decIcon"></span><span id="decSpeaker"></span></div>' +
        '<h2 id="decTitle" tabindex="-1"></h2>' +
        '<p class="dec-text" id="decText"></p>' +
        '<p class="dec-note" id="decNote"></p>' +
        '<ol class="dec-choices" id="decChoices"></ol>' +
        '<div class="dec-foot"><span class="dec-keys">키보드 1~4로 고를 수 있습니다</span>' +
        '<button type="button" class="dec-auto" id="decAuto">이제부터 자동으로 맡기기</button></div>' +
      '</div>';
    body.appendChild(dec);

    const el = doc.createElement('dialog');
    el.id = 'electionDialog'; el.className = 'election';
    el.setAttribute('aria-labelledby', 'elTitle');
    el.innerHTML =
      '<p class="el-kicker" id="elKicker"></p>' +
      '<h2 id="elTitle"></h2>' +
      '<div class="el-meter"><div class="el-row"><span id="elLabel"></span><b id="elValue">0</b></div>' +
      '<div class="el-track"><i id="elFill"></i><span class="el-line" id="elLine"></span></div>' +
      '<p class="el-scale" id="elScale"></p></div>' +
      '<p class="el-result" id="elResult" hidden></p>' +
      '<button type="button" class="btn primary el-go" id="elGo" hidden></button>';
    body.appendChild(el);

    const pill = doc.createElement('button');
    pill.type = 'button'; pill.id = 'pendingPill'; pill.className = 'pending-pill'; pill.hidden = true;
    pill.textContent = '결정 대기 중 ▲';
    body.appendChild(pill);

    UI.els.top = top; UI.els.app = app; UI.els.dec = dec; UI.els.el = el; UI.els.pill = pill;
    UI.els.tbFlag = $('#tbFlag'); UI.els.tbShort = $('#tbShort'); UI.els.tbTenure = $('#tbTenure');
    UI.els.tbDate = $('#tbDate'); UI.els.tbNext = $('#tbNext'); UI.els.tbBar = $('#tbBar'); UI.els.tbAuto = $('#tbAuto');

    top.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.speed !== undefined) setSpeed(b.dataset.speed === 'skip' ? 'skip' : +b.dataset.speed);
      else if (b.id === 'tbAuto') uiSetAuto(!(S && S.autoDecide));
      else if (b.id === 'tbExit') { flushSave(); showTitle(); }
    });
    $('#decStow').addEventListener('click', stowDecision);
    $('#decAuto').addEventListener('click', () => uiSetAuto(true));
    $('#decChoices').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-i]');
      if (b) uiChoose(+b.dataset.i);
    });
    dec.addEventListener('cancel', (e) => { e.preventDefault(); stowDecision(); });
    dec.addEventListener('close', () => { if (S && S.pendingDecision && UI.screen === 'office') pill.hidden = false; });
    pill.addEventListener('click', openDecision);
    el.addEventListener('cancel', (e) => { e.preventDefault(); if (UI.elReady) finishElection(); });
    el.addEventListener('close', () => { if (S && S.pendingElection) finishElection(); });
    $('#elGo').addEventListener('click', finishElection);

    doc.addEventListener('keydown', onKey);
    doc.addEventListener('keyup', (e) => { if (isSpaceForPause(e)) e.preventDefault(); });
    root.addEventListener('pagehide', flushSave);
    doc.addEventListener('visibilitychange', () => { if (doc.visibilityState === 'hidden') flushSave(); });
  }

  function isSpaceForPause(e) {
    if (UI.screen !== 'office' || !(e.code === 'Space' || e.key === ' ')) return false;
    if (UI.els.dec.open || UI.els.el.open) return false;
    const t = e.target;
    return !(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable));
  }
  function onKey(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (UI.els.dec.open) {
      if (/^[1-4]$/.test(e.key)) { e.preventDefault(); uiChoose(+e.key - 1); }
      return;
    }
    if (UI.els.el.open) return;
    if (isSpaceForPause(e)) { e.preventDefault(); if (!e.repeat) togglePause(); }
  }

  // ---- 화면 전환
  function setScreen(name) {
    UI.screen = name;
    UI.els.top.hidden = name !== 'office';
    doc.body.dataset.screen = name;
    if (name !== 'office') { closeDlg(UI.els.dec); closeDlg(UI.els.el); UI.els.pill.hidden = true; }
    try { root.scrollTo(0, 0); } catch (e) { /* 무시 */ }
  }

  // ---- 1. 첫 화면
  function showTitle() {
    setScreen('title');
    const saveInfo = Core.hasSave();
    const hist = readHistory().slice().reverse();
    const noData = !DATA.countries.length;
    const histHtml = hist.length ? hist.slice(0, 20).map((h) => {
      const c = DATA.byId[h.id];
      const e = DATA.endings[h.ending];
      return '<li><span class="h-flag">' + esc(c ? c.flag : '🏳️') + '</span>' +
        '<span class="h-name">' + esc(c ? c.short : h.id) + '</span>' +
        '<span class="h-end">' + esc(e ? e.icon + ' ' + e.title : h.ending) + ' · ' + esc(fmtDur(h.months | 0)) + '</span>' +
        '<b class="h-grade grade-' + esc(h.grade) + '">' + esc(h.grade) + '</b></li>';
    }).join('') : '<li class="h-empty">아직 재임 기록이 없습니다.</li>';
    UI.els.app.innerHTML =
      '<div class="title-screen">' +
        '<section class="title-card">' +
          '<p class="eyebrow">지도자 시뮬레이션</p>' +
          '<h1>나라 키우기</h1>' +
          '<p class="title-sub">206개 나라 중 어디서 취임할지는 아무도 모릅니다</p>' +
          '<div class="title-actions">' +
            '<button type="button" class="btn primary" id="btnStart"' + (noData ? ' disabled' : '') + '>취임하기</button>' +
            (saveInfo ? '<button type="button" class="btn" id="btnResume">이어하기<small class="btn-sub">' + esc(saveInfo.country.flag + ' ' + saveInfo.country.short + ' · ' + tenureText(saveInfo.month)) + '</small></button>' : '') +
          '</div>' +
          (noData ? '<p class="notice">나라 데이터를 불러오지 못했습니다. data 폴더의 파일을 확인해 주세요.</p>' : '') +
          '<ul class="title-how">' +
            '<li>시간은 한 달씩 저절로 흐릅니다.</li>' +
            '<li>당신은 국정 기조, 곧 큰 방향만 정합니다. 자잘한 일은 국정 기록에 쌓입니다.</li>' +
            '<li>몇 달에 한 번, 결정의 순간에만 직접 고릅니다.</li>' +
          '</ul>' +
        '</section>' +
        '<section class="history panel"><h2>지난 재임</h2><ol class="history-list">' + histHtml + '</ol></section>' +
      '</div>';
    const bs = $('#btnStart');
    if (bs) bs.addEventListener('click', () => startNewGame(urlCountry, false));
    const br = $('#btnResume');
    if (br) br.addEventListener('click', resumeGame);
    if (bs && !noData) bs.focus();
  }

  function startNewGame(countryId, skipCertificate) {
    const seed = urlSeed !== null ? (urlSeed + UI.gamesStarted) >>> 0 : undefined;
    UI.gamesStarted++;
    Core.discardSave();
    if (!Core.newGame({ countryId: countryId || urlCountry, seed })) { showTitle(); return false; }
    if (skipCertificate) beginOffice(); else showCertificate();
    return true;
  }
  function resumeGame() {
    if (!Core.load()) { showTitle(); return; }
    beginOffice(true);
  }

  // ---- 2. 취임 증서
  function worldAverages() {
    let gdp = 0, pop = 0, debt = 0, growth = 0;
    for (const c of DATA.countries) { gdp += c.gdp; pop += c.pop; debt += c.debt; growth += c.growth; }
    const n = Math.max(1, DATA.countries.length);
    return { perCapita: pop > 0 ? (gdp * 1e4) / pop : 0, debt: debt / n, growth: growth / n };
  }
  function popRank(c) { let r = 1; for (const o of DATA.countries) if (o.pop > c.pop) r++; return r; }

  function showCertificate() {
    setScreen('certificate');
    const c = S.country, n = DATA.countries.length, avg = worldAverages();
    const pc = perCapita(c.gdp, c.pop);
    const ratio = avg.perCapita > 0 ? pc / avg.perCapita : 1;
    const comps = [
      '1인당 GDP는 세계 평균(' + fmtInt(avg.perCapita) + '달러)의 ' +
        (ratio >= 1 ? ratio.toFixed(1) + '배입니다.' : Math.round(ratio * 100) + '% 수준입니다.'),
      '인구는 ' + n + '개 나라 중 ' + popRank(c) + '번째로 많습니다.',
      '정부부채 비율은 세계 평균(' + Math.round(avg.debt) + '%)보다 ' + (c.debt >= avg.debt ? '높습니다.' : '낮습니다.'),
      '최근 성장률 ' + c.growth.toFixed(1) + '%는 세계 평균(' + avg.growth.toFixed(1) + '%)보다 ' + (c.growth >= avg.growth ? '빠릅니다.' : '느립니다.')
    ];
    const peers = S.peers.map((p) => {
      const o = DATA.byId[p.id];
      return '<li><span class="p-flag">' + esc(o ? o.flag : '🏳️') + '</span><span>' + esc(cname(p.id)) + '</span><small>' + esc(p.title + ' ' + p.name) + '</small></li>';
    }).join('');
    const row = (k, v) => '<div class="cert-row"><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>';
    UI.els.app.innerHTML =
      '<div class="cert-wrap">' +
        '<article class="cert" aria-labelledby="certName">' +
          '<p class="cert-kicker">취임 증서 · ' + esc(dateKo(0)) + '</p>' +
          '<div class="cert-seal" aria-hidden="true"><span>' + esc(c.flag) + '</span></div>' +
          '<h1 id="certName">' + esc(c.name) + '</h1>' +
          '<p class="cert-lead"><b>' + esc(S.leader) + '</b>, ' + esc(c.short) + '의 ' + esc(c.gov.title) + josa(c.gov.title, '로') + ' 취임합니다.</p>' +
          '<dl class="cert-rule">' +
            (c.gov.how ? row('오른 방식', c.gov.how) : '') +
            row('임기 규칙', termRuleText(c)) +
          '</dl>' +
          (c.desc ? '<p class="cert-desc">' + esc(c.desc) + '</p>' : '') +
          '<dl class="cert-grid">' +
            row('수도', c.capital) + row('인구', fmtPop(c.pop)) + row('GDP', fmtMoney(c.gdp)) +
            row('1인당 GDP', fmtPerCapita(c.gdp, c.pop)) + row('세계 GDP 순위', S.rank + '위 / ' + n) +
            row('정부부채', Math.round(c.debt) + '% (GDP 대비)') +
          '</dl>' +
          (c.facts.length ? '<h2 class="cert-h">알아 둘 것</h2><ul class="cert-facts">' + c.facts.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul>' : '') +
          '<h2 class="cert-h">세계 평균과 견주면</h2><ul class="cert-comps">' + comps.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul>' +
          (peers ? '<h2 class="cert-h">같은 날 취임한 다른 지도자</h2><ul class="cert-peers">' + peers + '</ul>' : '') +
          '<div class="cert-actions"><button type="button" class="btn primary" id="btnBegin">집무 시작</button></div>' +
        '</article>' +
      '</div>';
    const b = $('#btnBegin');
    b.addEventListener('click', () => beginOffice());
    b.focus();
  }

  // ---- 3. 집무 화면
  function beginOffice(resumed) {
    S.started = true;
    UI.skipping = false;
    UI.lastSpeed = S.speed > 0 ? S.speed : (UI.lastSpeed || 1);
    UI.progress = 0;
    UI.elShown = null;
    setScreen('office');
    buildOffice();
    updateAll();
    if (S.pendingElection) openElection();
    else if (S.pendingDecision) openDecision();
    flushSave(true);
    if (!resumed) UI.els.app.focus({ preventScroll: true });
  }

  function chipsHtml(kind, items, current) {
    return items.map((it) => '<button type="button" class="chip" data-kind="' + kind + '" data-val="' + esc(it[0]) + '" aria-pressed="' + (it[0] === current) + '">' + esc(it[1]) + '</button>').join('');
  }

  function buildOffice() {
    const c = S.country;
    const statRows = STATS.map((k) =>
      '<div class="stat" data-stat="' + k + '" style="--c:var(--' + k + ')">' +
        '<div class="stat-top"><span class="stat-name"><span aria-hidden="true">' + STAT_ICON[k] + '</span><span class="stat-txt">' + STAT_NAME[k] + '</span></span><b class="stat-val">0</b></div>' +
        '<div class="stat-track"><i></i></div>' +
      '</div>').join('');
    const ind = [['gdp', 'GDP'], ['pc', '1인당 GDP'], ['growth', '성장률'], ['rank', '세계 순위'], ['debt', '정부부채'], ['inflation', '물가'], ['unemployment', '실업률'], ['pop', '인구']]
      .map((x) => '<div class="ind"><dt>' + x[1] + '</dt><dd id="ind-' + x[0] + '"></dd></div>').join('');
    const alignItems = c.partners.map((id) => [id, cname(id)]).concat([['balance', '균형']]);
    UI.els.app.innerHTML =
      '<div class="office">' +
        '<aside class="col col-left">' +
          '<section class="panel nation">' +
            '<div class="nation-head"><span class="nation-flag">' + esc(c.flag) + '</span>' +
            '<div><h2>' + esc(c.name) + '</h2><p>' + esc(c.gov.title + ' ' + S.leader) + (c.gov.how ? ' · ' + esc(c.gov.how) : '') + '</p></div></div>' +
          '</section>' +
          '<section class="panel stats" aria-label="다섯 가지 국정 지수">' +
            '<h3 class="panel-title">국정 지수</h3><div class="stat-list">' + statRows + '</div>' +
            '<p class="strip-extra" id="stripExtra"></p>' +
            '<button type="button" class="ind-toggle" id="indToggle" aria-expanded="false">지표 자세히 ▾</button>' +
          '</section>' +
          '<section class="panel indicators" id="indPanel"><h3 class="panel-title">나라 지표</h3><dl class="ind-grid">' + ind + '</dl></section>' +
        '</aside>' +
        '<section class="col col-main">' +
          '<section class="panel policy" id="policy">' +
            '<button type="button" class="policy-head" id="policyHead" aria-expanded="true" aria-controls="policyBody">' +
              '<span class="panel-title">국정 기조</span><span class="policy-sum" id="policySum"></span><span class="policy-caret" aria-hidden="true">▾</span></button>' +
            '<div class="policy-body" id="policyBody">' +
              '<div class="chip-group"><span class="chip-label">국정 과제</span><div class="chips">' + chipsHtml('focus', Object.keys(FOCUS_NAME).map((k) => [k, FOCUS_NAME[k]]), S.policy.focus) + '</div></div>' +
              '<div class="chip-group"><span class="chip-label">세금</span><div class="chips">' + chipsHtml('tax', Object.keys(TAX_NAME).map((k) => [k, TAX_NAME[k]]), S.policy.tax) + '</div></div>' +
              '<div class="chip-group"><span class="chip-label">외교 노선</span><div class="chips">' + chipsHtml('align', alignItems, S.policy.align) + '</div></div>' +
              '<p class="policy-hint" id="policyHint"></p>' +
            '</div>' +
          '</section>' +
          '<section class="panel feed" aria-labelledby="feedTitle">' +
            '<div class="feed-head"><h2 id="feedTitle">국정 기록</h2><span id="feedCount"></span></div>' +
            '<ol class="feed-list" id="feed"></ol>' +
            '<button type="button" class="feed-more" id="feedMore" hidden>이전 기록 더 보기</button>' +
          '</section>' +
        '</section>' +
        '<aside class="col col-side">' +
          '<section class="panel peers"><h3 class="panel-title">같은 날 취임한 지도자들</h3><ul class="peer-list" id="peers"></ul></section>' +
          '<section class="panel world"><h3 class="panel-title">세계 정세</h3><div id="worldCard"></div></section>' +
          '<section class="panel tmap"><h3 class="panel-title">재임 지도</h3><div class="term-map" id="termMap"></div>' +
            '<p class="tmap-legend"><span>한 칸 = 한 분기</span><span class="tmap-scale"><i class="lo"></i>지지율<i class="hi"></i></span></p></section>' +
        '</aside>' +
      '</div>';

    const E = UI.els;
    E.stat = {};
    for (const k of STATS) {
      const row = $('.stat[data-stat="' + k + '"]', E.app);
      E.stat[k] = { row, val: $('.stat-val', row), fill: $('.stat-track i', row), last: null };
    }
    E.ind = {};
    for (const k of ['gdp', 'pc', 'growth', 'rank', 'debt', 'inflation', 'unemployment', 'pop']) E.ind[k] = $('#ind-' + k);
    E.stripExtra = $('#stripExtra');
    E.feed = $('#feed'); E.feedMore = $('#feedMore'); E.feedCount = $('#feedCount');
    E.peers = $('#peers'); E.world = $('#worldCard'); E.map = $('#termMap');
    E.policy = $('#policy'); E.policySum = $('#policySum'); E.policyHint = $('#policyHint');
    UI.renderedSeq = 0; UI.mapCount = -1; UI.domCap = T.logKeepDom;

    // 폰에서는 국정 기조를 접어 둔다
    const narrow = root.matchMedia && root.matchMedia('(max-width: 899px)').matches;
    setPolicyCollapsed(!!narrow);
    $('#policyHead').addEventListener('click', () => setPolicyCollapsed(!E.policy.classList.contains('collapsed')));
    $('#policyBody').addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      uiSetPolicy({ [b.dataset.kind]: b.dataset.val });
    });
    $('#indToggle').addEventListener('click', (e) => {
      const open = !doc.body.classList.contains('ind-open');
      doc.body.classList.toggle('ind-open', open);
      e.currentTarget.setAttribute('aria-expanded', String(open));
      e.currentTarget.textContent = open ? '지표 접기 ▴' : '지표 자세히 ▾';
    });
    E.feedMore.addEventListener('click', showOlderLogs);

    E.tbFlag.textContent = c.flag;
    E.tbShort.textContent = c.short;
    renderFeedInitial();
    refreshPolicy();
  }

  function setPolicyCollapsed(v) {
    const E = UI.els;
    E.policy.classList.toggle('collapsed', v);
    $('#policyHead').setAttribute('aria-expanded', String(!v));
  }

  function hintOf(p, extra) {
    const parts = [];
    if (p && p.stats) {
      Object.keys(p.stats).sort((a, b) => Math.abs(p.stats[b]) - Math.abs(p.stats[a]))
        .forEach((k) => parts.push(STAT_NAME[k] + (p.stats[k] > 0 ? '↑' : '↓')));
    }
    if (p && p.growth) parts.push('성장률' + (p.growth > 0 ? '↑' : '↓'));
    if (p && p.debt) parts.push('부채' + (p.debt > 0 ? '↑' : '↓'));
    if (p && p.tech) parts.push('기술 축적 → 성장률이 천천히↑');
    if (extra) parts.push(extra);
    return parts.length ? parts.join(' ') : '큰 변화 없음';
  }
  function refreshPolicy() {
    const E = UI.els;
    if (!E.policy) return;
    E.policy.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(S.policy[b.dataset.kind] === b.dataset.val)));
    const al = S.policy.align === 'balance' ? '균형' : cname(S.policy.align);
    E.policySum.textContent = FOCUS_NAME[S.policy.focus] + ' · ' + TAX_NAME[S.policy.tax] + ' · ' + al;
    const tb = techBonus();
    E.policyHint.innerHTML =
      '<span><b>' + esc(FOCUS_NAME[S.policy.focus]) + '</b> ' + esc(hintOf(T.focus[S.policy.focus], S.policy.focus === 'tech' && tb > 0 ? '(지금 +' + tb.toFixed(2) + '%p)' : '')) + '</span>' +
      '<span><b>' + esc(TAX_NAME[S.policy.tax]) + '</b> ' + esc(hintOf(T.tax[S.policy.tax], S.policy.tax === 'low' ? '물가↑' : '')) + '</span>' +
      '<span><b>' + esc(al) + '</b> ' + esc(hintOf(S.policy.align === 'balance' ? T.alignBalance : T.alignPartner)) + '</span>';
  }

  // ---- 국정 기록
  function badgesHtml(e) {
    const out = [];
    const b = (text, good) => '<span class="badge ' + (good ? 'up' : 'down') + '">' + esc(text) + '</span>';
    if (e.fx) for (const k of STATS) { const v = e.fx[k]; if (v && Math.abs(v) >= 0.05) out.push(b(STAT_NAME[k] + ' ' + fmtDelta(v), v > 0)); }
    if (e.gdp && Math.abs(e.gdp) >= 0.05) out.push(b('GDP ' + fmtDelta(e.gdp) + '%', e.gdp > 0));
    if (e.debt && Math.abs(e.debt) >= 0.05) out.push(b('부채 ' + fmtDelta(e.debt) + '%p', e.debt < 0));
    return out.length ? '<span class="badges">' + out.join('') + '</span>' : '';
  }
  function logLi(e) {
    const li = doc.createElement('li');
    li.className = 'log tone-' + (e.tone || 'neutral') + ' kind-' + e.kind;
    li.dataset.id = e.id;
    let body;
    if (e.kind === 'decision') {
      body = '<p class="log-dec"><span aria-hidden="true">' + esc(e.icon || '📋') + '</span> <b>' + (e.auto ? '결정(자동)' : '결정') + ': ' + esc(e.label) + '</b>' +
        (e.title ? ' <span class="log-dec-title">· ' + esc(e.title) + '</span>' : '') + '</p>' +
        (e.t ? '<p class="log-text">' + esc(e.t) + '</p>' : '');
    } else {
      const icon = e.kind === 'world' ? '🌐' : e.icon || '';
      body = '<p class="log-text">' + (icon ? '<span class="log-icon" aria-hidden="true">' + esc(icon) + '</span> ' : '') + esc(e.t) + '</p>';
    }
    li.innerHTML = '<time class="log-date">' + dateDot(e.m) + '</time><div class="log-body">' + body + badgesHtml(e) +
      (e.note ? '<small class="log-note">' + esc(e.note) + '</small>' : '') + '</div>';
    return li;
  }
  function renderFeedInitial() {
    const E = UI.els;
    E.feed.textContent = '';
    const list = S.log;
    const start = Math.max(0, list.length - UI.domCap);
    const frag = doc.createDocumentFragment();
    for (let i = list.length - 1; i >= start; i--) frag.appendChild(logLi(list[i]));
    E.feed.appendChild(frag);
    UI.renderedSeq = list.length ? list[list.length - 1].id : 0;
    updateFeedMeta();
  }
  function renderFeedNew() {
    const E = UI.els;
    const list = S.log;
    if (!list.length || list[list.length - 1].id <= UI.renderedSeq) return;
    let i = list.length - 1;
    while (i > 0 && list[i - 1].id > UI.renderedSeq) i--;
    const frag = doc.createDocumentFragment();
    for (let j = list.length - 1; j >= i; j--) {
      const li = logLi(list[j]);
      li.classList.add('fresh');
      frag.appendChild(li);
    }
    E.feed.insertBefore(frag, E.feed.firstChild);
    UI.renderedSeq = list[list.length - 1].id;
    while (E.feed.children.length > UI.domCap) E.feed.removeChild(E.feed.lastChild);
    updateFeedMeta();
  }
  function updateFeedMeta() {
    const E = UI.els;
    const shown = E.feed.children.length, total = S.log.length;
    E.feedMore.hidden = shown >= total;
    if (!E.feedMore.hidden) E.feedMore.textContent = '이전 기록 더 보기 (' + (total - shown) + '개)';
    E.feedCount.textContent = total + '건';
  }
  function showOlderLogs() {
    const E = UI.els;
    const shown = E.feed.children.length;
    const older = S.log.slice(0, Math.max(0, S.log.length - shown));
    const take = older.slice(-T.logMoreStep);
    const frag = doc.createDocumentFragment();
    for (let i = take.length - 1; i >= 0; i--) frag.appendChild(logLi(take[i]));
    E.feed.appendChild(frag);
    UI.domCap = E.feed.children.length;
    updateFeedMeta();
  }
  function removeLogLis(ids) {
    for (const id of ids || []) {
      const li = UI.els.feed && UI.els.feed.querySelector('[data-id="' + id + '"]');
      if (li) li.remove();
    }
  }

  // ---- 화면 갱신 (한 달에 한 번)
  function updateTopbar() {
    const E = UI.els;
    E.tbTenure.textContent = tenureText(S.month);
    E.tbDate.textContent = dateKo(S.month) + ' · ' + S.country.gov.title + ' ' + S.leader;
    E.tbNext.textContent = nextEventLabel();
    E.tbAuto.setAttribute('aria-pressed', String(!!S.autoDecide));
    E.tbAuto.querySelector('b').textContent = S.autoDecide ? '켬' : '끔';
    updateSpeedButtons();
  }
  function updateSpeedButtons() {
    const cur = UI.skipping ? 'skip' : String(S.speed);
    UI.els.top.querySelectorAll('.spd').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.speed === cur)));
    UI.els.top.classList.toggle('paused', !UI.skipping && S.speed === 0);
  }
  function updateStats() {
    const E = UI.els;
    for (const k of STATS) {
      const v = S.stats[k], r = E.stat[k], rv = Math.round(v);
      if (r.last === rv) continue;
      if (r.last !== null && rv !== r.last) {
        r.row.classList.remove('flash-up', 'flash-down');
        void r.row.offsetWidth;
        r.row.classList.add(rv > r.last ? 'flash-up' : 'flash-down');
      }
      r.last = rv;
      r.val.textContent = rv;
      r.fill.style.transform = 'scaleX(' + (clamp(v, 0, 100) / 100) + ')';
      r.row.classList.toggle('low', v < T.lowStatLine);
    }
    const n = DATA.countries.length;
    const I = E.ind;
    I.gdp.textContent = fmtMoney(S.gdp);
    I.pc.textContent = fmtPerCapita(S.gdp, S.pop);
    I.growth.textContent = S.growth.toFixed(1) + '%';
    const dr = S.startRank - S.rank;
    I.rank.innerHTML = esc(S.rank + '위 / ' + n) + (dr ? ' <small class="' + (dr > 0 ? 'up' : 'down') + '">' + (dr > 0 ? '▲' : '▼') + Math.abs(dr) + '</small>' : '');
    I.debt.textContent = Math.round(S.debt) + '%';
    I.inflation.textContent = S.inflation.toFixed(1) + '%';
    I.unemployment.textContent = S.unemployment.toFixed(1) + '%';
    I.pop.textContent = fmtPop(S.pop);
    E.stripExtra.textContent = 'GDP ' + fmtMoney(S.gdp) + ' · 세계 ' + S.rank + '위 · 성장 ' + S.growth.toFixed(1) + '%';
  }
  function updatePeers() {
    const E = UI.els;
    if (!S.peers.length) { E.peers.innerHTML = '<li class="muted">함께 취임한 지도자가 없습니다.</li>'; return; }
    E.peers.innerHTML = S.peers.map((p) => {
      const o = DATA.byId[p.id];
      const g = o ? ((S.wgdp[p.id] || o.gdp) / o.gdp - 1) * 100 : 0;
      const a = Math.round(p.approval);
      return '<li class="peer' + (p.out !== null ? ' out' : '') + '">' +
        '<span class="p-flag" aria-hidden="true">' + esc(o ? o.flag : '🏳️') + '</span>' +
        '<div class="p-main"><b>' + esc(cname(p.id)) + '</b> <small>' + esc(p.title + ' ' + p.name) + '</small>' +
        (p.out !== null
          ? '<p class="p-out">' + esc(dateDot(p.out)) + ' 물러났습니다</p>'
          : '<div class="p-bar" title="지지율 ' + a + '%"><i style="transform:scaleX(' + (a / 100) + ');background:' + apprColor(a) + '"></i></div>' +
            '<p class="p-meta">지지율 ' + a + '% · GDP ' + esc(fmtDelta(g)) + '%</p>') +
        '</div></li>';
    }).join('');
  }
  function updateWorld() {
    const E = UI.els;
    const ev = S.world ? DATA.worldById[S.world.id] : null;
    if (!ev) {
      E.world.innerHTML = '<p class="muted">지금은 세계가 비교적 잠잠합니다.</p>';
      return;
    }
    const tg = Object.keys(ev.tagGrowth).filter((t) => S.country.tags.indexOf(t) >= 0).reduce((s, t) => s + ev.tagGrowth[t], 0);
    E.world.innerHTML = '<div class="world-card ' + (ev.growth < 0 ? 'bad' : 'good') + '"><b>🌐 ' + esc(ev.title) + '</b>' +
      '<p>' + esc(Core.resolve(ev.text)) + '</p>' +
      '<p class="w-meta">남은 기간 약 ' + esc(fmtDur(S.world.left)) + ' · 세계 성장률 ' + esc(fmtDelta(ev.growth)) + '%p' +
      (tg ? ' · 우리나라 추가 ' + esc(fmtDelta(tg)) + '%p' : '') + '</p></div>';
  }
  function apprColor(a) {
    const h = clamp(a, 0, 100) * 1.25;
    return 'hsl(' + h.toFixed(0) + ' 55% 48%)';
  }
  function mapCells(quarters, partial, total) {
    let html = '';
    quarters.forEach((a, i) => {
      const d = ymOf(i * 3);
      html += '<i style="background:' + apprColor(a) + '" title="' + d.y + '년 ' + (Math.floor((d.m - 1) / 3) + 1) + '분기 · 평균 지지율 ' + a + '%"></i>';
    });
    if (partial !== null) html += '<i class="now" style="background:' + apprColor(partial) + '" title="이번 분기 · 지금까지 평균 ' + partial + '%"></i>';
    for (let i = quarters.length + (partial !== null ? 1 : 0); i < total; i++) html += '<i class="empty"></i>';
    return html;
  }
  function updateMap() {
    const E = UI.els;
    const partial = S.qN ? Math.round(S.qSum / S.qN) : null;
    const key = S.quarters.length + ':' + partial;
    if (key === UI.mapCount) return;
    UI.mapCount = key;
    const ti = termInfo();
    const done = S.quarters.length + (partial !== null ? 1 : 0);
    let horizon = ti.life ? Math.ceil((S.month + 1) / 60) * 20 : Math.ceil(ti.end / 3);
    horizon = Math.min(T.capMonths / 3, Math.max(horizon, done, 4));
    E.map.innerHTML = mapCells(S.quarters, partial, horizon);
  }
  function updateAll() {
    if (UI.screen !== 'office' || !S) return;
    updateTopbar(); updateStats(); renderFeedNew(); updatePeers(); updateWorld(); updateMap();
  }

  // ---- 시간 흐름
  function isPaused() {
    return !S || S.ended || !!S.pendingDecision || !!S.pendingElection || (!UI.skipping && S.speed === 0);
  }
  function setSpeed(x) {
    if (!S) return;
    if (x === 'skip') {
      if (!UI.skipping) { UI.skipPrev = S.speed; UI.skipping = true; }
    } else {
      const v = T.speeds.indexOf(+x) >= 0 ? +x : 1;
      UI.skipping = false;
      S.speed = v;
      if (v > 0) UI.lastSpeed = v;
    }
    updateSpeedButtons();
    markDirty();
  }
  function stopSkip() {
    if (!UI.skipping) return;
    UI.skipping = false;
    S.speed = UI.skipPrev;
    updateSpeedButtons();
  }
  function togglePause() {
    if (!S) return;
    if (UI.skipping) { stopSkip(); setSpeed(0); return; }
    setSpeed(S.speed > 0 ? 0 : (UI.lastSpeed || 1));
  }

  function frame(ts) {
    root.requestAnimationFrame(frame);
    const dt = UI.lastTs ? Math.min(250, ts - UI.lastTs) : 0;
    UI.lastTs = ts;
    if (UI.dirty && ts - UI.lastSave > T.saveThrottleMs) flushSave();
    if (UI.screen !== 'office' || !S || isPaused()) return;
    const msPerMonth = UI.skipping ? T.skipMonthMs : T.monthMs / Math.max(1, S.speed);
    UI.progress += dt / msPerMonth;
    let steps = 0;
    while (UI.progress >= 1 && steps < T.maxMonthsPerFrame && !isPaused()) {
      UI.progress -= 1;
      steps++;
      const before = S.decisionsMade.length;
      Core.step();
      if (UI.skipping && (S.pendingDecision || S.decisionsMade.length > before || S.pendingElection || S.ended)) stopSkip();
      afterAdvance();
    }
    if (steps >= T.maxMonthsPerFrame) UI.progress = Math.min(UI.progress, 0.99);
    UI.els.tbBar.style.transform = 'scaleX(' + clamp(UI.progress, 0, 1).toFixed(4) + ')';
  }

  /** 한 달(또는 여러 달) 진행 뒤: 화면 갱신, 결정·선거·엔딩 처리, 저장 */
  function afterAdvance() {
    if (!S) return;
    if (S.ended && !S.pendingElection) { showEnding(); return; }
    updateAll();
    if (S.pendingElection) { UI.progress = 0; openElection(); }
    else if (S.pendingDecision) { UI.progress = 0; openDecision(); }
    markDirty();
  }
  function markDirty() {
    UI.dirty = true;
    const now = root.performance ? root.performance.now() : Date.now();
    if (now - UI.lastSave > T.saveThrottleMs) flushSave();
  }
  function flushSave(force) {
    if (!S || S.ended || !S.started) { UI.dirty = false; return; }
    if (!UI.dirty && !force) return;
    Core.save();
    UI.dirty = false;
    UI.lastSave = root.performance ? root.performance.now() : Date.now();
  }

  // ---- 결정 모달
  function openDecision() {
    const d = S && S.pendingDecision;
    if (!d || UI.screen !== 'office') return;
    const E = UI.els;
    $('#decDate').textContent = dateKo(d.month);
    $('#decIcon').textContent = d.icon || '📋';
    $('#decSpeaker').textContent = d.speaker || '';
    $('#decTitle').textContent = d.title;
    $('#decText').textContent = d.text;
    const note = $('#decNote');
    note.textContent = d.note || '';
    note.hidden = !d.note;
    $('#decChoices').innerHTML = d.choices.map((c, i) =>
      '<li><button type="button" class="choice" data-i="' + i + '"><span class="choice-key">' + (i + 1) + '</span><span class="choice-label">' + esc(c.label) + '</span></button></li>').join('');
    E.pill.hidden = true;
    openDlg(E.dec);
    const t = $('#decTitle');
    if (t && t.focus) t.focus({ preventScroll: true });
  }
  function stowDecision() {
    UI.els.pill.hidden = !(S && S.pendingDecision);
    closeDlg(UI.els.dec);
    if (!UI.els.pill.hidden) UI.els.pill.focus();
  }
  function uiChoose(i) {
    if (!S || !S.pendingDecision) return false;
    const ok = Core.choose(i, false);
    if (!ok) return false;
    UI.els.pill.hidden = true;
    closeDlg(UI.els.dec);
    UI.progress = 0;
    afterAdvance();
    flushSave(true);
    return true;
  }
  function uiSetAuto(on) {
    if (!S) return;
    const hadPending = !!S.pendingDecision;
    Core.setAuto(on);
    if (hadPending && !S.pendingDecision) { UI.els.pill.hidden = true; closeDlg(UI.els.dec); UI.progress = 0; afterAdvance(); }
    else updateAll();
    flushSave(true);
  }
  function uiSetPolicy(p) {
    if (!S) return;
    const removed = Core.setPolicy(p);
    removeLogLis(removed);
    refreshPolicy();
    if (UI.screen === 'office') renderFeedNew();
    markDirty();
  }

  // ---- 선거·당 대회 모달
  function openElection() {
    const e = S && S.pendingElection;
    if (!e || UI.elShown === e) return;
    UI.elShown = e;
    UI.elReady = false;
    const E = UI.els, c = S.country;
    const kindName = e.kind === 'congress' ? '당 대회' : e.kind === 'general' ? '총선' : c.gov.title + ' 선거';
    $('#elKicker').textContent = dateKo(e.month) + ' · ' + kindName;
    $('#elTitle').textContent = e.kind === 'congress' ? '당 대회가 열렸습니다' : '개표가 진행 중입니다';
    $('#elLabel').textContent = e.kind === 'congress' ? '당 장악력 (민심과 안보의 평균)' : e.kind === 'general' ? '여당 득표율' : S.leader + ' 득표율';
    $('#elLine').style.left = e.line + '%';
    $('#elScale').textContent = e.kind === 'congress' ? '기준선 ' + e.line + ' 이상이면 유임' : '50%를 넘으면 ' + (e.kind === 'general' ? '과반 의석' : '당선');
    const fill = $('#elFill'), val = $('#elValue'), res = $('#elResult'), go = $('#elGo');
    res.hidden = true; go.hidden = true;
    fill.style.transform = 'scaleX(0)';
    val.textContent = '0';
    openDlg(E.el);
    const dur = reduceMotion() ? 0 : T.electionAnimMs;
    const t0 = root.performance ? root.performance.now() : Date.now();
    const anim = (now) => {
      if (UI.elShown !== e) return;
      const p = dur ? clamp((now - t0) / dur, 0, 1) : 1;
      const k = 1 - Math.pow(1 - p, 3);
      const v = e.value * k;
      fill.style.transform = 'scaleX(' + (clamp(v, 0, 100) / 100) + ')';
      val.textContent = e.kind === 'congress' ? v.toFixed(1) : v.toFixed(1) + '%';
      if (p < 1) { root.requestAnimationFrame(anim); return; }
      fill.classList.toggle('lost', !e.won);
      res.hidden = false;
      res.className = 'el-result ' + (e.won ? 'won' : 'lost');
      res.textContent = electionResultText(e);
      go.hidden = false;
      go.textContent = e.won ? '계속 집무하기' : '결과 보기';
      UI.elReady = true;
      go.focus();
    };
    root.requestAnimationFrame(anim);
  }
  function electionResultText(e) {
    const v = e.kind === 'congress' ? String(e.value) : e.value + '%';
    if (e.kind === 'congress') return e.won ? '장악력 ' + v + '. 당 대회가 ' + S.leader + josa(S.leader, '을') + ' 유임시켰습니다.' : '장악력 ' + v + '. 기준선에 미치지 못했습니다.';
    if (e.kind === 'general') return e.won ? '득표율 ' + v + '. 과반 의석을 지켰습니다. ' + S.term + '번째 임기가 시작됩니다.' : '득표율 ' + v + '. 과반 의석을 잃었습니다.';
    return e.won ? '득표율 ' + v + '로 당선됐습니다. ' + S.term + '번째 임기가 시작됩니다.' : '득표율 ' + v + '. 선거에서 졌습니다.';
  }
  function finishElection() {
    if (!S || !S.pendingElection) { closeDlg(UI.els.el); return; }
    Core.ackElection();
    UI.elShown = null;
    closeDlg(UI.els.el);
    UI.progress = 0;
    if (S.ended) { showEnding(); return; }
    afterAdvance();
    flushSave(true);
  }

  // ---- 4. 엔딩
  function showEnding() {
    if (!S || !S.ended) return;
    if (UI.screen === 'ending') return;
    UI.skipping = false;
    setScreen('ending');
    const c = S.country, info = endingInfo(), sc = S.score || computeScore(S.ended);
    const partsHtml = [['성장', sc.parts.growth, T.score.growthMax], ['순위', sc.parts.rank, T.score.rankMax],
      ['지지율', sc.parts.approval, T.score.apprMax], ['마무리', sc.parts.ending, 25]]
      .map((p) => '<li><span>' + p[0] + '</span><b>' + p[1] + '</b><small>/' + p[2] + '</small></li>').join('');
    const decs = S.decisionsMade.length
      ? S.decisionsMade.map((d) => '<li><time>' + dateDot(d.m) + '</time><span>' + esc(d.title) + '</span><b>' + esc(d.label) + (d.auto ? ' <small>(자동)</small>' : '') + '</b></li>').join('')
      : '<li class="muted">직접 내린 결정이 없습니다.</li>';
    const row = (k, v) => '<div class="end-row"><dt>' + esc(k) + '</dt><dd>' + v + '</dd></div>';
    const n = DATA.countries.length;
    UI.els.app.innerHTML =
      '<div class="ending">' +
        '<section class="ending-hero">' +
          '<div class="ending-icon" aria-hidden="true">' + esc(info.icon) + '</div>' +
          '<p class="eyebrow">' + esc(c.flag + ' ' + c.short + ' · ' + c.gov.title + ' ' + S.leader) + '</p>' +
          '<h1>' + esc(info.title) + '</h1>' +
          '<p class="ending-text">' + esc(info.text) + '</p>' +
        '</section>' +
        '<section class="ending-grid">' +
          '<div class="panel grade-card"><div class="grade-letter grade-' + esc(S.grade) + '">' + esc(S.grade) + '</div>' +
            '<div class="grade-cap"><b>' + sc.total + '점</b><p>' + esc(info.gradeText) + '</p></div>' +
            '<ul class="score-parts">' + partsHtml + '</ul></div>' +
          '<div class="panel"><h3 class="panel-title">재임 성적</h3><dl class="end-list">' +
            row('재임 기간', esc(fmtDur(S.month)) + ' <small>(' + esc(dateKo(0)) + ' ~ ' + esc(dateKo(S.month)) + ')</small>') +
            row('GDP', esc(fmtMoney(S.startGdp)) + ' → ' + esc(fmtMoney(S.gdp)) + ' <small>연평균 ' + esc(sc.annual.toFixed(1)) + '%</small>') +
            row('세계 순위', S.startRank + '위 → ' + S.rank + '위 <small>/ ' + n + '</small>') +
            row('평균 지지율', esc(sc.avgApproval.toFixed(1)) + '%') +
            row('내린 결정', S.decisionsMade.length + '번') +
          '</dl></div>' +
          '<div class="panel"><h3 class="panel-title">재임 지도</h3><div class="term-map big">' + mapCells(S.quarters, null, S.quarters.length) + '</div></div>' +
          '<div class="panel"><h3 class="panel-title">주요 결정</h3><ol class="dec-history">' + decs + '</ol></div>' +
        '</section>' +
        '<div class="ending-actions">' +
          '<button type="button" class="btn primary" id="btnAgain">다시 취임하기</button>' +
          '<button type="button" class="btn" id="btnHome">처음으로</button>' +
        '</div>' +
      '</div>';
    $('#btnAgain').addEventListener('click', () => startNewGame(urlCountry, false));
    $('#btnHome').addEventListener('click', showTitle);
    $('#btnAgain').focus();
  }

  // ======================================================================
  // 6. 디버그 API
  // ======================================================================
  const api = {
    get state() { return S; },
    start(countryId) { return startNewGame(countryId ? String(countryId).toUpperCase() : null, true); },
    tick(n) {
      if (!S) return 0;
      if (UI.screen !== 'office' && !S.ended) beginOffice(true);
      closeDlg(UI.els.el); UI.elShown = null;
      Core.tick(n);
      if (S.ended) showEnding();
      else { afterAdvance(); if (!S.pendingDecision) { closeDlg(UI.els.dec); UI.els.pill.hidden = true; } }
      flushSave(true);
      return S.month;
    },
    choose(i) { return uiChoose(i); },
    setSpeed(x) { setSpeed(x); },
    setPolicy(p) { uiSetPolicy(p || {}); },
    setAuto(b) { uiSetAuto(!!b); },
    view() { return UI.screen; },
    TUNING, DATA, core: Core
  };
  root.__game = api;

  function init() {
    buildSkeleton();
    showTitle();
    root.requestAnimationFrame(frame);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
