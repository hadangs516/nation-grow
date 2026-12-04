// 엔진 시험용 가짜 데이터 (tools/test.html 전용). SPEC.md 5장 형식.
// 나라 6개(정치 체제 6종), 로그 26개, 결정 12개, 세계 사건 3개. 실제 게임은 data/ 파일을 쓴다.
window.COUNTRIES = (window.COUNTRIES || []).concat([
  {
    id: "KOR", name: "대한민국", short: "한국", flag: "🇰🇷", capital: "서울", cities: ["부산", "인천", "대구"],
    region: "east_asia", pop: 5170, popGrowth: -0.1, gdp: 17100, growth: 2.0, debt: 50,
    exports: ["반도체", "자동차", "선박"], partners: ["USA", "CHN", "JPN"], rival: "PRK", neighbors: ["JPN", "CHN"],
    gov: { type: "single", title: "대통령", term: 5, limit: 1, how: "국민 직접선거" },
    stats: { economy: 62, approval: 55, security: 60, diplomacy: 58, environment: 50 },
    tags: ["export", "divided", "aging", "tech"], names: ["김도윤", "이서연", "박지훈"],
    desc: "시험용 나라입니다. 단임제를 확인합니다.", facts: ["시험용 사실 하나."]
  },
  {
    id: "USA", name: "미국", short: "미국", flag: "🇺🇸", capital: "워싱턴 D.C.", cities: ["뉴욕", "로스앤젤레스", "시카고"],
    region: "north_america", pop: 34000, popGrowth: 0.5, gdp: 290000, growth: 2.3, debt: 120,
    exports: ["항공기", "석유", "소프트웨어"], partners: ["GBR", "KOR"], rival: "CHN", neighbors: ["GBR"],
    gov: { type: "limited", title: "대통령", term: 4, limit: 2, how: "선거인단 간접선거" },
    stats: { economy: 70, approval: 45, security: 75, diplomacy: 60, environment: 42 },
    tags: ["superpower", "finance", "tech", "nuclear"], names: ["제이슨 밀러", "에밀리 카터", "로버트 헤이스"],
    desc: "시험용 나라입니다. 연임 제한을 확인합니다.", facts: []
  },
  {
    id: "GBR", name: "영국", short: "영국", flag: "🇬🇧", capital: "런던", cities: ["맨체스터", "버밍엄"],
    region: "europe", pop: 6900, popGrowth: 0.4, gdp: 36000, growth: 1.2, debt: 100,
    exports: ["금융 서비스", "의약품"], partners: ["USA"], rival: null, neighbors: ["USA"],
    gov: { type: "parliament", title: "총리", term: 5, limit: 0, how: "하원 다수당 대표" },
    stats: { economy: 55, approval: 45, security: 60, diplomacy: 62, environment: 55 },
    tags: ["island", "finance", "nuclear"], names: ["올리버 스콧", "해리엇 클라크", "윌리엄 포터"],
    desc: "시험용 나라입니다. 의원내각제 총선을 확인합니다. 라이벌이 없습니다.", facts: []
  },
  {
    id: "RUS", name: "러시아 연방", short: "러시아", flag: "🇷🇺", capital: "모스크바", cities: ["상트페테르부르크", "노보시비르스크"],
    region: "europe", pop: 14300, popGrowth: -0.3, gdp: 21000, growth: 1.0, debt: 20,
    exports: ["천연가스", "석유", "밀"], partners: ["CHN"], rival: "USA", neighbors: ["CHN", "PRK"],
    gov: { type: "open", title: "대통령", term: 6, limit: 0, how: "국민 직접선거" },
    stats: { economy: 48, approval: 55, security: 62, diplomacy: 30, environment: 40 },
    tags: ["oil", "nuclear", "authoritarian", "superpower"], names: ["이반 소콜로프", "드미트리 볼코프", "안나 레베데바"],
    desc: "시험용 나라입니다. 선거 관리 결정을 확인합니다.", facts: []
  },
  {
    id: "CHN", name: "중화인민공화국", short: "중국", flag: "🇨🇳", capital: "베이징", cities: ["상하이", "선전", "충칭"],
    region: "east_asia", pop: 141000, popGrowth: -0.1, gdp: 185000, growth: 4.5, debt: 85,
    exports: ["전자제품", "기계", "철강"], partners: ["RUS", "KOR"], rival: "USA", neighbors: ["RUS", "KOR", "PRK"],
    gov: { type: "party", title: "국가주석", term: 5, limit: 0, how: "당 대회 추대" },
    stats: { economy: 64, approval: 52, security: 66, diplomacy: 45, environment: 32 },
    tags: ["export", "superpower", "nuclear", "authoritarian"], names: ["왕하오", "리웨이", "장민"],
    desc: "시험용 나라입니다. 당 대회를 확인합니다.", facts: []
  },
  {
    id: "PRK", name: "조선민주주의인민공화국", short: "북한", flag: "🇰🇵", capital: "평양", cities: ["함흥", "청진"],
    region: "east_asia", pop: 2600, popGrowth: 0.4, gdp: 180, growth: 0.5, debt: 30,
    exports: ["석탄", "광물"], partners: ["CHN", "RUS"], rival: "KOR", neighbors: ["CHN", "KOR"],
    gov: { type: "life", title: "국무위원장", term: 0, limit: 0, how: "세습" },
    stats: { economy: 25, approval: 30, security: 55, diplomacy: 25, environment: 45 },
    tags: ["authoritarian", "nuclear", "divided", "developing"], names: ["리철", "김영호", "최순옥"],
    desc: "시험용 나라입니다. 종신제와 궁정 불안을 확인합니다.", facts: []
  },
  // 일부러 넣은 잘못된 항목(엔진이 걸러야 함)
  { id: "BAD", name: "망가진 나라" },
  null
]);

