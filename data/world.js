// 로그 작가 B — 세계 사건 12개 (SPEC.md 5-6). id는 계약서에 정해진 그대로.
// growth: 진행 중 모든 나라 연 성장률 %p, tagGrowth: 해당 태그 나라 추가 %p, effects: 시작할 때 플레이어 한 번.
window.WORLD_EVENTS = (window.WORLD_EVENTS || []).concat([
  {
    id: "w_recession", title: "세계 경기침체",
    text: "국제통화기금이 세계 경제가 침체에 들어섰다고 발표했습니다.",
    endText: "세계 경기가 바닥을 지나 회복세로 돌아섰습니다.",
    months: 15, growth: -2.0, effects: { economy: -3, approval: -1 },
    tagGrowth: { export: -1.5, finance: -1, tourism: -1 },
    minMonth: 12, weight: 1
  },
  {
    id: "w_pandemic", title: "새 감염병 유행",
    text: "세계보건기구가 새 호흡기 감염병의 세계적 대유행을 선언했습니다.",
    endText: "세계보건기구가 감염병 비상사태 종료를 선언했습니다.",
    months: 18, growth: -2.5, effects: { approval: -2, economy: -2 },
    tagGrowth: { tourism: -4, aging: -0.5, tech: 0.5 },
    minMonth: 18, weight: 0.6
  },
  {
    id: "w_oil_spike", title: "유가 급등",
    text: "중동 공급 차질 우려로 국제 유가가 배럴당 130달러를 넘어섰습니다.",
    endText: "국제 유가가 진정되며 기름값 부담이 줄었습니다.",
    months: 12, growth: -1.0, effects: { approval: -2 },
    tagGrowth: { oil: 3, export: -0.5, island: -0.5 },
    minMonth: 6, weight: 1
  },
  {
    id: "w_oil_crash", title: "유가 폭락",
    text: "산유국들의 증산 경쟁으로 국제 유가가 배럴당 40달러 아래로 떨어졌습니다.",
    endText: "산유국들이 감산에 합의하며 유가가 제자리를 찾았습니다.",
    months: 12, growth: 0.5, effects: { economy: 1 },
    tagGrowth: { oil: -4 },
    minMonth: 6, weight: 1
  },
  {
    id: "w_ai_boom", title: "AI 붐",
    text: "인공지능 투자 열풍으로 세계 기술주가 사상 최고치를 경신했습니다.",
    endText: "AI 투자 열기가 식으며 기술주가 숨 고르기에 들어갔습니다.",
    months: 24, growth: 0.8, effects: { economy: 2 },
    tagGrowth: { tech: 1.5, finance: 0.5 },
    minMonth: 6, weight: 1
  },
  {
    id: "w_trade_war", title: "미중 무역전쟁",
    text: "미국과 중국이 서로의 수입품에 고율 관세를 매기며 무역전쟁에 들어갔습니다.",
    endText: "미국과 중국이 관세를 일부 되돌리는 합의에 서명했습니다.",
    months: 18, growth: -1.0, effects: { economy: -2, diplomacy: -1 },
    tagGrowth: { export: -2, superpower: -1, tech: -0.5 },
    minMonth: 12, weight: 1
  },
  {
    id: "w_far_war", title: "먼 곳의 큰 전쟁",
    text: "멀리 떨어진 지역에서 큰 전쟁이 터져 곡물과 에너지 가격이 치솟았습니다.",
    endText: "먼 곳의 전쟁이 휴전에 들어가며 국제 시장이 안정을 되찾았습니다.",
    months: 18, growth: -1.2, effects: { security: -2, economy: -1 },
    tagGrowth: { oil: 1.5, agriculture: 1, mining: 0.5, developing: -0.5 },
    minMonth: 12, weight: 0.8
  },
  {
    id: "w_heatwave", title: "기록적 폭염·가뭄",
    text: "세계기상기구가 올해가 관측 사상 가장 더운 해가 될 것이라고 경고했습니다.",
    endText: "기록적인 폭염과 가뭄이 한풀 꺾였습니다.",
    months: 9, growth: -0.6, effects: { environment: -3, approval: -1 },
    tagGrowth: { agriculture: -2, disaster: -0.5, developing: -0.5 },
    minMonth: 6, weight: 1
  },
  {
    id: "w_food_crisis", title: "식량 위기",
    text: "유엔식량농업기구의 세계 식량가격지수가 사상 최고치를 기록했습니다.",
    endText: "풍작 소식이 이어지며 국제 곡물 가격이 내려왔습니다.",
    months: 12, growth: -0.8, effects: { approval: -2 },
    tagGrowth: { developing: -1.5, arab: -0.5, agriculture: 1 },
    minMonth: 12, weight: 0.8
  },
  {
    id: "w_rate_hike", title: "미국 금리 급등",
    text: "미국 연준이 기준금리를 한 번에 0.75%p 올리며 강한 긴축에 나섰습니다.",
    endText: "미국 연준이 금리 인하로 돌아서며 자금 시장이 숨을 돌렸습니다.",
    months: 15, growth: -1.0, effects: { economy: -2 },
    tagGrowth: { developing: -1, finance: -0.5 },
    minMonth: 6, weight: 1
  },
  {
    id: "w_crypto_crash", title: "암호화폐 폭락",
    text: "대표 암호화폐 가격이 한 달 만에 60% 넘게 폭락했습니다.",
    endText: "암호화폐 시장의 공포가 가라앉았습니다.",
    months: 6, growth: -0.3, effects: { economy: -1, approval: -1 },
    tagGrowth: { finance: -1, tech: -0.5 },
    minMonth: 6, weight: 0.8
  },
  {
    id: "w_refugee", title: "대규모 난민 이동",
    text: "유엔난민기구가 고향을 떠난 사람의 수가 사상 최대라고 발표했습니다.",
    endText: "난민 이동이 차츰 잦아들고 국제 지원 체계가 자리를 잡았습니다.",
    months: 18, growth: -0.3, effects: { security: -1, diplomacy: 1 },
    tagGrowth: { conflict: -1, eu: -0.3 },
    minMonth: 12, weight: 0.8
  }
]);
