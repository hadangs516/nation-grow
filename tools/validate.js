// 데이터 검사 v2: node tools/validate.js
// SPEC.md 5장 규칙 기준. data/ 아래 v2 파일을 index.html 순서대로 읽어 검사한다.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ORDER = ["countries-asia.js", "countries-europe.js", "countries-africa.js", "countries-americas.js",
  "endings.js", "world.js", "logs-a.js", "logs-b.js", "decisions-a.js", "decisions-b.js"];
const STATS = ["economy", "approval", "security", "diplomacy", "environment"];
const WHEN_KEYS = [...STATS, "debt", "inflation", "unemployment", "growth"];
const CATS = ["economy", "approval", "security", "diplomacy", "environment", "politics", "crisis"];
const REGIONS = ["east_asia", "southeast_asia", "south_asia", "central_asia", "middle_east", "europe", "africa",
  "north_america", "latin_america", "caribbean", "oceania"];
const TAGS = ["export", "divided", "aging", "tech", "superpower", "island", "oil", "developing", "agriculture",
  "tourism", "finance", "disaster", "young", "neutral", "sea_level", "eu", "arab", "landlocked", "small", "nuclear",
  "conflict", "mining", "territory", "authoritarian"];
const GOVS = ["single", "limited", "parliament", "open", "party", "life"];
const FOCUS = ["growth", "welfare", "security", "diplomacy", "environment", "tech"];
const TAXES = ["low", "normal", "high"];
const TONES = ["good", "bad", "neutral"];
const WORLD_IDS = ["w_recession", "w_pandemic", "w_oil_spike", "w_oil_crash", "w_ai_boom", "w_trade_war", "w_far_war",
  "w_heatwave", "w_food_crisis", "w_rate_hike", "w_crypto_crash", "w_refugee"];
const PH = ["country", "short", "capital", "city", "title", "leader", "export", "ally", "partner", "rival", "neighbor", "power"];
const JOSA = ["은", "이", "과", "을", "로"];
const IOC = ("AFG BHR BGD BTN BRN KHM CHN TWN HKG IND IDN IRN IRQ JPN JOR KAZ PRK KOR KWT KGZ LAO LBN MYS MDV MNG MMR NPL OMN PAK PSE PHL QAT SAU SGP LKA SYR TJK THA TLS TKM ARE UZB VNM YEM " +
  "ALB AND ARM AUT AZE BLR BEL BIH BGR HRV CYP CZE DNK EST FIN FRA GEO DEU GBR GRC HUN ISL IRL ISR ITA XKX LVA LIE LTU LUX MLT MDA MCO MNE NLD MKD NOR POL PRT ROU RUS SMR SRB SVK SVN ESP SWE CHE TUR UKR " +
  "DZA AGO BEN BWA BFA BDI CMR CPV CAF TCD COM COG COD CIV DJI EGY GNQ ERI SWZ ETH GAB GMB GHA GIN GNB KEN LSO LBR LBY MDG MWI MLI MRT MUS MAR MOZ NAM NER NGA RWA STP SEN SYC SLE SOM ZAF SSD SDN TZA TGO TUN UGA ZMB ZWE " +
  "ATG ARG ABW BHS BRB BLZ BMU BOL BRA VGB CAN CYM CHL COL CRI CUB DMA DOM ECU SLV GRD GTM GUY HTI HND JAM MEX NIC PAN PRY PER PRI KNA LCA VCT SUR TTO USA URY VEN VIR " +
  "ASM AUS COK FJI FSM GUM KIR MHL NRU NZL PLW PNG WSM SLB TON TUV VUT").split(" ");

const errors = [], warns = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warns.push(`${where}: ${msg}`);
const isNum = v => typeof v === "number" && Number.isFinite(v);
const arr = v => Array.isArray(v) ? v : [];

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ORDER) {
  const p = path.join(root, "data", f);
  if (!fs.existsSync(p)) { warn(f, "파일 없음"); continue; }
  try { vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { filename: f }); }
  catch (e) { err(f, "문법 오류 " + e.message); }
}
const W = ctx.window;
const C = arr(W.COUNTRIES), L = arr(W.LOGS), D = arr(W.DECISIONS), WE = arr(W.WORLD_EVENTS);
const byId = Object.fromEntries(C.map(c => [c.id, c]));