window.LOGS = (window.LOGS || []).concat([
  { id: "la_t_001", text: "{city}에 새 {export} 공장이 문을 열었습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1, focus: ["growth"] },
  { id: "la_t_002", text: "{capital} 외곽 산업단지에 입주 신청이 몰렸습니다.", tone: "good", effects: { economy: 1 }, focus: ["growth"] },
  { id: "la_t_003", text: "{city:은} 공장 매연으로 대기질 경보가 이어졌습니다.", tone: "bad", effects: { environment: -1 }, focus: ["growth"] },
  { id: "la_t_004", text: "무상 급식이 확대돼 {city}의 학부모들이 반겼습니다.", tone: "good", effects: { approval: 1 }, debt: 0.3, focus: ["welfare"] },
  { id: "la_t_005", text: "복지 예산이 늘자 재정 건전성을 걱정하는 목소리가 나왔습니다.", tone: "bad", effects: { economy: -1 }, focus: ["welfare"] },
  { id: "la_t_006", text: "{leader:이} 국경 부대를 찾아 장병들을 격려했습니다.", tone: "good", effects: { security: 1 }, focus: ["security"] },
  { id: "la_t_007", text: "{capital:을} 찾은 외교 사절단이 협력 문서에 서명했습니다.", tone: "good", effects: { diplomacy: 1 }, focus: ["diplomacy"] },
  { id: "la_t_008", text: "{city} 앞바다에 해상 풍력 단지가 들어섰습니다.", tone: "good", effects: { environment: 1 }, focus: ["environment"] },
  { id: "la_t_009", text: "{short:의} 대학 연구진이 새 배터리 소재를 발표했습니다.", tone: "good", effects: { economy: 1 }, focus: ["tech"], note: "시험용 참고 문구" },
  { id: "la_t_010", text: "감세 이후 소비가 살아났다는 분석이 나왔습니다.", tone: "good", effects: { economy: 1 }, tax: ["low"] },
  { id: "la_t_011", text: "증세에 반발한 자영업자들이 {capital}에서 집회를 열었습니다.", tone: "bad", effects: { approval: -1 }, tax: ["high"] },
  { id: "la_t_012", text: "물가가 올라 장바구니 부담이 커졌습니다.", tone: "bad", effects: { approval: -1 }, when: { inflation: ">4" } },
  { id: "la_t_013", text: "지지율이 낮아지자 여당 안에서도 쓴소리가 나왔습니다.", tone: "bad", effects: { approval: -1 }, when: { approval: "<35" } },
  { id: "la_t_014", text: "{city}의 전통 시장이 주말 관광객으로 붐볐습니다.", tone: "neutral" },
  { id: "la_t_015", text: "{capital}에 첫눈이 내렸습니다.", tone: "neutral" },
  { id: "la_t_016", text: "부채가 늘자 국채 금리가 올랐습니다.", tone: "bad", effects: { economy: -1 }, when: { debt: ">90" } },
  { id: "lb_t_001", text: "{rival:과}의 국경에서 긴장이 높아졌습니다.", tone: "bad", effects: { security: -1 } },
  { id: "lb_t_002", text: "{ally:과} 공동 군사 훈련을 마쳤습니다.", tone: "good", effects: { security: 1, diplomacy: 1 }, align: true },
  { id: "lb_t_003", text: "{partner}에서 온 무역 사절단이 {city:을} 방문했습니다.", tone: "good", effects: { economy: 1 } },
  { id: "lb_t_004", text: "{neighbor:와} 하천 공동 관리 협정을 맺었습니다.", tone: "good", effects: { environment: 1, diplomacy: 1 } },
  { id: "lb_t_005", text: "{power} 정부가 {short:의} 인권 상황에 우려를 표했습니다.", tone: "bad", effects: { diplomacy: -1 }, tags: ["authoritarian"] },
  { id: "lb_t_006", text: "당 기관지가 {leader}의 지도력을 칭송하는 사설을 실었습니다.", tone: "neutral", gov: ["party", "life"] },
  { id: "lb_t_007", text: "유가가 오르며 석유 수출 수입이 늘었습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.2, tags: ["oil"] },
  { id: "lb_t_008", text: "세계적 감염병으로 {city}의 거리가 한산해졌습니다.", tone: "bad", effects: { approval: -1 }, world: "w_pandemic" },
  { id: "lb_t_009", text: "{country}의 첫 번째 우주 발사체가 궤도에 올랐습니다.", tone: "good", effects: { economy: 1 }, countries: ["KOR"], minMonth: 24 },
  { id: "lb_t_010", text: "망가진 로그" },  // tone 없음 → neutral로 받아들임
  { id: 123, text: 456 }                      // 잘못된 항목 → 무시
]);

window.DECISIONS = (window.DECISIONS || []).concat([
  {
    id: "da_t_001", category: "economy", speaker: "재무장관", icon: "💼", title: "물가가 치솟습니다",
    text: "{title}님, 장바구니 물가가 가파르게 오르고 있습니다.",
    choices: [
      { label: "기준금리를 올린다", effects: { economy: -4, approval: 4 }, gdp: -0.6, ongoing: { months: 6, growth: -0.3 },
        followups: [{ after: 3, text: "금리 인상 석 달, 물가가 한풀 꺾였습니다.", tone: "good", effects: { approval: 2 } }],
        result: "물가 상승세가 꺾이기 시작했습니다." },
      { label: "지켜본다", effects: { economy: 2, approval: -5 }, result: "시장은 반겼지만 서민들의 원성이 커졌습니다." }
    ]
  },
  {
    id: "da_t_002", category: "approval", speaker: "복지부 장관", icon: "🏥", title: "아동 수당 확대",
    text: "{title}님, 아동 수당을 늘리자는 요구가 큽니다.", focus: ["welfare"],
    choices: [
      { label: "두 배로 늘린다", effects: { approval: 8, economy: -3 }, debt: 3, result: "부모들이 반겼습니다." },
      { label: "조금만 늘린다", effects: { approval: 3, economy: -1 }, debt: 1, result: "반응은 미지근했습니다." },
      { label: "늘리지 않는다", effects: { approval: -4, economy: 1 }, result: "실망하는 목소리가 컸습니다." }
    ]
  },
  {
    id: "db_t_003", category: "security", speaker: "국방장관", icon: "🛡️", title: "국경의 도발",
    text: "{title}님, {rival:이} 국경 근처에서 대규모 훈련을 벌이고 있습니다.",
    choices: [
      { label: "맞대응 훈련을 한다", effects: { security: 6, diplomacy: -4 }, result: "긴장은 높아졌지만 군의 사기는 올랐습니다." },
      { label: "대화를 제안한다", effects: { diplomacy: 5, security: -3 }, result: "{rival:은} 아직 답이 없습니다." }
    ]
  },
  {
    id: "db_t_004", category: "diplomacy", speaker: "외교장관", icon: "🤝", title: "정상 회담 제안",
    text: "{title}님, {ally}에서 정상 회담을 제안했습니다.", align: true,
    choices: [
      { label: "{ally:로} 날아간다", effects: { diplomacy: 6, approval: 2 }, result: "{ally:과}의 관계가 한층 가까워졌습니다." },
      { label: "실무 회담만 한다", effects: { diplomacy: 2 }, result: "조용히 실리를 챙겼습니다." }
    ]
  },
  {
    id: "da_t_005", category: "environment", speaker: "환경부 장관", icon: "🌿", title: "석탄 발전소 폐쇄",
    text: "{title}님, {city}의 낡은 석탄 발전소를 닫자는 안이 올라왔습니다.",
    choices: [
      { label: "닫는다", effects: { environment: 7, economy: -4 }, gdp: -0.3, result: "{city}의 하늘이 맑아졌습니다." },
      { label: "10년 더 돌린다", effects: { environment: -5, economy: 3 }, result: "전기 요금은 안정됐습니다." }
    ]
  },
  {
    id: "da_t_006", category: "politics", speaker: "법무장관", icon: "📜", title: "개헌 논의",
    text: "{title}님, 연임을 허용하는 개헌안이 발의됐습니다.", gov: ["single", "limited"], minMonth: 12,
    choices: [
      { label: "개헌을 추진한다", effects: { approval: -6, diplomacy: -2 }, setFlags: ["gov_amend"], result: "국민투표 끝에 개헌안이 통과됐습니다." },
      { label: "거부한다", effects: { approval: 4 }, result: "헌법을 지키겠다는 약속에 박수가 나왔습니다." }
    ]
  },
  {
    id: "da_t_007", category: "economy", speaker: "산업부 장관", icon: "🏭", title: "대형 공장 유치",
    text: "{title}님, {partner}의 기업이 {city}에 공장을 짓고 싶어 합니다.",
    choices: [
      { label: "유치한다", effects: { economy: 6, environment: -4 }, gdp: 1.0, setFlags: ["da_t_factory"], result: "{city}에 공사가 시작됐습니다." },
      { label: "거절한다", effects: { environment: 2, economy: -1 }, result: "기업은 다른 나라로 갔습니다." }
    ]
  },
  {
    id: "da_t_008", category: "environment", speaker: "환경부 장관", icon: "🏭", title: "공장 폐수 사고",
    text: "{title}님, 새 공장에서 폐수가 흘러나왔습니다.", requires: ["da_t_factory"],
    choices: [
      { label: "공장을 멈춘다", effects: { environment: 5, economy: -5 }, clearFlags: ["da_t_factory"], result: "공장이 멈췄습니다." },
      { label: "벌금만 매긴다", effects: { environment: -4, approval: -3 }, result: "주민들이 분노했습니다." }
    ]
  },
  {
    id: "db_t_009", category: "crisis", speaker: "비서실장", icon: "🚨", title: "대규모 시위",
    text: "{title}님, {capital} 광장에 수십만 명이 모였습니다.", priority: true, when: { approval: "<30" },
    choices: [
      { label: "직접 나가 대화한다", effects: { approval: 8, security: -3 }, result: "시위대 일부가 귀가했습니다." },
      { label: "내각을 바꾼다", effects: { approval: 5, economy: -2 }, result: "새 내각이 꾸려졌습니다." },
      { label: "강경 진압한다", effects: { security: 4, approval: -6, diplomacy: -5 }, result: "광장은 비었지만 분노는 남았습니다." }
    ]
  },
  {
    id: "db_t_010", category: "crisis", speaker: "보건장관", icon: "😷", title: "봉쇄 여부",
    text: "{title}님, 감염병이 {city}에서 빠르게 번지고 있습니다.", world: "w_pandemic",
    choices: [
      { label: "도시를 봉쇄한다", effects: { approval: -3, economy: -5 }, gdp: -1.0, result: "확산세가 꺾였습니다." },
      { label: "방역 수칙만 강화한다", effects: { approval: 2, economy: -1 }, result: "확산은 이어졌습니다." }
    ]
  },
  {
    id: "da_t_011", category: "politics", speaker: "대변인", icon: "🎤", title: "기자 회견",
    text: "{title}님, 정례 기자 회견 날입니다. 무엇을 강조할까요?", repeatable: true,
    choices: [
      { label: "경제 성과", effects: { economy: 1, approval: 1 }, result: "경제 이야기가 기사 제목이 됐습니다." },
      { label: "안보 태세", effects: { security: 2 }, result: "안보 이야기가 기사 제목이 됐습니다." },
      { label: "외교 일정", effects: { diplomacy: 2 }, result: "순방 계획이 화제가 됐습니다." },
      { label: "환경 정책", effects: { environment: 2 }, result: "환경 단체가 논평을 냈습니다." }
    ]
  },
  { id: "db_t_bad", title: "선택지가 없는 결정", choices: [] }   // 잘못된 항목 → 무시
]);

window.WORLD_EVENTS = (window.WORLD_EVENTS || []).concat([
  { id: "w_recession", title: "세계 경기침체", text: "세계 경기가 얼어붙었습니다. 주요국 성장률 전망이 줄줄이 내려갔습니다.",
    endText: "세계 경기가 바닥을 지나 회복세로 돌아섰습니다.", months: 18, growth: -2.0, effects: { economy: -3 }, tagGrowth: { export: -1 }, minMonth: 6 },
  { id: "w_pandemic", title: "새 감염병 유행", text: "세계보건기구가 새 호흡기 감염병의 세계적 유행을 선언했습니다.",
    endText: "감염병 유행이 잦아들었습니다.", months: 18, growth: -2.5, effects: { approval: -3 }, tagGrowth: { tourism: -3 }, minMonth: 6 },
  { id: "w_ai_boom", title: "AI 붐", text: "인공지능 투자 열풍이 세계를 휩쓸고 있습니다.",
    endText: "AI 투자 열기가 한풀 꺾였습니다.", months: 24, growth: 0.8, effects: { economy: 2 }, tagGrowth: { tech: 1.5 }, minMonth: 12 }
]);
