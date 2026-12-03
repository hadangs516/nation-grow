// 데이터 검사: node tools/validate.js [파일...]
// 인자 없으면 data/ 아래 전부 검사. SPEC.md 5장 규칙 기준.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const STATS = ["economy", "approval", "security", "diplomacy", "environment"];
const CATS = ["economy", "welfare", "environment", "society", "security", "diplomacy", "politics", "disaster"];
const TAGS = ["export", "divided", "aging", "tech", "superpower", "island", "oil", "developing", "agriculture",
  "tourism", "finance", "disaster", "young", "neutral", "sea_level", "eu"];

const order = ["countries.js", "endings.js", "events-a.js", "events-b.js"];
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : order.map(f => path.join(root, "data", f)).filter(f => fs.existsSync(f));

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }); }
  catch (e) { console.error(`✖ ${path.basename(f)} 문법 오류: ${e.message}`); process.exit(1); }
}
const W = ctx.window;
const errors = [], warns = [];
const err = (id, m) => errors.push(`[${id}] ${m}`);
const warn = (id, m) => warns.push(`[${id}] ${m}`);

if (W.COUNTRIES) {
  for (const c of W.COUNTRIES) {
    for (const s of STATS) if (typeof c.stats?.[s] !== "number") err(c.id, `스탯 ${s} 없음`);
    for (const t of c.tags || []) if (!TAGS.includes(t)) err(c.id, `모르는 태그 ${t}`);
  }
}

const events = W.EVENTS || [];
const ids = new Set();
const setFlags = new Set(), needFlags = new Set();
for (const e of events) {
  const id = e.id || "(id없음)";
  if (ids.has(id)) err(id, "id 중복");
  ids.add(id);
  if (!CATS.includes(e.category)) err(id, `category 이상: ${e.category}`);
  for (const k of ["speaker", "icon", "title", "text"]) if (!e[k]) err(id, `${k} 없음`);
  if (!Array.isArray(e.choices) || e.choices.length < 2 || e.choices.length > 3) err(id, "선택지는 2~3개");
  for (const t of e.tags || []) if (!TAGS.includes(t)) err(id, `모르는 태그 ${t}`);
  for (const [k, v] of Object.entries(e.when || {})) {
    if (!STATS.includes(k)) err(id, `when 키 이상: ${k}`);
    if (!/^[<>]\d+$/.test(v)) err(id, `when 값 형식: ${v}`);
  }
  (e.requires || []).forEach(f => needFlags.add(f));
  (e.choices || []).forEach((c, i) => {
    if (!c.label || !c.result) err(id, `선택지${i + 1} label/result 없음`);
    if (c.label && c.label.length > 22) warn(id, `선택지${i + 1} label 김(${c.label.length}자)`);
    const eff = c.effects || {};
    if (!Object.keys(eff).length) warn(id, `선택지${i + 1} 효과 없음`);
    let sum = 0, hasNeg = false;
    for (const [k, v] of Object.entries(eff)) {
      if (!STATS.includes(k)) err(id, `선택지${i + 1} 모르는 스탯 ${k}`);
      if (typeof v !== "number" || v === 0) err(id, `선택지${i + 1} ${k} 값 이상: ${v}`);
      if (Math.abs(v) > 25) err(id, `선택지${i + 1} ${k}=${v} 너무 큼`);
      sum += v; if (v < 0) hasNeg = true;
    }
    if (sum > 15 && !hasNeg) warn(id, `선택지${i + 1} 합계 +${sum}인데 대가 없음`);
    if (c.gdp !== undefined && (typeof c.gdp !== "number" || Math.abs(c.gdp) > 5)) err(id, `gdp 값 이상: ${c.gdp}`);
    (c.setFlags || []).forEach(f => setFlags.add(f));
  });
}
for (const f of needFlags) if (!setFlags.has(f)) err("flags", `requires "${f}" 를 세팅하는 선택지가 없음`);

if (W.ENDINGS) {
  for (const k of [...STATS, "election_lost", "retired"]) if (!W.ENDINGS[k]?.title) err("endings", `${k} 없음`);
  for (const g of ["S", "A", "B", "C", "D", "F"]) if (!W.ENDINGS.grades?.[g]) err("endings", `grade ${g} 없음`);
}

const byCat = {}, byTag = {};
for (const e of events) {
  byCat[e.category] = (byCat[e.category] || 0) + 1;
  for (const t of e.tags || []) byTag[t] = (byTag[t] || 0) + 1;
}
console.log(`사건 ${events.length}개 | 체인 플래그 ${needFlags.size}개`);
console.log("분류:", JSON.stringify(byCat));
console.log("태그:", JSON.stringify(byTag));
const missingTags = TAGS.filter(t => !byTag[t]);
if (missingTags.length) console.log("사건 없는 태그:", missingTags.join(", "));
warns.forEach(w => console.log("⚠", w));
errors.forEach(e => console.log("✖", e));
console.log(errors.length ? `\n오류 ${errors.length}개` : "\n✔ 오류 없음");
process.exit(errors.length ? 1 : 0);