// ---------- 공통 검사 ----------
function checkText(where, s) {
  if (typeof s !== "string" || !s.trim()) return err(where, "빈 문장");
  for (const m of s.matchAll(/\{([^}]*)\}/g)) {
    const [name, josa] = m[1].split(":");
    if (!PH.includes(name)) err(where, `모르는 치환자 {${m[1]}}`);
    if (josa !== undefined && !JOSA.includes(josa)) err(where, `모르는 조사 표기 {${m[1]}}`);
  }
  if (/강대국\s*[A-ZＡ-Ｚ]|[A-Z]국(?![가-힣])|나라\s*[A-Z]\b|국가\s*[A-Z]\b/.test(s)) err(where, "가짜 나라 이름: " + s.slice(0, 40));
}
function checkEffects(where, eff, max, allowEmpty = true) {
  if (eff === undefined) return;
  if (typeof eff !== "object" || eff === null) return err(where, "effects 형식");
  const keys = Object.keys(eff);
  if (!keys.length && !allowEmpty) err(where, "effects 비어 있음");
  for (const k of keys) {
    if (!STATS.includes(k)) err(where, `모르는 스탯 ${k}`);
    const v = eff[k];
    if (!isNum(v) || v === 0) err(where, `${k} 값 이상 ${v}`);
    else if (Math.abs(v) > max) err(where, `${k} ${v} (최대 ${max})`);
  }
}
function checkFilters(where, o) {
  for (const t of [...arr(o.tags), ...arr(o.notTags)]) if (!TAGS.includes(t)) err(where, `모르는 태그 ${t}`);
  for (const r of arr(o.regions)) if (!REGIONS.includes(r)) err(where, `모르는 지역 ${r}`);
  for (const g of arr(o.gov)) if (!GOVS.includes(g)) err(where, `모르는 체제 ${g}`);
  for (const c of arr(o.countries)) if (!IOC.includes(c)) err(where, `모르는 나라 ${c}`);
  for (const f of arr(o.focus)) if (!FOCUS.includes(f)) err(where, `모르는 focus ${f}`);
  if (o.when) for (const [k, v] of Object.entries(o.when)) {
    if (!WHEN_KEYS.includes(k)) err(where, `when 키 ${k}`);
    if (!/^[<>]-?\d+(\.\d+)?$/.test(String(v))) err(where, `when 값 ${v}`);
  }
  for (const k of ["tags", "notTags", "regions", "gov", "countries", "focus", "tax", "requires", "excludes"])
    if (o[k] !== undefined && !Array.isArray(o[k])) err(where, `${k}는 배열이어야 함`);
}

