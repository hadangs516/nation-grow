// 로그 작가 B — 대외(실제 나라 이름 치환자)·지역·태그·정치 체제 로그
// 형식: SPEC.md 5-4, 치환자 5-7, 글쓰기 규칙 8. id 접두사 "lb_".
// 한 로그에는 되도록 한 종류의 필터만 단다(tags 또는 regions 또는 gov).
window.LOGS = (window.LOGS || []).concat([

  // ===================== 우방 {ally} (외교 노선으로 고른 나라) =====================
  { id: "lb_ally_001", text: "{ally:과}의 정상 통화에서 '전략적 동반자 관계'를 재확인했습니다.", tone: "good", effects: { diplomacy: 1 }, align: true, focus: ["diplomacy"] },
  { id: "lb_ally_002", text: "{ally} 외교장관이 {capital:을} 방문해 협력 확대를 약속했습니다.", tone: "good", effects: { diplomacy: 1 }, align: true, focus: ["diplomacy"] },
  { id: "lb_ally_003", text: "{ally:과} 맺은 무역 협정 덕분에 {export} 업계 주문이 늘었습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1, align: true, focus: ["growth"] },
  { id: "lb_ally_004", text: "{ally} 군과의 연합 훈련이 주민들의 소음 항의 속에 끝났습니다.", tone: "neutral", effects: { security: 1, approval: -1 }, align: true, focus: ["security"] },
  { id: "lb_ally_005", text: "{ally}에 지나치게 기댄다는 야당의 비판이 나왔습니다.", tone: "bad", effects: { approval: -1 }, align: true },
  { id: "lb_ally_006", text: "{ally} 정부가 우리 {export}에 새 관세를 매기겠다고 예고했습니다.", tone: "bad", effects: { economy: -1 }, align: true },
  { id: "lb_ally_007", text: "{ally}의 차관으로 {city} 고속도로 공사가 시작됐습니다.", tone: "good", effects: { economy: 1 }, debt: 0.5, align: true, tags: ["developing"] },
  { id: "lb_ally_008", text: "{ally:과} 대학 교환학생 정원을 두 배로 늘리기로 했습니다.", tone: "good", effects: { approval: 1 }, align: true, focus: ["tech", "diplomacy"] },
  { id: "lb_ally_009", text: "{ally} 정보기관과 공유한 첩보로 테러 음모를 미리 막았습니다.", tone: "good", effects: { security: 2 }, align: true, focus: ["security"] },
  { id: "lb_ally_010", text: "{ally} 대사가 우리 내정에 대해 발언해 논란이 일었습니다.", tone: "bad", effects: { diplomacy: -1, approval: -1 }, align: true },
  { id: "lb_ally_011", text: "{ally} 편향 외교에 반대하는 시위가 {capital}에서 열렸습니다.", tone: "bad", effects: { approval: -1 }, align: true },
  { id: "lb_ally_012", text: "{ally}에서 열린 국제 박람회에 우리 기업들이 대거 참가했습니다.", tone: "good", effects: { economy: 1 }, align: true, focus: ["growth"] },
  { id: "lb_ally_013", text: "{ally:과} 비자 면제 협정을 맺어 오가기가 한결 쉬워졌습니다.", tone: "good", effects: { approval: 1, diplomacy: 1 }, align: true, focus: ["diplomacy"] },
  { id: "lb_ally_014", text: "{ally} 정부가 유엔 표결에서 우리 입장을 지지했습니다.", tone: "good", effects: { diplomacy: 2 }, align: true, focus: ["diplomacy"] },
  { id: "lb_ally_015", text: "{ally:이} 첨단 장비 수출 통제에 동참하라고 요구했습니다.", tone: "bad", effects: { diplomacy: -1, economy: -1 }, align: true },
  { id: "lb_ally_016", text: "{ally}에서 일하는 우리 근로자들의 송금이 크게 늘었습니다.", tone: "good", effects: { economy: 1 }, align: true, tags: ["developing", "young"] },
  { id: "lb_ally_017", text: "{ally:과} 공동 개발한 관측 위성이 궤도에 올랐습니다.", tone: "good", effects: { economy: 1, approval: 1 }, align: true, tags: ["tech"], focus: ["tech"] },
  { id: "lb_ally_018", text: "{ally} 국빈 만찬에서 {title}의 연설이 기립 박수를 받았습니다.", tone: "good", effects: { approval: 1, diplomacy: 1 }, align: true },
  { id: "lb_ally_019", text: "{ally} 언론이 우리 정부의 인권 상황을 비판하는 기사를 냈습니다.", tone: "bad", effects: { diplomacy: -1 }, align: true },
  { id: "lb_ally_020", text: "{ally:과} 방공 장비 공동 구매 협정을 맺었습니다.", tone: "good", effects: { security: 2 }, debt: 0.3, align: true, focus: ["security"] },
  { id: "lb_ally_021", text: "{ally} 자본이 {capital} 부동산을 사들인다는 불만이 커졌습니다.", tone: "bad", effects: { approval: -1 }, align: true },
  { id: "lb_ally_022", text: "{ally:과} 에너지 장기 공급 계약을 맺어 한시름 덜었습니다.", tone: "good", effects: { economy: 1 }, align: true },
  { id: "lb_ally_023", text: "{ally}의 경기 둔화로 우리 수출 주문이 줄었습니다.", tone: "bad", effects: { economy: -1 }, gdp: -0.1, align: true, tags: ["export"] },
  { id: "lb_ally_024", text: "{ally} 정부가 우리 쪽 협력 사업 지원금을 줄였습니다.", tone: "bad", effects: { economy: -1 }, align: true, tags: ["developing"] },
  { id: "lb_ally_025", text: "{ally}에서 열린 우리 문화 주간 행사에 관객이 몰렸습니다.", tone: "good", effects: { diplomacy: 1 }, align: true },
  { id: "lb_ally_026", text: "{ally} 해군 함정이 우리 항구에 친선 기항했습니다.", tone: "neutral", effects: { security: 1 }, align: true, tags: ["island"] },
  { id: "lb_ally_027", text: "{ally:과} 핵심 광물 공급망 협정을 맺었습니다.", tone: "good", effects: { economy: 1 }, align: true, tags: ["mining"] },
  { id: "lb_ally_028", text: "{ally:과} 함께 국제 기후 기금에 돈을 내기로 했습니다.", tone: "neutral", effects: { environment: 1 }, debt: 0.2, align: true, focus: ["environment"] },
  { id: "lb_ally_029", text: "{ally} 정상이 어떤 위기에도 우리 편에 서겠다고 밝혔습니다.", tone: "good", effects: { diplomacy: 1, security: 1 }, align: true },
  { id: "lb_ally_030", text: "{ally} 쪽으로 기운 노선 탓에 다른 나라들의 시선이 차가워졌습니다.", tone: "bad", effects: { diplomacy: -1 }, align: true },
  { id: "lb_ally_031", text: "{ally}행 직항 노선이 새로 열려 관광객이 늘었습니다.", tone: "good", effects: { economy: 1 }, align: true, tags: ["tourism"] },
  { id: "lb_ally_032", text: "{ally} 기술진이 {city} 전력망 현대화 사업을 맡았습니다.", tone: "good", effects: { economy: 1 }, align: true, tags: ["developing"] },
  { id: "lb_ally_033", text: "{ally} 중앙은행과 통화 스와프 규모를 늘렸습니다.", tone: "good", effects: { economy: 1 }, align: true },
  { id: "lb_ally_034", text: "{ally} 군과 공동 순찰 중 사고가 나 병사 두 명이 다쳤습니다.", tone: "bad", effects: { security: -1 }, align: true, focus: ["security"] },
  { id: "lb_ally_035", text: "{ally:과}의 청소년 교류 캠프에 신청자가 몰렸습니다.", tone: "neutral", effects: { diplomacy: 1 }, align: true },

  // ===================== 경쟁국 {rival} =====================
  { id: "lb_rival_001", text: "{rival} 정찰기가 우리 영공 근처까지 접근했다가 돌아갔습니다.", tone: "bad", effects: { security: -1 }, focus: ["security"] },
  { id: "lb_rival_002", text: "{rival} 쪽 소행으로 보이는 해킹에 정부 누리집이 마비됐습니다.", tone: "bad", effects: { security: -1, approval: -1 } },
  { id: "lb_rival_003", text: "{rival:을} 위해 정보를 넘긴 혐의자가 {city}에서 체포됐습니다.", tone: "neutral", effects: { security: 1 }, focus: ["security"] },
  { id: "lb_rival_004", text: "{rival:과}의 축구 경기에서 이겨 거리마다 환호가 터졌습니다.", tone: "good", effects: { approval: 2 } },
  { id: "lb_rival_005", text: "{rival:과}의 축구 경기에서 져 대표팀 감독 경질론이 나왔습니다.", tone: "bad", effects: { approval: -1 } },
  { id: "lb_rival_006", text: "{rival:과} 물밑 대화 창구를 다시 열었다는 보도가 나왔습니다.", tone: "neutral", effects: { diplomacy: 1 }, focus: ["diplomacy"] },
  { id: "lb_rival_007", text: "{rival} 정부가 우리 {export} 수입을 갑자기 막았습니다.", tone: "bad", effects: { economy: -1 }, gdp: -0.1 },
  { id: "lb_rival_008", text: "{rival} 언론이 {title}의 발언을 거세게 비난했습니다.", tone: "neutral", effects: { approval: 1, diplomacy: -1 } },
  { id: "lb_rival_009", text: "{rival:과}의 긴장 속에 국방비를 늘리자는 여론이 커졌습니다.", tone: "neutral", effects: { security: 1 }, debt: 0.3, focus: ["security"] },
  { id: "lb_rival_010", text: "{rival:과} 억류자 맞교환에 합의했습니다.", tone: "good", effects: { diplomacy: 1, approval: 1 }, focus: ["diplomacy"] },
  { id: "lb_rival_011", text: "{rival} 외교관 두 명을 간첩 혐의로 추방했습니다.", tone: "neutral", effects: { security: 1, diplomacy: -1 } },
  { id: "lb_rival_012", text: "{rival} 정부가 우리 외교관 두 명을 맞추방했습니다.", tone: "bad", effects: { diplomacy: -1 } },
  { id: "lb_rival_013", text: "{rival} 대표와 국제회의장에서 악수하는 사진이 화제가 됐습니다.", tone: "neutral", effects: { diplomacy: 1 } },
  { id: "lb_rival_014", text: "{rival}에 억류됐던 우리 국민이 풀려나 돌아왔습니다.", tone: "good", effects: { approval: 1 } },
  { id: "lb_rival_015", text: "{rival:이} 대규모 군사 훈련을 시작해 경계 태세를 높였습니다.", tone: "bad", effects: { security: -1 }, focus: ["security"] },
  { id: "lb_rival_016", text: "{rival} 배후로 의심되는 가짜 뉴스 계정 수천 개가 적발됐습니다.", tone: "neutral", effects: { security: 1 } },
  { id: "lb_rival_017", text: "{rival} 예술단의 공연이 오랜만에 {capital}에서 열려 매진됐습니다.", tone: "good", effects: { diplomacy: 1 } },
  { id: "lb_rival_018", text: "{rival:과}의 관계 개선 기대감에 증시가 올랐습니다.", tone: "good", effects: { economy: 1 } },
  { id: "lb_rival_019", text: "{rival:이} 국제기구에서 우리 후보의 선출을 가로막았습니다.", tone: "bad", effects: { diplomacy: -1 } },
  { id: "lb_rival_020", text: "{rival:과}의 핫라인 통화로 우발 충돌을 막았습니다.", tone: "good", effects: { security: 1 }, focus: ["security", "diplomacy"] },
  { id: "lb_rival_021", text: "{rival} 쪽 무인기가 영공을 침범했다가 격추됐습니다.", tone: "bad", effects: { security: -1 }, tags: ["divided", "conflict"], focus: ["security"] },
  { id: "lb_rival_022", text: "{rival:과}의 분쟁 지역 문제를 두고 국제 중재가 시작됐습니다.", tone: "neutral", effects: { diplomacy: 1 }, tags: ["divided"] },
  { id: "lb_rival_023", text: "{rival} 지도부가 우리와 대화할 뜻이 있다고 밝혔습니다.", tone: "good", effects: { diplomacy: 1 }, focus: ["diplomacy"] },
  { id: "lb_rival_024", text: "{rival:과} 두 나라 학자들이 공동 역사 연구 모임을 열었습니다.", tone: "neutral", effects: { diplomacy: 1 } },
  { id: "lb_rival_025", text: "{rival:이} 미사일을 시험 발사해 국민 불안이 커졌습니다.", tone: "bad", effects: { security: -1, approval: -1 }, tags: ["divided", "nuclear", "conflict"] },
  { id: "lb_rival_026", text: "{rival} 선수단이 국제 대회에서 우리 국기에 예를 갖춰 박수를 받았습니다.", tone: "good", effects: { diplomacy: 1 } },

  // ===================== 이웃 {neighbor} =====================
  { id: "lb_nb_001", text: "{neighbor:로} 가는 화물 통관 절차가 간소화됐습니다.", tone: "good", effects: { economy: 1 }, focus: ["growth"] },
  { id: "lb_nb_002", text: "{neighbor}에서 일자리를 찾아온 이주 노동자가 크게 늘었습니다.", tone: "neutral", effects: { economy: 1, approval: -1 } },
  { id: "lb_nb_003", text: "{neighbor:과} 함께 여는 문화 축제가 {city}에서 열렸습니다.", tone: "good", effects: { diplomacy: 1 } },
  { id: "lb_nb_004", text: "{neighbor:과} 강물 사용량을 두고 신경전이 벌어졌습니다.", tone: "bad", effects: { diplomacy: -1 }, regions: ["central_asia", "africa", "south_asia", "middle_east"] },
  { id: "lb_nb_005", text: "{neighbor} 정부와 송전망을 잇는 사업에 합의했습니다.", tone: "good", effects: { economy: 1 } },
  { id: "lb_nb_006", text: "{neighbor} 쇼핑객이 몰려 {city} 상점가가 북적였습니다.", tone: "good", effects: { economy: 1 } },
  { id: "lb_nb_007", text: "{neighbor}에서 번진 가축 전염병을 막으려 검역을 강화했습니다.", tone: "bad", effects: { economy: -1 }, tags: ["agriculture"] },
  { id: "lb_nb_008", text: "{neighbor}의 정치 혼란으로 피란민이 넘어오기 시작했습니다.", tone: "bad", effects: { security: -1, approval: -1 } },
  { id: "lb_nb_009", text: "{neighbor:과} 밀수 단속 공동 작전을 벌여 큰 성과를 냈습니다.", tone: "good", effects: { security: 1 }, focus: ["security"] },
  { id: "lb_nb_010", text: "{neighbor} 정상과 {city}에서 만나 협력 의정서에 서명했습니다.", tone: "good", effects: { diplomacy: 1 }, focus: ["diplomacy"] },
  { id: "lb_nb_011", text: "{neighbor} 쪽 공장 매연이 넘어와 대기 질이 나빠졌습니다.", tone: "bad", effects: { environment: -1 }, regions: ["east_asia", "south_asia", "southeast_asia", "europe"] },
  { id: "lb_nb_012", text: "{neighbor:과} 국경 철도를 잇는 타당성 조사를 시작했습니다.", tone: "neutral", effects: { economy: 1 }, tags: ["landlocked"] },
  { id: "lb_nb_013", text: "{neighbor} 항구 이용료가 올라 수입 물가가 뛰었습니다.", tone: "bad", effects: { economy: -1 }, tags: ["landlocked"] },
  { id: "lb_nb_014", text: "{neighbor:과}의 국경 지대에서 경비대끼리 몸싸움이 벌어졌습니다.", tone: "bad", effects: { security: -1 }, tags: ["landlocked"] },
  { id: "lb_nb_015", text: "{neighbor:과} 산불 진화 장비를 나눠 쓰기로 했습니다.", tone: "good", effects: { environment: 1 }, focus: ["environment"] },
  { id: "lb_nb_016", text: "{neighbor} 화폐 가치가 급락해 우리 수출 주문이 줄었습니다.", tone: "bad", effects: { economy: -1 } },
  { id: "lb_nb_017", text: "{neighbor} 학생들의 {capital} 유학이 늘어 대학가가 활기를 띠었습니다.", tone: "good", effects: { diplomacy: 1 } },
  { id: "lb_nb_018", text: "{neighbor:과}의 어업 협정이 타결돼 어민들이 안도했습니다.", tone: "good", effects: { economy: 1 }, tags: ["island"] },
  { id: "lb_nb_019", text: "{neighbor} 쪽 댐 방류로 하류 마을이 물에 잠겼습니다.", tone: "bad", effects: { approval: -1, environment: -1 }, regions: ["south_asia", "southeast_asia", "africa", "central_asia"] },
  { id: "lb_nb_020", text: "{neighbor} 정부가 우리 노동자 비자 발급을 까다롭게 바꿨습니다.", tone: "bad", effects: { economy: -1 }, tags: ["developing"] },
  { id: "lb_nb_021", text: "{neighbor:과} 함께 철새 보호구역을 지정했습니다.", tone: "good", effects: { environment: 1 }, focus: ["environment"] },
  { id: "lb_nb_022", text: "{neighbor:과}의 친선 축구 경기가 축제처럼 끝났습니다.", tone: "good", effects: { diplomacy: 1 } },
  { id: "lb_nb_023", text: "{neighbor}에서 들어온 값싼 농산물에 농민들이 시위를 벌였습니다.", tone: "bad", effects: { approval: -1 }, tags: ["agriculture"] },
  { id: "lb_nb_024", text: "{neighbor:과} 여름철 강물 배분 합의를 새로 맺었습니다.", tone: "good", effects: { diplomacy: 1, environment: 1 }, regions: ["central_asia"] },

  // ===================== 교역국 {partner} =====================
  { id: "lb_ptn_001", text: "{partner:과}의 무역 협정이 정식으로 발효됐습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1, focus: ["growth"] },
  { id: "lb_ptn_002", text: "{partner} 관광객이 사상 최대를 기록했습니다.", tone: "good", effects: { economy: 1 }, tags: ["tourism"] },
  { id: "lb_ptn_003", text: "{partner} 투자 기업이 {city}에 공장을 짓기로 했습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1, focus: ["growth"] },
  { id: "lb_ptn_004", text: "{partner:로} 가는 화물이 물류 대란에 묶여 수출 업계가 애를 태웠습니다.", tone: "bad", effects: { economy: -1 } },
  { id: "lb_ptn_005", text: "{partner} 중앙은행과 자국 통화 결제를 늘리기로 합의했습니다.", tone: "neutral", effects: { economy: 1 }, tags: ["finance"] },
  { id: "lb_ptn_006", text: "{partner}의 수입 규제 강화로 {export} 업계가 긴장했습니다.", tone: "bad", effects: { economy: -1 }, tags: ["export"] },
  { id: "lb_ptn_007", text: "{partner} 바이어들이 {capital} 박람회에서 대량 주문을 냈습니다.", tone: "good", effects: { economy: 1 } },
  { id: "lb_ptn_008", text: "{partner} 정부가 우리 농산물 검역 기준을 완화했습니다.", tone: "good", effects: { economy: 1 }, tags: ["agriculture"] },
  { id: "lb_ptn_009", text: "{partner} 국부펀드가 우리 인프라 채권에 투자했습니다.", tone: "good", effects: { economy: 1 } },
  { id: "lb_ptn_010", text: "{partner} 기업의 대규모 감원 소식에 {city} 협력 공장이 술렁였습니다.", tone: "bad", effects: { economy: -1, approval: -1 } },
  { id: "lb_ptn_011", text: "{partner} 정부와 이중과세 방지 협정에 서명했습니다.", tone: "neutral", effects: { economy: 1 }, tags: ["finance"] },
  { id: "lb_ptn_012", text: "{partner} 관광객 바가지 요금 사건이 보도돼 망신을 샀습니다.", tone: "bad", effects: { diplomacy: -1 }, tags: ["tourism"] },
  { id: "lb_ptn_013", text: "{partner}에서 우리 드라마가 인기를 끌며 호감도가 올랐습니다.", tone: "good", effects: { diplomacy: 1 } },
  { id: "lb_ptn_014", text: "{partner:과}의 무역 적자가 커져 재협상 요구가 나왔습니다.", tone: "bad", effects: { economy: -1 } },
  { id: "lb_ptn_015", text: "{partner:과} 원유 장기 공급 계약을 갱신했습니다.", tone: "good", effects: { economy: 1 }, tags: ["oil"] },
  { id: "lb_ptn_016", text: "{partner} 투자자들이 새 광산 탐사권을 따냈습니다.", tone: "neutral", effects: { economy: 1, environment: -1 }, tags: ["mining"] },
  { id: "lb_ptn_017", text: "{partner} 화폐 약세로 {export} 가격 경쟁력이 떨어졌습니다.", tone: "bad", effects: { economy: -1 }, tags: ["export"] },
  { id: "lb_ptn_018", text: "{partner} 정부가 우리 학생 1천 명에게 장학금을 주기로 했습니다.", tone: "good", effects: { approval: 1 }, tags: ["developing"] },
  { id: "lb_ptn_019", text: "{partner:과}의 화물 직항 노선이 생겨 신선 농산물 수출이 늘었습니다.", tone: "good", effects: { economy: 1 }, tags: ["agriculture"] },
  { id: "lb_ptn_020", text: "{partner}에서 들여온 위조 상품이 대거 압수됐습니다.", tone: "neutral", effects: { security: 1 } },
  { id: "lb_ptn_021", text: "{partner} 쪽 수요 덕분에 {export} 부문 실적이 분기 최고를 찍었습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1 },
  { id: "lb_ptn_022", text: "{partner} 정상이 {city} 공업단지를 둘러봤습니다.", tone: "neutral", effects: { diplomacy: 1 } },
  { id: "lb_ptn_023", text: "{partner} 정부 조달 시장이 우리 기업에 문을 열었습니다.", tone: "good", effects: { economy: 1 } },

  // ===================== 강대국 {power} =====================
  { id: "lb_pow_001", text: "{power} 정상이 {capital:을} 국빈 방문했습니다.", tone: "good", effects: { diplomacy: 2 }, focus: ["diplomacy"] },
  { id: "lb_pow_002", text: "{power} 정부가 인권 문제를 이유로 제재를 경고했습니다.", tone: "bad", effects: { diplomacy: -1, economy: -1 }, tags: ["authoritarian"] },
  { id: "lb_pow_003", text: "{power:이} {city} 개발 사업에 대규모 원조를 약속했습니다.", tone: "good", effects: { economy: 1 }, tags: ["developing"] },
  { id: "lb_pow_004", text: "{power} 외교장관이 우리에게 자기편에 서 달라고 공개 요청했습니다.", tone: "neutral", effects: { diplomacy: -1 }, focus: ["diplomacy"] },
  { id: "lb_pow_005", text: "{power:과}의 정상회담에서 투자 협정이 체결됐습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1 },
  { id: "lb_pow_006", text: "{power} 의회에 우리 기업 제재 법안이 발의됐습니다.", tone: "bad", effects: { economy: -1 } },
  { id: "lb_pow_007", text: "{power} 군함이 근해를 지나가며 존재감을 드러냈습니다.", tone: "neutral", effects: { security: -1 }, tags: ["island"] },
  { id: "lb_pow_008", text: "{power} 언론이 우리 경제의 성장세를 집중 조명했습니다.", tone: "good", effects: { diplomacy: 1 } },
  { id: "lb_pow_009", text: "{power} 대사관이 우리 선거의 공정성에 우려를 표했습니다.", tone: "bad", effects: { diplomacy: -1 }, gov: ["open"] },
  { id: "lb_pow_010", text: "{power}에서 보낸 백신과 의약품이 {capital}에 도착했습니다.", tone: "good", effects: { approval: 1 }, tags: ["developing"] },
  { id: "lb_pow_011", text: "{power:과} 원자력 발전 협력 협상을 시작했습니다.", tone: "neutral", effects: { economy: 1 } },
  { id: "lb_pow_012", text: "{power:이} 우리 기업들을 수출 통제 명단에 올렸습니다.", tone: "bad", effects: { economy: -1 }, tags: ["tech"] },
  { id: "lb_pow_013", text: "{power} 정상과의 통화가 30분 넘게 이어졌다는 보도가 나왔습니다.", tone: "neutral", effects: { diplomacy: 1 } },
  { id: "lb_pow_014", text: "{power} 정부가 {capital}에서 열린 안보 회의에 대표단을 보냈습니다.", tone: "neutral", effects: { security: 1 } },
  { id: "lb_pow_015", text: "{power:과} 손잡은 신공항 사업에 '부채의 덫' 논란이 일었습니다.", tone: "bad", effects: { approval: -1 }, debt: 0.5, tags: ["developing"] },
  { id: "lb_pow_016", text: "{power} 해군과의 합동 해상 구조 훈련을 무사히 마쳤습니다.", tone: "neutral", effects: { security: 1 }, tags: ["island"] },
  { id: "lb_pow_017", text: "{power:이} 우리 국방장관을 초청해 무기 판매를 제안했습니다.", tone: "neutral", effects: { security: 1 }, debt: 0.3, focus: ["security"] },
  { id: "lb_pow_018", text: "{power} 정상이 우리를 '믿을 만한 친구'라고 불렀습니다.", tone: "good", effects: { diplomacy: 1 } },
  { id: "lb_pow_019", text: "{power} 외교장관의 방문이 예고 없이 취소됐습니다.", tone: "bad", effects: { diplomacy: -1 } },
  { id: "lb_pow_020", text: "{power:과} 전략 무기 감축 실무 회담을 열었습니다.", tone: "neutral", effects: { security: 1 }, tags: ["nuclear"] },
  { id: "lb_pow_021", text: "{power} 원조 기관이 {city} 병원 신축 비용을 대기로 했습니다.", tone: "good", effects: { approval: 1 }, tags: ["small"] },

  // ===================== 지역: 동아시아 =====================
  { id: "lb_reg_ea_001", text: "봄철 황사가 몰려와 {capital}에 외출 자제 권고가 내려졌습니다.", tone: "bad", effects: { environment: -1, approval: -1 }, regions: ["east_asia"], note: "황사는 주로 몽골과 중국 북부의 사막·건조 지대에서 일어납니다 (기상청)" },
  { id: "lb_reg_ea_002", text: "겨울 한파로 난방비 부담이 커졌다는 불만이 이어졌습니다.", tone: "bad", effects: { approval: -1 }, regions: ["east_asia"] },
  { id: "lb_reg_ea_003", text: "동아시아 반도체 공급망 회의에 우리 대표단이 참석했습니다.", tone: "neutral", effects: { economy: 1 }, regions: ["east_asia"] },
  { id: "lb_reg_ea_004", text: "여름 집중호우로 {city} 일대 도로가 물에 잠겼습니다.", tone: "bad", effects: { economy: -1 }, regions: ["east_asia"] },
  { id: "lb_reg_ea_005", text: "동아시아 단체 관광객이 늘며 {city} 숙박업이 호황을 누렸습니다.", tone: "good", effects: { economy: 1 }, regions: ["east_asia"] },
  { id: "lb_reg_ea_006", text: "미세먼지 저감을 위한 동아시아 환경장관 회의가 열렸습니다.", tone: "good", effects: { environment: 1 }, regions: ["east_asia"], focus: ["environment"] },

  // ===================== 지역: 동남아시아 =====================
  { id: "lb_reg_sea_001", text: "산불 연무가 국경을 넘어와 {city} 학교들이 휴교했습니다.", tone: "bad", effects: { environment: -1, approval: -1 }, regions: ["southeast_asia"] },
  { id: "lb_reg_sea_002", text: "아세안 정상회의에서 {title}의 디지털 경제 협력 제안이 주목받았습니다.", tone: "good", effects: { diplomacy: 1 }, regions: ["southeast_asia"], focus: ["diplomacy"] },
  { id: "lb_reg_sea_003", text: "몬순 폭우로 {city} 저지대 마을 수천 가구가 침수됐습니다.", tone: "bad", effects: { approval: -1, economy: -1 }, regions: ["southeast_asia"] },
  { id: "lb_reg_sea_004", text: "쌀값이 올라 농가는 웃고 도시 가계는 울상을 지었습니다.", tone: "neutral", effects: { economy: 1, approval: -1 }, regions: ["southeast_asia"] },
  { id: "lb_reg_sea_005", text: "동남아 저가 항공 노선이 늘어 {city} 관광이 활기를 띠었습니다.", tone: "good", effects: { economy: 1 }, regions: ["southeast_asia"] },
  { id: "lb_reg_sea_006", text: "아세안 역내 관세 인하로 {export} 업계 판로가 넓어졌습니다.", tone: "good", effects: { economy: 1 }, regions: ["southeast_asia"] },

  // ===================== 지역: 남아시아 =====================
  { id: "lb_reg_sa_001", text: "몬순이 평년보다 늦게 와 농민들의 애가 탔습니다.", tone: "bad", effects: { economy: -1 }, regions: ["south_asia"], note: "인도는 연 강수량의 약 4분의 3이 6~9월 남서 몬순 때 내립니다 (인도 기상청)" },
  { id: "lb_reg_sa_002", text: "몬순 비가 넉넉히 내려 올해 농사 전망이 밝아졌습니다.", tone: "good", effects: { economy: 1, approval: 1 }, regions: ["south_asia"] },
  { id: "lb_reg_sa_003", text: "기록적 폭염으로 한낮 야외 노동을 금지했습니다.", tone: "bad", effects: { approval: -1 }, regions: ["south_asia"] },
  { id: "lb_reg_sa_004", text: "크리켓 대표팀의 국제 대회 승리에 온 나라가 들썩였습니다.", tone: "good", effects: { approval: 2 }, regions: ["south_asia"] },
  { id: "lb_reg_sa_005", text: "걸프 지역에서 일하는 근로자들의 송금이 사상 최대를 기록했습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1, regions: ["south_asia"] },
  { id: "lb_reg_sa_006", text: "히말라야 빙하 감소를 다룬 국제 보고서가 경각심을 불렀습니다.", tone: "neutral", effects: { environment: 1 }, regions: ["south_asia"] },

  // ===================== 지역: 중앙아시아 =====================
  { id: "lb_reg_ca_001", text: "아랄해 복원 국제 회의에 우리 대표단이 참석했습니다.", tone: "neutral", effects: { environment: 1 }, regions: ["central_asia"], note: "아랄해는 1960년대부터 강물을 관개에 돌리면서 크게 줄었습니다 (유엔환경계획)" },
  { id: "lb_reg_ca_002", text: "해외 이주 노동자 송금이 줄어 지방 가계가 어려워졌습니다.", tone: "bad", effects: { economy: -1 }, regions: ["central_asia"] },
  { id: "lb_reg_ca_003", text: "유라시아 횡단 화물열차가 {city:을} 거쳐 가며 물류 수입이 늘었습니다.", tone: "good", effects: { economy: 1 }, regions: ["central_asia"] },
  { id: "lb_reg_ca_004", text: "겨울 혹한에 난방 연료가 모자라 일부 지역이 정전됐습니다.", tone: "bad", effects: { approval: -1 }, regions: ["central_asia"] },
  { id: "lb_reg_ca_005", text: "실크로드 유적 관광객이 늘어 {city} 게스트하우스가 붐볐습니다.", tone: "good", effects: { economy: 1 }, regions: ["central_asia"] },

  // ===================== 지역: 중동 =====================
  { id: "lb_reg_me_001", text: "모래폭풍이 {capital:을} 덮쳐 항공편이 줄줄이 결항됐습니다.", tone: "bad", effects: { economy: -1 }, regions: ["middle_east"] },
  { id: "lb_reg_me_002", text: "한낮 기온이 50도 가까이 올라 야외 노동이 금지됐습니다.", tone: "bad", effects: { approval: -1 }, regions: ["middle_east"] },
  { id: "lb_reg_me_003", text: "해수 담수화 공장이 새로 가동돼 물 부족에 숨통이 트였습니다.", tone: "good", effects: { environment: 1, approval: 1 }, regions: ["middle_east"] },
  { id: "lb_reg_me_004", text: "호르무즈 해협 긴장으로 해상 보험료가 뛰었습니다.", tone: "bad", effects: { economy: -1 }, regions: ["middle_east"], note: "세계 석유 소비량의 약 5분의 1이 호르무즈 해협을 지납니다 (미국 에너지정보청)" },
  { id: "lb_reg_me_005", text: "지역 평화 회담이 {capital}에서 열려 세계의 이목이 쏠렸습니다.", tone: "good", effects: { diplomacy: 2 }, regions: ["middle_east"], focus: ["diplomacy"] },
  { id: "lb_reg_me_006", text: "중동 물 협력 회의에서 공동 수자원 연구에 합의했습니다.", tone: "good", effects: { environment: 1 }, regions: ["middle_east"] },

  // ===================== 지역: 유럽 =====================
  { id: "lb_reg_eu_001", text: "유럽을 덮친 폭염에 {city} 곳곳에 무더위 쉼터가 문을 열었습니다.", tone: "neutral", effects: { approval: 1, environment: -1 }, regions: ["europe"] },
  { id: "lb_reg_eu_002", text: "겨울 에너지 가격이 뛰어 난방비 지원 요구가 커졌습니다.", tone: "bad", effects: { approval: -1 }, regions: ["europe"] },
  { id: "lb_reg_eu_003", text: "유럽 축구 대회 본선 진출에 {capital} 광장이 축제 분위기였습니다.", tone: "good", effects: { approval: 2 }, regions: ["europe"] },
  { id: "lb_reg_eu_004", text: "유럽 저가 항공 노선이 늘어 {city} 관광객이 많아졌습니다.", tone: "good", effects: { economy: 1 }, regions: ["europe"] },
  { id: "lb_reg_eu_005", text: "유럽 안보 회의에서 {title}의 연설이 주목을 받았습니다.", tone: "good", effects: { diplomacy: 1 }, regions: ["europe"], focus: ["diplomacy", "security"] },
  { id: "lb_reg_eu_006", text: "유럽 각국의 난민 분담 논의에 우리 정부도 의견을 냈습니다.", tone: "neutral", effects: { diplomacy: 1 }, regions: ["europe"] },

  // ===================== 지역: 아프리카 =====================
  { id: "lb_reg_af_001", text: "우기가 일찍 시작돼 파종을 서두르는 농가가 많았습니다.", tone: "neutral", effects: { economy: 1 }, regions: ["africa"] },
  { id: "lb_reg_af_002", text: "아프리카 대륙 자유무역지대 관세 인하로 역내 교역이 늘었습니다.", tone: "good", effects: { economy: 1 }, regions: ["africa"], note: "아프리카 대륙 자유무역지대는 2021년 1월 교역을 시작했습니다 (아프리카연합)" },
  { id: "lb_reg_af_003", text: "휴대전화 송금 서비스가 시골 장터까지 퍼졌습니다.", tone: "good", effects: { economy: 1 }, regions: ["africa"] },
  { id: "lb_reg_af_004", text: "메뚜기 떼가 농경지를 휩쓸어 긴급 방제에 나섰습니다.", tone: "bad", effects: { economy: -1 }, regions: ["africa"] },
  { id: "lb_reg_af_005", text: "아프리카연합 정상회의에서 우리 정부가 평화 중재안을 냈습니다.", tone: "good", effects: { diplomacy: 1 }, regions: ["africa"], focus: ["diplomacy"] },
  { id: "lb_reg_af_006", text: "청년들이 몰리는 {capital}에 새 기술 창업 단지가 문을 열었습니다.", tone: "good", effects: { economy: 1 }, regions: ["africa"], note: "아프리카는 중위 연령이 약 19세로 가장 젊은 대륙입니다 (유엔)" },

  // ===================== 지역: 북아메리카 =====================
  { id: "lb_reg_na_001", text: "대형 산불 연기가 퍼져 {city} 하늘이 며칠째 뿌옇게 변했습니다.", tone: "bad", effects: { environment: -1 }, regions: ["north_america"] },
  { id: "lb_reg_na_002", text: "폭풍이 휩쓸고 간 {city}에 복구 인력이 투입됐습니다.", tone: "bad", effects: { economy: -1 }, regions: ["north_america"] },
  { id: "lb_reg_na_003", text: "북미 공급망 재편으로 {city} 공장 투자가 늘었습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1, regions: ["north_america"] },
  { id: "lb_reg_na_004", text: "기록적인 한파로 전력 수요가 치솟아 순환 정전이 있었습니다.", tone: "bad", effects: { approval: -1 }, regions: ["north_america"] },
  { id: "lb_reg_na_005", text: "북미 정상들이 국경 관리와 마약 단속 공조를 논의했습니다.", tone: "neutral", effects: { security: 1 }, regions: ["north_america"] },
  { id: "lb_reg_na_006", text: "허리케인 시즌을 앞두고 해안 대피 계획을 점검했습니다.", tone: "neutral", effects: { security: 1 }, regions: ["north_america"] },

  // ===================== 지역: 중남미 =====================
  { id: "lb_reg_la_001", text: "엘니뇨 여파로 가뭄과 홍수가 번갈아 와 농사를 망쳤습니다.", tone: "bad", effects: { economy: -1 }, regions: ["latin_america"] },
  { id: "lb_reg_la_002", text: "국제 곡물·커피 가격이 올라 수출 농가가 웃었습니다.", tone: "good", effects: { economy: 1 }, regions: ["latin_america"] },
  { id: "lb_reg_la_003", text: "해외 이민자들의 송금이 사상 최대를 기록했습니다.", tone: "good", effects: { economy: 1 }, regions: ["latin_america"] },
  { id: "lb_reg_la_004", text: "월드컵 지역 예선 승리에 {capital} 거리가 인파로 가득 찼습니다.", tone: "good", effects: { approval: 2 }, regions: ["latin_america"] },
  { id: "lb_reg_la_005", text: "중남미 정상회의에서 마약 조직 대응 공조에 합의했습니다.", tone: "good", effects: { security: 1 }, regions: ["latin_america"], focus: ["security"] },
  { id: "lb_reg_la_006", text: "우기 폭우로 {city} 외곽 산비탈 마을에 산사태가 났습니다.", tone: "bad", effects: { approval: -1 }, regions: ["latin_america"] },

  // ===================== 지역: 카리브 =====================
  { id: "lb_reg_cb_001", text: "허리케인이 스쳐 지나가며 {city} 해안 시설이 부서졌습니다.", tone: "bad", effects: { economy: -1 }, regions: ["caribbean"], note: "대서양 허리케인 시즌은 6월 1일부터 11월 30일까지입니다 (미국 국립허리케인센터)" },
  { id: "lb_reg_cb_002", text: "사하라 먼지가 대서양을 건너와 하늘이 누렇게 변했습니다.", tone: "neutral", effects: { environment: -1 }, regions: ["caribbean"], note: "사하라 먼지는 해마다 대서양을 건너 카리브해까지 날아옵니다 (NASA)" },
  { id: "lb_reg_cb_003", text: "해변을 뒤덮은 모자반 해초를 치우느라 관광지가 애를 먹었습니다.", tone: "bad", effects: { economy: -1 }, regions: ["caribbean"] },
  { id: "lb_reg_cb_004", text: "크루즈선 기항이 늘어 {capital} 항구 상점가가 북적였습니다.", tone: "good", effects: { economy: 1 }, regions: ["caribbean"] },
  { id: "lb_reg_cb_005", text: "카리브해 국가들과 기후 피해 보상 기금을 함께 요구했습니다.", tone: "neutral", effects: { diplomacy: 1 }, regions: ["caribbean"], focus: ["diplomacy", "environment"] },
  { id: "lb_reg_cb_006", text: "해외 동포들의 연말 귀향으로 {city}의 소비가 늘었습니다.", tone: "good", effects: { economy: 1 }, regions: ["caribbean"] },

  // ===================== 지역: 오세아니아 =====================
  { id: "lb_reg_oc_001", text: "사이클론 경보가 내려져 {city} 주민들이 대피소로 몸을 피했습니다.", tone: "bad", effects: { economy: -1 }, regions: ["oceania"] },
  { id: "lb_reg_oc_002", text: "태평양도서국포럼에서 해수면 상승 대응을 강하게 촉구했습니다.", tone: "neutral", effects: { diplomacy: 1 }, regions: ["oceania"], note: "태평양도서국포럼은 1971년에 출범했습니다" },
  { id: "lb_reg_oc_003", text: "참치 어업 허가료 수입이 늘어 나라 살림에 보탬이 됐습니다.", tone: "good", effects: { economy: 1 }, regions: ["oceania"] },
  { id: "lb_reg_oc_004", text: "산호초 백화 현상이 심해졌다는 조사 결과가 나왔습니다.", tone: "bad", effects: { environment: -1 }, regions: ["oceania"] },
  { id: "lb_reg_oc_005", text: "럭비 대표팀의 국제 대회 선전에 온 나라가 들썩였습니다.", tone: "good", effects: { approval: 1 }, regions: ["oceania"] },
  { id: "lb_reg_oc_006", text: "먼 섬들까지 잇는 해저 인터넷 케이블이 개통됐습니다.", tone: "good", effects: { economy: 1 }, regions: ["oceania"] },

  // ===================== 태그: 산유국 oil =====================
  { id: "lb_tag_oil_001", text: "국제 유가가 올라 원유 수출 수입이 크게 늘었습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.2, tags: ["oil"] },
  { id: "lb_tag_oil_002", text: "송유관 누출 사고로 원유 생산이 잠시 멈췄습니다.", tone: "bad", effects: { economy: -1, environment: -1 }, tags: ["oil"] },
  { id: "lb_tag_oil_003", text: "석유 의존을 줄이자는 산업 다각화 보고서가 나왔습니다.", tone: "neutral", effects: { economy: 1 }, tags: ["oil"], focus: ["growth", "tech"] },
  { id: "lb_tag_oil_004", text: "산유국 회의에서 감산 할당량이 정해져 생산을 줄였습니다.", tone: "neutral", effects: { economy: -1, diplomacy: 1 }, tags: ["oil"], note: "석유수출국기구(OPEC)는 1960년 바그다드에서 창설됐습니다 (OPEC)" },
  { id: "lb_tag_oil_005", text: "원유 수입으로 쌓은 국부펀드가 해외 자산을 사들였습니다.", tone: "good", effects: { economy: 1 }, tags: ["oil"] },

  // ===================== 태그: 섬나라 island =====================
  { id: "lb_tag_isl_001", text: "폭풍으로 섬과 섬을 잇는 여객선이 사흘간 끊겼습니다.", tone: "bad", effects: { economy: -1 }, tags: ["island"] },
  { id: "lb_tag_isl_002", text: "수입 생필품 운송비가 올라 섬 물가가 들썩였습니다.", tone: "bad", effects: { approval: -1 }, tags: ["island"] },
  { id: "lb_tag_isl_003", text: "새 국제선 취항으로 섬을 찾는 발길이 늘었습니다.", tone: "good", effects: { economy: 1 }, tags: ["island"] },

  // ===================== 태그: 해수면 상승 sea_level =====================
  { id: "lb_tag_sl_001", text: "해안 마을을 지키는 방파제 보강 공사가 시작됐습니다.", tone: "neutral", effects: { environment: 1 }, debt: 0.3, tags: ["sea_level"], focus: ["environment"] },
  { id: "lb_tag_sl_002", text: "만조 때 바닷물이 해안 도로까지 차올랐습니다.", tone: "bad", effects: { approval: -1 }, tags: ["sea_level"] },
  { id: "lb_tag_sl_003", text: "맹그로브 숲을 되살리자 해안 침식이 줄었다는 조사가 나왔습니다.", tone: "good", effects: { environment: 1 }, tags: ["sea_level"], focus: ["environment"] },
  { id: "lb_tag_sl_004", text: "국제 기후 회의에서 해수면 상승 대응 계획을 발표했습니다.", tone: "neutral", effects: { diplomacy: 1 }, tags: ["sea_level"], note: "IPCC는 21세기 내내 해수면이 계속 오를 것으로 전망합니다 (IPCC 제6차 보고서)" },
  { id: "lb_tag_sl_005", text: "바닷물이 스며들어 지하수가 짜졌다는 보고가 나왔습니다.", tone: "bad", effects: { environment: -1 }, tags: ["sea_level"] },

  // ===================== 태그: 관광 tourism =====================
  { id: "lb_tag_tou_001", text: "관광객이 몰리자 주민들이 '과잉 관광'에 항의했습니다.", tone: "neutral", effects: { economy: 1, approval: -1 }, tags: ["tourism"] },
  { id: "lb_tag_tou_002", text: "세계 여행 잡지가 {city:을} 올해의 여행지로 꼽았습니다.", tone: "good", effects: { economy: 1 }, tags: ["tourism"] },
  { id: "lb_tag_tou_003", text: "호텔 노동자 파업으로 성수기 예약 취소가 잇따랐습니다.", tone: "bad", effects: { economy: -1 }, tags: ["tourism"] },

  // ===================== 태그: 금융 중심지 finance =====================
  { id: "lb_tag_fin_001", text: "국제 금융센터 순위에서 우리 금융 중심지가 한 계단 올랐습니다.", tone: "good", effects: { economy: 1 }, tags: ["finance"] },
  { id: "lb_tag_fin_002", text: "돈세탁 감시 기구가 우리 은행권의 관리 부실을 지적했습니다.", tone: "bad", effects: { diplomacy: -1, economy: -1 }, tags: ["finance"] },
  { id: "lb_tag_fin_003", text: "해외 자산운용사들이 잇따라 우리나라로 지역 본부를 옮겨 왔습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.1, tags: ["finance"] },

  // ===================== 태그: 광물 자원 mining =====================
  { id: "lb_tag_min_001", text: "광산 붕괴로 고립됐던 광부들이 사흘 만에 모두 구조됐습니다.", tone: "neutral", effects: { approval: 1 }, tags: ["mining"] },
  { id: "lb_tag_min_002", text: "국제 광물 가격이 떨어져 광산 수입이 줄었습니다.", tone: "bad", effects: { economy: -1 }, gdp: -0.1, tags: ["mining"] },
  { id: "lb_tag_min_003", text: "불법 채굴로 강물이 오염됐다는 고발이 이어졌습니다.", tone: "bad", effects: { environment: -1 }, tags: ["mining"] },
  { id: "lb_tag_min_004", text: "광산 노조가 임금 인상을 요구하며 파업에 들어갔습니다.", tone: "bad", effects: { economy: -1 }, tags: ["mining"] },

  // ===================== 태그: 농업 agriculture =====================
  { id: "lb_tag_agr_001", text: "풍년이 들어 곡물 창고가 가득 찼습니다.", tone: "good", effects: { economy: 1, approval: 1 }, tags: ["agriculture"] },
  { id: "lb_tag_agr_002", text: "비료 값이 뛰어 농민들의 한숨이 깊어졌습니다.", tone: "bad", effects: { approval: -1 }, tags: ["agriculture"] },

  // ===================== 태그: 분쟁 진행 conflict =====================
  { id: "lb_tag_cf_001", text: "무장단체의 공격으로 {city} 외곽 주민들이 피란길에 올랐습니다.", tone: "bad", effects: { security: -1, approval: -1 }, tags: ["conflict"] },
  { id: "lb_tag_cf_002", text: "지뢰 제거 작업으로 묵혀 둔 농지를 다시 쓸 수 있게 됐습니다.", tone: "good", effects: { security: 1, economy: 1 }, tags: ["conflict"] },
  { id: "lb_tag_cf_003", text: "휴전 협상 대표단이 제3국에서 다시 마주 앉았습니다.", tone: "neutral", effects: { security: 1 }, tags: ["conflict"], focus: ["security", "diplomacy"] },
  { id: "lb_tag_cf_004", text: "피란을 떠났던 주민 수천 명이 고향으로 돌아왔습니다.", tone: "good", effects: { approval: 1 }, tags: ["conflict"] },

  // ===================== 태그: 내륙국 landlocked =====================
  { id: "lb_tag_ll_001", text: "내륙국 국제 회의에서 높은 운송 비용 문제를 제기했습니다.", tone: "neutral", effects: { diplomacy: 1 }, tags: ["landlocked"], note: "유엔은 내륙 개발도상국을 돕는 전담 사무소(UN-OHRLLS)를 두고 있습니다" },
  { id: "lb_tag_ll_002", text: "내륙 화물 터미널이 새로 문을 열어 통관이 빨라졌습니다.", tone: "good", effects: { economy: 1 }, tags: ["landlocked"] },

  // ===================== 태그: 작은 나라 small =====================
  { id: "lb_tag_sm_001", text: "올림픽에 선수 몇 명만 보냈지만 온 나라가 한마음으로 응원했습니다.", tone: "neutral", effects: { approval: 1 }, tags: ["small"] },
  { id: "lb_tag_sm_002", text: "전문의를 구하지 못해 중증 환자를 해외 병원으로 보냈습니다.", tone: "bad", effects: { approval: -1 }, tags: ["small"] },
  { id: "lb_tag_sm_003", text: "{title} {leader}님이 동네 시장에서 장을 보는 모습이 화제가 됐습니다.", tone: "good", effects: { approval: 1 }, tags: ["small"] },
  { id: "lb_tag_sm_004", text: "대표단이 세 명뿐이라 국제회의장 여러 곳을 뛰어다녔습니다.", tone: "neutral", effects: { diplomacy: 1 }, tags: ["small"] },
  { id: "lb_tag_sm_005", text: "기념주화와 우표 판매가 쏠쏠한 수입이 됐습니다.", tone: "good", effects: { economy: 1 }, tags: ["small"] },

  // ===================== 태그: 핵보유국 nuclear =====================
  { id: "lb_tag_nu_001", text: "핵무기 관리 시설의 정기 안전 점검을 마쳤습니다.", tone: "neutral", effects: { security: 1 }, tags: ["nuclear"] },
  { id: "lb_tag_nu_002", text: "핵 군축을 요구하는 국제 시민단체가 {capital}에서 집회를 열었습니다.", tone: "neutral", effects: { diplomacy: -1 }, tags: ["nuclear"], note: "핵확산금지조약(NPT)은 1970년에 발효됐습니다 (유엔)" },
  { id: "lb_tag_nu_003", text: "핵 억지 전략을 두고 국방 전문가들의 논쟁이 벌어졌습니다.", tone: "neutral", tags: ["nuclear"] },

  // ===================== 태그: 강대국 superpower =====================
  { id: "lb_tag_sp_001", text: "세계 언론이 {title}의 발언 한마디에 일제히 주목했습니다.", tone: "neutral", effects: { diplomacy: 1 }, tags: ["superpower"] },
  { id: "lb_tag_sp_002", text: "유엔 안보리 표결을 앞두고 우리 정부의 입장에 관심이 쏠렸습니다.", tone: "neutral", effects: { diplomacy: 1 }, tags: ["superpower"] },
  { id: "lb_tag_sp_003", text: "우리 통화 정책 발표에 세계 증시가 출렁였습니다.", tone: "neutral", effects: { economy: -1 }, tags: ["superpower"] },
  { id: "lb_tag_sp_004", text: "우주 탐사선 발사에 성공해 국민들의 자부심이 높아졌습니다.", tone: "good", effects: { approval: 1 }, tags: ["superpower", "tech"], focus: ["tech"] },
  { id: "lb_tag_sp_005", text: "세계 각국 정상들의 방문 요청이 줄을 이었습니다.", tone: "good", effects: { diplomacy: 1 }, tags: ["superpower"] },

  // ===================== 태그: 유럽연합 eu =====================
  { id: "lb_tag_eu_001", text: "유럽연합의 새 환경 규정에 맞추느라 기업 부담이 늘었습니다.", tone: "neutral", effects: { environment: 1, economy: -1 }, tags: ["eu"] },
  { id: "lb_tag_eu_002", text: "유럽연합 지역개발기금으로 {city} 낙후 지역 재생 사업이 시작됐습니다.", tone: "good", effects: { economy: 1 }, tags: ["eu"], note: "유럽연합 단일시장은 1993년에 출범했습니다 (유럽연합)" },
  { id: "lb_tag_eu_003", text: "유럽연합 농업 보조금 개편안에 농민들이 트랙터 시위를 벌였습니다.", tone: "bad", effects: { approval: -1 }, tags: ["eu"] },
  { id: "lb_tag_eu_004", text: "유럽의회 선거 투표율이 낮아 정치권이 고민에 빠졌습니다.", tone: "neutral", tags: ["eu"] },
  { id: "lb_tag_eu_005", text: "유럽연합 이사회에서 우리 정부의 제안이 채택됐습니다.", tone: "good", effects: { diplomacy: 1 }, tags: ["eu"], focus: ["diplomacy"] },
  { id: "lb_tag_eu_006", text: "유럽연합 분담금 인상안에 국내 반발이 일었습니다.", tone: "bad", effects: { approval: -1 }, debt: 0.2, tags: ["eu"] },

  // ===================== 태그: 아랍권 arab =====================
  { id: "lb_tag_ar_001", text: "라마단 기간 밤마다 {city} 거리가 사람들로 북적였습니다.", tone: "neutral", effects: { approval: 1 }, tags: ["arab"] },
  { id: "lb_tag_ar_002", text: "아랍연맹 정상회의에서 우리 정부가 공동성명 작성을 주도했습니다.", tone: "good", effects: { diplomacy: 1 }, tags: ["arab"], note: "아랍연맹은 1945년 카이로에서 창설됐습니다" },
  { id: "lb_tag_ar_003", text: "아랍어 위성방송이 우리 정부를 비판하는 특집을 내보냈습니다.", tone: "bad", effects: { approval: -1 }, tags: ["arab"] },
  { id: "lb_tag_ar_004", text: "이드 연휴를 맞아 해외여행객이 사상 최대를 기록했습니다.", tone: "neutral", effects: { economy: 1 }, tags: ["arab"] },

  // ===================== 태그: 중립국 neutral =====================
  { id: "lb_tag_neu_001", text: "{capital}에서 열린 평화 중재 회담이 국제 언론의 주목을 받았습니다.", tone: "good", effects: { diplomacy: 2 }, tags: ["neutral"], focus: ["diplomacy"] },
  { id: "lb_tag_neu_002", text: "중립 원칙을 지키자는 여론과 군사 협력 확대론이 맞섰습니다.", tone: "neutral", tags: ["neutral"] },
  { id: "lb_tag_neu_003", text: "국제기구 회의를 잇달아 유치해 {capital} 호텔들이 만실이었습니다.", tone: "good", effects: { economy: 1 }, tags: ["neutral"] },
  { id: "lb_tag_neu_004", text: "분쟁 당사국 양쪽이 우리를 중재자로 지목했습니다.", tone: "good", effects: { diplomacy: 1 }, tags: ["neutral"] },

  // ===================== 태그: 자치령·특별행정구 territory =====================
  { id: "lb_tag_ter_001", text: "본국 정부와 내년 재정 지원 규모를 두고 협상을 벌였습니다.", tone: "neutral", effects: { economy: 1 }, tags: ["territory"] },
  { id: "lb_tag_ter_002", text: "자치권 확대를 요구하는 집회가 {capital}에서 열렸습니다.", tone: "neutral", effects: { approval: -1 }, tags: ["territory"] },
  { id: "lb_tag_ter_003", text: "본국 의회가 우리 사정을 외면했다는 불만이 나왔습니다.", tone: "bad", effects: { approval: -1 }, tags: ["territory"] },
  { id: "lb_tag_ter_004", text: "본국에서 온 관광객이 늘어 {city} 상권이 살아났습니다.", tone: "good", effects: { economy: 1 }, tags: ["territory"] },

  // ===================== 태그: 권위주의 authoritarian =====================
  { id: "lb_tag_au_001", text: "대규모 시위가 예고되자 당국이 인터넷 접속을 일부 차단했습니다.", tone: "bad", effects: { diplomacy: -1, approval: -1 }, tags: ["authoritarian"] },
  { id: "lb_tag_au_002", text: "국제 인권 보고서가 우리 언론 자유를 최하위권으로 평가했습니다.", tone: "bad", effects: { diplomacy: -1 }, tags: ["authoritarian"] },
  { id: "lb_tag_au_003", text: "건국 기념 열병식이 {capital} 광장에서 성대하게 열렸습니다.", tone: "neutral", effects: { security: 1 }, tags: ["authoritarian"] },
  { id: "lb_tag_au_004", text: "외국 비정부기구의 활동을 제한하는 새 규정이 시행됐습니다.", tone: "bad", effects: { security: 1, diplomacy: -1 }, tags: ["authoritarian"] },

  // ===================== 태그: 분단·영토 분쟁 divided =====================
  { id: "lb_tag_dv_001", text: "실향민 가족의 사연을 담은 다큐멘터리가 화제가 됐습니다.", tone: "neutral", effects: { approval: 1 }, tags: ["divided"] },
  { id: "lb_tag_dv_002", text: "분쟁 지역 경계선 근처에서 총성이 들려 주민들이 긴장했습니다.", tone: "bad", effects: { security: -1 }, tags: ["divided"] },
  { id: "lb_tag_dv_003", text: "분쟁 지역 문제를 국제사회에 알리는 외교 캠페인을 벌였습니다.", tone: "neutral", effects: { diplomacy: 1 }, tags: ["divided"], focus: ["diplomacy"] },

  // ===================== 태그: 수출 의존 export =====================
  { id: "lb_tag_ex_001", text: "{export} 부문 수출 실적이 사상 최대를 기록했습니다.", tone: "good", effects: { economy: 1 }, gdp: 0.2, tags: ["export"], focus: ["growth"] },
  { id: "lb_tag_ex_002", text: "환율이 크게 흔들려 수출 기업들의 채산성이 나빠졌습니다.", tone: "bad", effects: { economy: -1 }, tags: ["export"] },
  { id: "lb_tag_ex_003", text: "세계 해운 운임이 뛰어 수출 물류비가 크게 늘었습니다.", tone: "bad", effects: { economy: -1 }, tags: ["export"] },

  // ===================== 태그: 기술 강국 tech =====================
  { id: "lb_tag_tc_001", text: "{city}의 인공지능 연구소가 국제 학회에서 최우수 논문상을 받았습니다.", tone: "good", effects: { economy: 1 }, tags: ["tech"], focus: ["tech"] },
  { id: "lb_tag_tc_002", text: "핵심 엔지니어들이 해외로 빠져나간다는 우려가 커졌습니다.", tone: "bad", effects: { economy: -1 }, tags: ["tech"], focus: ["tech"] },
  { id: "lb_tag_tc_003", text: "국가 기간망을 노린 대규모 사이버 공격을 막아 냈습니다.", tone: "good", effects: { security: 1 }, tags: ["tech"] },
  { id: "lb_tag_tc_004", text: "청년 기술 창업 기업이 해외 투자 유치에 성공했습니다.", tone: "good", effects: { economy: 1 }, tags: ["tech", "young"] },

  // ===================== 태그: 자연재해 disaster =====================
  { id: "lb_tag_ds_001", text: "강한 지진이 {city} 일대를 흔들었지만 내진 설계 덕에 피해가 적었습니다.", tone: "good", effects: { approval: 1 }, tags: ["disaster"] },
  { id: "lb_tag_ds_002", text: "재난 경보 문자 덕분에 주민들이 미리 대피했습니다.", tone: "good", effects: { approval: 1, security: 1 }, tags: ["disaster"] },
  { id: "lb_tag_ds_003", text: "큰 홍수가 {city:을} 덮쳐 이재민 수천 명이 생겼습니다.", tone: "bad", effects: { economy: -1, approval: -1 }, gdp: -0.1, tags: ["disaster"] },
  { id: "lb_tag_ds_004", text: "전국 재난 대비 훈련이 실시됐습니다.", tone: "neutral", effects: { security: 1 }, tags: ["disaster"] },
  { id: "lb_tag_ds_005", text: "재해 복구 예산이 바닥나 추가 예산 편성이 논의됐습니다.", tone: "bad", debt: 0.5, tags: ["disaster"] },

  // ===================== 태그: 젊은 인구 young =====================
  { id: "lb_tag_yg_001", text: "청년 실업률이 다시 올라 대학가에 불안감이 번졌습니다.", tone: "bad", effects: { approval: -1 }, tags: ["young"] },
  { id: "lb_tag_yg_002", text: "교실 하나에 학생 60명이 수업한다는 보도가 나왔습니다.", tone: "bad", effects: { approval: -1 }, tags: ["young"], focus: ["welfare", "tech"] },
  { id: "lb_tag_yg_003", text: "청년들이 만든 모바일 결제 앱이 전국으로 퍼졌습니다.", tone: "good", effects: { economy: 1 }, tags: ["young"] },
  { id: "lb_tag_yg_004", text: "{capital}의 청년 음악 축제에 수십만 명이 몰렸습니다.", tone: "good", effects: { approval: 1 }, tags: ["young"] },

  // ===================== 태그: 고령화 aging =====================
  { id: "lb_tag_agi_001", text: "연금 기금 고갈 시점이 앞당겨졌다는 전망이 나왔습니다.", tone: "bad", effects: { approval: -1 }, debt: 0.3, tags: ["aging"] },
  { id: "lb_tag_agi_002", text: "시골 빈집이 늘어 지방 소멸 우려가 커졌습니다.", tone: "bad", effects: { approval: -1 }, tags: ["aging"] },
  { id: "lb_tag_agi_003", text: "노인 돌봄 로봇 시범 사업이 {city}에서 시작됐습니다.", tone: "good", effects: { approval: 1 }, tags: ["aging"], focus: ["welfare", "tech"] },
  { id: "lb_tag_agi_004", text: "100세 이상 인구가 사상 최대를 기록했습니다.", tone: "neutral", tags: ["aging"] },
  { id: "lb_tag_agi_005", text: "요양 인력이 모자라 외국인 돌봄 노동자 비자를 늘렸습니다.", tone: "neutral", effects: { economy: 1 }, tags: ["aging"] },

  // ===================== 태그: 개발도상국 developing =====================
  { id: "lb_tag_dev_001", text: "시골 마을까지 전기가 들어와 밤에도 불이 켜졌습니다.", tone: "good", effects: { approval: 1, economy: 1 }, tags: ["developing"] },
  { id: "lb_tag_dev_002", text: "국제 원조 기관이 {city} 상수도 사업 지원을 결정했습니다.", tone: "good", effects: { environment: 1, approval: 1 }, tags: ["developing"] },
  { id: "lb_tag_dev_003", text: "외채 이자 부담이 커져 공공사업 몇 개를 미뤘습니다.", tone: "bad", effects: { economy: -1 }, debt: 0.5, tags: ["developing"] },
  { id: "lb_tag_dev_004", text: "명절을 앞두고 해외 근로자들의 송금이 크게 늘었습니다.", tone: "good", effects: { economy: 1 }, tags: ["developing"] },

  // ===================== 체제: 단임·연임 제한 (single, limited) =====================
  { id: "lb_gov_sl_001", text: "여야가 예산안을 두고 밤샘 공방을 벌였습니다.", tone: "neutral", gov: ["single", "limited"] },
  { id: "lb_gov_sl_002", text: "의회 청문회에서 장관 후보자가 낙마했습니다.", tone: "bad", effects: { approval: -1 }, gov: ["single", "limited"] },
  { id: "lb_gov_sl_003", text: "야당이 정부 감사에서 공공사업 부실 의혹을 제기했습니다.", tone: "bad", effects: { approval: -1 }, gov: ["single", "limited"] },
  { id: "lb_gov_sl_004", text: "{title} 직속 위원회가 규제 개혁 보고서를 냈습니다.", tone: "good", effects: { economy: 1 }, gov: ["single", "limited"] },
  { id: "lb_gov_sl_005", text: "{title}의 기자회견 답변이 소셜미디어에서 화제가 됐습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["single", "limited"], minMonth: 3 },
  { id: "lb_gov_sl_006", text: "취임 초 높은 지지율 속에 개혁 법안이 잇따라 통과됐습니다.", tone: "good", effects: { approval: 1, economy: 1 }, gov: ["single", "limited"], maxMonth: 12 },
  { id: "lb_gov_sl_007", text: "야당이 장관 해임 건의안을 냈지만 표결 끝에 부결됐습니다.", tone: "good", effects: { approval: 1 }, gov: ["single", "limited"], minMonth: 12 },
  { id: "lb_gov_sg_001", text: "임기 말이 다가오자 레임덕 우려가 나오기 시작했습니다.", tone: "bad", effects: { approval: -1 }, gov: ["single"], minMonth: 40 },
  { id: "lb_gov_sg_002", text: "차기 주자들이 움직이기 시작하며 정부의 존재감이 옅어졌습니다.", tone: "bad", effects: { approval: -1 }, gov: ["single"], minMonth: 36 },
  { id: "lb_gov_sg_003", text: "단임제를 고치자는 개헌 논의가 정치권에서 다시 고개를 들었습니다.", tone: "neutral", gov: ["single"], minMonth: 18 },
  { id: "lb_gov_lm_001", text: "재선을 앞두고 선거 자금 모금 행사가 열렸습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["limited"], minMonth: 24 },
  { id: "lb_gov_lm_002", text: "마지막 임기가 깊어지며 레임덕 이야기가 나오기 시작했습니다.", tone: "bad", effects: { approval: -1 }, gov: ["limited"], minMonth: 84 },
  { id: "lb_gov_lm_003", text: "지방선거를 앞두고 여당 후보들이 정부와 거리를 두기 시작했습니다.", tone: "bad", effects: { approval: -1 }, gov: ["limited"] },
  { id: "lb_gov_lm_004", text: "재선 캠페인 구호를 두고 참모들 사이에 논쟁이 벌어졌습니다.", tone: "neutral", gov: ["limited"], minMonth: 30 },

  // ===================== 체제: 의원내각제 parliament =====================
  { id: "lb_gov_pa_001", text: "의회 질의 시간에 야당 대표와 {title}의 설전이 화제가 됐습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["parliament"] },
  { id: "lb_gov_pa_002", text: "연정 파트너 정당이 연정 탈퇴를 거론하며 압박했습니다.", tone: "bad", effects: { approval: -1 }, gov: ["parliament"] },
  { id: "lb_gov_pa_003", text: "내각 개편으로 장관 세 명이 바뀌었습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["parliament"], minMonth: 12 },
  { id: "lb_gov_pa_004", text: "야당이 내각 불신임안을 냈지만 부결됐습니다.", tone: "good", effects: { approval: 1 }, gov: ["parliament"] },
  { id: "lb_gov_pa_005", text: "의회가 정부 예산안을 큰 수정 없이 통과시켰습니다.", tone: "good", effects: { economy: 1 }, gov: ["parliament"] },
  { id: "lb_gov_pa_006", text: "여당 평의원들이 당론을 어기고 반대표를 던졌습니다.", tone: "bad", effects: { approval: -1 }, gov: ["parliament"] },
  { id: "lb_gov_pa_007", text: "보궐선거에서 여당 후보가 져 지도력에 의문이 제기됐습니다.", tone: "bad", effects: { approval: -1 }, gov: ["parliament"] },
  { id: "lb_gov_pa_008", text: "{title} 취임 뒤 첫 의회 연설이 무난했다는 평가를 받았습니다.", tone: "good", effects: { approval: 1 }, gov: ["parliament"], maxMonth: 6 },
  { id: "lb_gov_pa_009", text: "조기 총선설이 돌며 정가가 술렁였습니다.", tone: "neutral", gov: ["parliament"], minMonth: 24 },

  // ===================== 체제: 선거형 권위주의 open =====================
  { id: "lb_gov_op_001", text: "야당 지도자가 횡령 혐의로 체포되자 국제 인권단체가 반발했습니다.", tone: "bad", effects: { diplomacy: -1 }, gov: ["open"] },
  { id: "lb_gov_op_002", text: "관영 언론이 {title}의 지방 방문을 연일 머리기사로 다뤘습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["open"] },
  { id: "lb_gov_op_003", text: "선거관리위원회가 야당 후보 등록을 서류 미비로 거부했습니다.", tone: "bad", effects: { diplomacy: -1 }, gov: ["open"] },
  { id: "lb_gov_op_004", text: "외국 자금을 받은 단체를 '외국 대리인'으로 등록하게 하는 법이 시행됐습니다.", tone: "bad", effects: { diplomacy: -1, security: 1 }, gov: ["open"] },
  { id: "lb_gov_op_005", text: "독립 언론사 한 곳이 세무조사 끝에 문을 닫았습니다.", tone: "bad", effects: { diplomacy: -1 }, gov: ["open"] },
  { id: "lb_gov_op_006", text: "여당 청년 조직이 {capital}에서 대규모 지지 집회를 열었습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["open"] },
  { id: "lb_gov_op_007", text: "국제 선거 감시단의 활동 범위를 두고 논란이 일었습니다.", tone: "neutral", effects: { diplomacy: -1 }, gov: ["open"], minMonth: 24 },
  { id: "lb_gov_op_008", text: "관변 단체들이 {title}의 장기 집권을 지지하는 서명 운동을 시작했습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["open"], minMonth: 36 },

  // ===================== 체제: 일당 체제 party =====================
  { id: "lb_gov_pt_001", text: "당 정치국 회의에서 하반기 경제 운용 방향이 확정됐습니다.", tone: "neutral", effects: { economy: 1 }, gov: ["party"] },
  { id: "lb_gov_pt_002", text: "전국적인 사상 학습 캠페인이 시작됐습니다.", tone: "neutral", effects: { security: 1 }, gov: ["party"] },
  { id: "lb_gov_pt_003", text: "당 기율 검사에서 지방 간부 수십 명이 부패로 적발됐습니다.", tone: "good", effects: { approval: 1 }, gov: ["party"] },
  { id: "lb_gov_pt_004", text: "5개년 계획 중간 점검에서 목표 대부분을 달성했다고 발표했습니다.", tone: "good", effects: { economy: 1 }, gov: ["party"], minMonth: 24 },
  { id: "lb_gov_pt_005", text: "당 창건 기념 행사가 {capital}에서 성대하게 열렸습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["party"] },
  { id: "lb_gov_pt_006", text: "원로 당원들이 개혁 속도가 너무 빠르다고 우려를 전했습니다.", tone: "bad", effects: { approval: -1 }, gov: ["party"] },
  { id: "lb_gov_pt_007", text: "당 중앙위원회 전원회의에서 인사 개편이 단행됐습니다.", tone: "neutral", gov: ["party"] },
  { id: "lb_gov_pt_008", text: "당 기관지가 {title}의 새 경제 구상을 1면에 실었습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["party"] },
  { id: "lb_gov_pt_009", text: "실적을 부풀린 지방 당 간부가 해임됐습니다.", tone: "good", effects: { approval: 1 }, gov: ["party"] },

  // ===================== 체제: 종신·세습 life =====================
  { id: "lb_gov_lf_001", text: "후계 문제를 둘러싼 소문이 {capital} 권력층에 퍼졌습니다.", tone: "bad", effects: { security: -1 }, gov: ["life"], minMonth: 12 },
  { id: "lb_gov_lf_002", text: "{title}의 생일 기념 행사가 전국에서 성대하게 열렸습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["life"] },
  { id: "lb_gov_lf_003", text: "{title}의 지방 순시 소식이 연일 국영 방송에 보도됐습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["life"] },
  { id: "lb_gov_lf_004", text: "{title}의 건강 이상설이 돌았지만 공개 행사에 나서며 잠잠해졌습니다.", tone: "neutral", gov: ["life"], minMonth: 24 },
  { id: "lb_gov_lf_005", text: "{title} 일가의 호화로운 생활을 다룬 외신 보도가 나왔습니다.", tone: "bad", effects: { diplomacy: -1 }, gov: ["life"] },
  { id: "lb_gov_lf_006", text: "원로 자문 회의가 {title}의 새 정책에 지지를 표했습니다.", tone: "neutral", effects: { security: 1 }, gov: ["life"] },
  { id: "lb_gov_lf_007", text: "{title}의 특별 사면으로 수감자 수백 명이 풀려났습니다.", tone: "good", effects: { approval: 1 }, gov: ["life"] },
  { id: "lb_gov_lf_008", text: "지방 유력 가문 대표들이 {capital}에 와 충성을 다짐했습니다.", tone: "neutral", effects: { security: 1 }, gov: ["life"] },
  { id: "lb_gov_lf_009", text: "{title} 집권 기념일을 맞아 전국 곳곳에서 축하 행사가 열렸습니다.", tone: "neutral", effects: { approval: 1 }, gov: ["life"], minMonth: 12 }

]);