// ---------- 나라 ----------
const seen = new Set();
for (const c of C) {
  const w = `나라 ${c.id || "?"}`;
  if (!IOC.includes(c.id)) err(w, "206개 목록에 없는 id");
  if (seen.has(c.id)) err(w, "중복"); seen.add(c.id);
  for (const k of ["name", "short", "flag", "capital", "desc"]) if (typeof c[k] !== "string" || !c[k]) err(w, `${k} 없음`);
  for (const k of ["pop", "popGrowth", "gdp", "growth", "debt"]) if (!isNum(c[k])) err(w, `${k} 숫자 아님`);
  if (c.gdp <= 0 || c.pop <= 0) err(w, "gdp/pop 0 이하");
  if (!REGIONS.includes(c.region)) err(w, `region ${c.region}`);
  if (arr(c.cities).length < 1) err(w, "cities 없음");
  if (arr(c.exports).length < 1) err(w, "exports 없음");
  if (arr(c.names).length < 3) err(w, "names 3개 미만");
  if (!arr(c.facts).length) warn(w, "facts 없음");
  for (const k of ["partners", "neighbors"]) {
    if (!arr(c[k]).length) err(w, `${k} 없음`);
    for (const id of arr(c[k])) { if (!IOC.includes(id)) err(w, `${k}에 모르는 id ${id}`); if (id === c.id) err(w, `${k}에 자기 자신`); }
  }
  if (c.rival !== null && c.rival !== undefined && !IOC.includes(c.rival)) err(w, `rival 모르는 id ${c.rival}`);
  const g = c.gov || {};
  if (!GOVS.includes(g.type)) err(w, `gov.type ${g.type}`);
  if (!g.title) err(w, "gov.title 없음");
  if (!isNum(g.term) || !isNum(g.limit)) err(w, "gov.term/limit 숫자 아님");
  if (g.type !== "life" && !(g.term > 0)) err(w, "term 0");
  if (g.type === "single" && g.limit !== 1) warn(w, "single인데 limit≠1");
  if (g.type === "limited" && !(g.limit >= 2)) err(w, "limited인데 limit<2");
  for (const s of STATS) {
    const v = c.stats && c.stats[s];
    if (!isNum(v)) err(w, `stats.${s} 없음`); else if (v < 25 || v > 80) warn(w, `stats.${s}=${v} (25~80 권장)`);
  }
  const tags = arr(c.tags);
  if (!tags.length || tags.length > 6) warn(w, `태그 ${tags.length}개`);
  for (const t of tags) if (!TAGS.includes(t)) err(w, `모르는 태그 ${t}`);
}
const missing = IOC.filter(id => !byId[id]);
if (missing.length) err("나라", `없는 나라 ${missing.length}개: ${missing.join(" ")}`);

// ---------- 세계 사건 ----------
const wIds = new Set(WE.map(e => e.id));
for (const id of WORLD_IDS) if (!wIds.has(id)) err("세계 사건", `${id} 없음`);
for (const e of WE) {
  const w = `세계 ${e.id}`;
  for (const k of ["title", "text", "endText"]) checkText(`${w}.${k}`, e[k]);
  if (!isNum(e.months) || e.months < 1) err(w, "months");
  if (!isNum(e.growth)) err(w, "growth");
  checkEffects(w, e.effects, 6);
  if (e.tagGrowth) for (const t of Object.keys(e.tagGrowth)) if (!TAGS.includes(t)) err(w, `tagGrowth 태그 ${t}`);
}

// ---------- 로그 ----------
const logIds = new Set();
for (const l of L) {
  const w = `로그 ${l.id || "?"}`;
  if (!/^l[ab]_/.test(l.id || "")) err(w, "id 접두어");
  if (logIds.has(l.id)) err(w, "중복 id"); logIds.add(l.id);
  checkText(w, l.text);
  if (!TONES.includes(l.tone)) err(w, `tone ${l.tone}`);
  checkEffects(w, l.effects, 2);
  if (l.gdp !== undefined && (!isNum(l.gdp) || Math.abs(l.gdp) > 0.3)) err(w, `gdp ${l.gdp}`);
  if (l.debt !== undefined && (!isNum(l.debt) || Math.abs(l.debt) > 1)) err(w, `debt ${l.debt}`);
  for (const t of arr(l.tax)) if (!TAXES.includes(t)) err(w, `tax ${t}`);
  if (/\{ally/.test(l.text) && !l.align) warn(w, "{ally}인데 align:true 없음");
  checkFilters(w, l);
}

// ---------- 결정 ----------
const decIds = new Set(), setFlags = new Set(["gov_amend"]), needFlags = [];
for (const d of D) for (const ch of arr(d.choices)) for (const f of arr(ch.setFlags)) setFlags.add(f);
for (const d of D) {
  const w = `결정 ${d.id || "?"}`;
  if (!/^d[ab]_/.test(d.id || "")) err(w, "id 접두어");
  if (decIds.has(d.id)) err(w, "중복 id"); decIds.add(d.id);
  if (!CATS.includes(d.category)) err(w, `category ${d.category}`);
  for (const k of ["title", "text", "speaker"]) checkText(`${w}.${k}`, d[k]);
  if (d.note) checkText(`${w}.note`, d.note);
  const chs = arr(d.choices);
  if (chs.length < 2 || chs.length > 4) err(w, `선택지 ${chs.length}개`);
  chs.forEach((ch, i) => {
    const cw = `${w} #${i + 1}`;
    checkText(`${cw}.label`, ch.label); checkText(`${cw}.result`, ch.result);
    checkEffects(cw, ch.effects, 15, false);
    if (ch.gdp !== undefined && (!isNum(ch.gdp) || Math.abs(ch.gdp) > 5)) err(cw, `gdp ${ch.gdp}`);
    if (ch.debt !== undefined && (!isNum(ch.debt) || Math.abs(ch.debt) > 10)) err(cw, `debt ${ch.debt}`);
    if (ch.ongoing) {
      const o = ch.ongoing;
      if (!isNum(o.months) || o.months < 1 || o.months > 36) err(cw, `ongoing.months ${o.months}`);
      checkEffects(`${cw} ongoing`, o.effects, 1);
      if (o.growth !== undefined && (!isNum(o.growth) || Math.abs(o.growth) > 2)) err(cw, `ongoing.growth ${o.growth}`);
    }
    for (const fu of arr(ch.followups)) {
      if (!isNum(fu.after) || fu.after < 1 || fu.after > 36) err(cw, `followup.after ${fu.after}`);
      checkText(`${cw} followup`, fu.text);
      if (fu.tone && !TONES.includes(fu.tone)) err(cw, `followup.tone ${fu.tone}`);
      checkEffects(`${cw} followup`, fu.effects, 5);
    }
  });
  for (const f of arr(d.requires)) if (!setFlags.has(f)) err(w, `requires ${f}를 세우는 선택지가 없음`);
  if (d.world !== undefined && !WORLD_IDS.includes(d.world)) err(w, `world ${d.world}`);
  checkFilters(w, d);
}

// ---------- 나라별 사건 풀 크기 (정적 필터만) ----------
function staticOk(o, c) {
  const any = (list, val) => !arr(list).length || arr(list).some(x => (Array.isArray(val) ? val.includes(x) : val === x));
  if (arr(o.notTags).some(t => arr(c.tags).includes(t))) return false;
  if (!any(o.tags, c.tags) || !any(o.regions, c.region) || !any(o.gov, c.gov && c.gov.type) || !any(o.countries, c.id)) return false;
  const texts = [o.text, o.title, ...arr(o.choices).map(x => x.label + x.result)].join(" ");
  if (/\{rival/.test(texts) && !c.rival) return false;
  return true;
}
const thin = [];
for (const c of C) {
  const nl = L.filter(l => staticOk(l, c)).length, nd = D.filter(d => staticOk(d, c) && !d.world && !d.requires).length;
  if (nl < 120 || nd < 60) thin.push(`${c.id}(로그 ${nl}, 결정 ${nd})`);
}
if (thin.length) warn("풀 크기", `작은 나라 ${thin.length}곳: ${thin.slice(0, 20).join(", ")}`);

// ---------- 보고 ----------
const count = (list, key) => { const m = {}; for (const x of list) for (const v of [].concat(x[key] ?? [])) m[v] = (m[v] || 0) + 1; return m; };
console.log(`나라 ${C.length}/206, 로그 ${L.length}, 결정 ${D.length}, 세계 사건 ${WE.length}`);
console.log("나라 체제:", JSON.stringify(count(C.map(c => ({ t: c.gov && c.gov.type })), "t")));
console.log("로그 tone:", JSON.stringify(count(L, "tone")), " focus:", JSON.stringify(count(L, "focus")));
console.log("결정 category:", JSON.stringify(count(D, "category")), " world:", Object.keys(count(D, "world")).length + "/12");
const tagMissing = TAGS.filter(t => !L.some(l => arr(l.tags).includes(t)));
if (tagMissing.length) warn("로그 태그", "로그가 없는 태그: " + tagMissing.join(", "));
if (warns.length) { console.log(`\n⚠ 경고 ${warns.length}개`); warns.slice(0, 60).forEach(w => console.log("  " + w)); }
if (errors.length) { console.log(`\n✖ 오류 ${errors.length}개`); errors.slice(0, 120).forEach(e => console.log("  " + e)); process.exit(1); }
console.log("\n✔ 오류 없음");
