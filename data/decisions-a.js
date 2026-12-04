// 결정 작가 A — 경제 · 복지(민심) · 환경 · 사회 · 정치 체제 · 지표 위기 · 나라 특성
// v1 events-a.js(77개)를 v2 결정 형식으로 옮기고, 새 결정을 더했습니다.
// 체인 플래그: da_mega_factory, da_crypto_nation, da_bubble, da_basic_income, da_public_housing,
//             da_nuclear, da_tree_campaign, da_capital_move, da_purge, da_opp_jailed, da_autonomy_push
// 엔진 플래그: gov_amend (개헌으로 연임 +1)
window.DECISIONS = (window.DECISIONS || []).concat([

  // ===================== 경제 (v1 a_eco_*) =====================
  {
    id: "da_eco_001", category: "economy", speaker: "경제부총리", icon: "💼",
    title: "물가가 치솟습니다",
    text: "{title}님, 장바구니 물가가 가파르게 오르고 있습니다. 라면 한 봉지 값에도 국민들이 한숨을 쉽니다.",
    when: { inflation: ">3" },
    choices: [
      { label: "기준금리를 크게 올린다", effects: { economy: -4, approval: 4 }, gdp: -0.6,
        ongoing: { months: 12, growth: -0.3 },
        followups: [{ after: 6, text: "금리 인상 반년, 물가 상승세가 한풀 꺾였습니다.", tone: "good", effects: { approval: 2 } }],
        result: "물가 상승세가 꺾이기 시작했습니다. 대출 이자가 오르자 기업들은 투자를 미뤘습니다." },
      { label: "생필품 가격 상한제를 편다", effects: { approval: 7, economy: -4 }, gdp: -0.5,
        followups: [{ after: 4, text: "가격 상한 품목이 마트 진열대에서 사라졌다는 불만이 이어졌습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "생필품 값이 묶였습니다. 상한 가격으로는 팔지 않겠다는 업체가 늘었습니다." },
      { label: "시장을 믿고 지켜본다", effects: { economy: 3, approval: -7 }, gdp: 0.3,
        result: "기업 실적은 버텼지만, '지도자는 장 보러 안 가냐'는 비난이 쏟아졌습니다." }
    ]
  },
  {
    id: "da_eco_002", category: "economy", speaker: "산업부 장관", icon: "🏭",
    title: "초대형 공장 유치",
    text: "{title}님, {partner}의 한 대기업이 {country}에 초대형 생산 공장을 짓고 싶어 합니다. 조건은 10년 세금 면제와 공업용수 무제한 공급입니다.",
    minMonth: 4, maxMonth: 100,
    choices: [
      { label: "조건을 모두 받아들인다", effects: { economy: 8, approval: 3, environment: -8 }, gdp: 1.2,
        setFlags: ["da_mega_factory"],
        ongoing: { months: 24, effects: { environment: -0.1 }, growth: 0.4 },
        followups: [
          { after: 6, text: "초대형 공장 주변에 협력업체 수백 곳이 문을 열었습니다.", tone: "good", effects: { economy: 2 } },
          { after: 18, text: "공장 주변 하천의 수질이 나빠졌다는 조사 결과가 나왔습니다.", tone: "bad", effects: { environment: -3 } }
        ],
        result: "공장 착공식이 열렸습니다. 일자리 수만 개가 약속됐고, 강 상류에 거대한 취수관이 놓였습니다." },
      { label: "세금 면제는 빼고 협상한다", effects: { economy: 4, diplomacy: -3 }, gdp: 0.5,
        ongoing: { months: 12, growth: 0.2 },
        result: "공장 규모가 절반으로 줄었습니다. 상대 기업은 '아쉽다'는 짧은 성명을 냈습니다." },
      { label: "정중히 거절한다", effects: { environment: 3, economy: -3, diplomacy: -2 },
        result: "공장은 {neighbor:로} 갔습니다. 환경단체는 박수를 쳤습니다." }
    ]
  },
  {
    id: "da_eco_003", category: "economy", speaker: "공장 도시 주민 대표", icon: "👷",
    title: "공장 도시의 그림자",
    text: "{title}님, 초대형 공장 덕에 동네에 돈은 돕니다. 그런데 강물 색이 이상하고, 집값이 세 배가 돼 원래 살던 주민들이 쫓겨나고 있어요.",
    requires: ["da_mega_factory"], minMonth: 30, weight: 2,
    choices: [
      { label: "폐수 기준을 엄격히 적용한다", effects: { environment: 8, economy: -5, diplomacy: -3 }, gdp: -0.4,
        followups: [{ after: 12, text: "공장 하류에서 사라졌던 물고기가 다시 잡히기 시작했습니다.", tone: "good", effects: { environment: 2 } }],
        result: "공장 측이 '투자 재검토'를 언급했습니다. 강물은 조금씩 맑아지기 시작했습니다." },
      { label: "주민 이주 보상금을 준다", effects: { approval: 6, economy: -4 }, debt: 1.5,
        result: "보상금이 지급됐습니다. 정든 동네를 떠나는 주민들의 표정은 복잡했습니다." },
      { label: "성장의 대가라고 설명한다", effects: { economy: 4, approval: -7, environment: -4 }, gdp: 0.4,
        followups: [{ after: 8, text: "공장 도시 주민들이 환경 피해 집단 소송을 냈습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "공장은 3교대로 돌아갑니다. 주민들은 '우리가 대가냐'는 현수막을 걸었습니다." }
    ]
  },
  {
    id: "da_eco_004", category: "economy", speaker: "디지털금융 특보", icon: "🪙",
    title: "코인을 법정화폐로?",
    text: "{title}님, 가상자산을 법정화폐로 채택하면 전 세계 투자자가 몰려온다고 합니다. 젊은 층은 벌써 열광하고 있습니다.",
    note: "엘살바도르는 2021년 비트코인을 법정화폐로 채택했습니다.",
    maxMonth: 120,
    choices: [
      { label: "법정화폐로 채택한다", effects: { economy: 6, approval: 5, diplomacy: -8 }, gdp: 0.8,
        setFlags: ["da_crypto_nation"],
        followups: [{ after: 4, text: "가상자산 투자자들이 몰려 {capital} 호텔들이 붐볐습니다.", tone: "good", effects: { economy: 2 } }],
        result: "국제통화기금(IMF)이 우려 성명을 냈습니다. 코인 커뮤니티는 축제 분위기였습니다." },
      { label: "거래소만 규제 속에 허용한다", effects: { economy: 3, approval: -2 }, gdp: 0.3,
        result: "제도권 거래소가 문을 열었습니다. '반쪽짜리'라는 불만이 나왔습니다." },
      { label: "전면 금지한다", effects: { diplomacy: 4, approval: -6, economy: -2 },
        result: "국제사회는 안도했습니다. 젊은 투자자들은 해외 거래소로 짐을 쌌습니다." }
    ]
  },
  {
    id: "da_eco_005", category: "economy", speaker: "중앙은행 총재", icon: "🏦",
    title: "국가 코인이 반토막",
    text: "{title}님, 나라가 보유한 코인 가치가 한 달 만에 58% 떨어졌습니다. 공무원 월급 일부를 코인으로 주고 있었는데요...",
    requires: ["da_crypto_nation"], minMonth: 24, weight: 3,
    choices: [
      { label: "국고로 손실을 메운다", effects: { approval: 4, economy: -5 }, gdp: -1.0, debt: 3,
        result: "공무원 월급은 지켜졌습니다. 대신 내년 예산에 커다란 구멍이 났습니다." },
      { label: "더 사들이며 버틴다", effects: { economy: 7, approval: -8, diplomacy: -4 }, gdp: 0.4, debt: 2,
        result: "6개월 뒤 코인이 반등했습니다. 다만 '버티기 정부'라는 별명이 붙었습니다." },
      { label: "법정화폐 지위를 철회한다", effects: { diplomacy: 7, approval: -6, economy: -3 }, gdp: -0.5,
        clearFlags: ["da_crypto_nation"],
        result: "코인 실험이 막을 내렸습니다. 국제통화기금(IMF)은 '현명한 결정'이라고 논평했습니다." }
    ]
  },
  {
    id: "da_eco_006", category: "crisis", speaker: "재무장관", icon: "📉",
    title: "외환보유고가 바닥났습니다",
    text: "{title}님, 외환보유고가 바닥을 보입니다. 국제통화기금(IMF)은 혹독한 조건의 구제금융을, {power} 정부는 기반시설 운영권을 담보로 한 긴급 차관을 제안했습니다.",
    when: { economy: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "IMF 구제금융을 받는다", effects: { economy: 10, approval: -10, diplomacy: 4 }, gdp: 1.0, debt: 3,
        followups: [{ after: 12, text: "구제금융 조건에 따라 공공요금이 줄줄이 올랐습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "공기업 매각 계획이 발표됐습니다. 금융시장은 한숨 돌렸습니다." },
      { label: "금 모으기 운동을 호소한다", effects: { economy: 8, approval: -4 }, gdp: 0.6,
        followups: [{ after: 3, text: "금 모으기에 참여한 가정이 수십만에 이르렀다는 집계가 나왔습니다.", tone: "good", effects: { approval: 2 } }],
        result: "장롱 속 금반지가 쏟아졌습니다. 결혼반지까지 내놓은 국민들의 피로가 쌓였습니다." },
      { label: "긴급 차관을 받는다", effects: { economy: 9, diplomacy: -5, security: -5 }, gdp: 0.8, debt: 4,
        result: "돈은 들어왔습니다. 상대국은 그 대가로 주요 기반시설 운영권을 가져갔습니다." }
    ]
  },
  {
    id: "da_eco_007", category: "economy", speaker: "중앙은행 총재", icon: "🎈",
    title: "부동산 거품 경보",
    text: "{title}님, 경기가 너무 좋아서 문제입니다. {capital} 아파트값이 1년에 40% 올랐고, 다들 빚내서 집을 사고 있습니다.",
    when: { economy: ">75" }, weight: 2,
    choices: [
      { label: "대출을 확 조인다", effects: { economy: -4, approval: 4 }, gdp: -0.8,
        followups: [{ after: 9, text: "대출 규제 이후 {capital} 집값이 처음으로 내림세로 돌아섰습니다.", tone: "good", effects: { approval: 2 } }],
        result: "집값 상승이 멈췄습니다. 막차를 탄 사람들은 분통을 터뜨렸습니다." },
      { label: "신도시 5곳을 짓는다", effects: { economy: 4, approval: 5, environment: -8 }, gdp: 0.6, debt: 2,
        result: "논밭과 숲 위로 타워크레인이 올라갔습니다. 집값은 조금 진정됐습니다." },
      { label: "축제는 계속돼야 한다", effects: { economy: 6, approval: -5 }, gdp: 0.8,
        setFlags: ["da_bubble"],
        ongoing: { months: 12, growth: 0.5 },
        result: "주가와 집값이 연일 최고치입니다. 무주택자들의 한숨도 최고치였습니다." }
    ]
  },
  {
    id: "da_eco_008", category: "economy", speaker: "경제부총리", icon: "💥",
    title: "거품이 터졌습니다",
    text: "{title}님, 결국 터졌습니다. 집값이 석 달 새 30% 빠지고, 은행 두 곳이 위험합니다.",
    requires: ["da_bubble"], minMonth: 20, weight: 3,
    choices: [
      { label: "은행에 공적자금을 붓는다", effects: { economy: 6, approval: -8 }, gdp: -1.0, debt: 6,
        clearFlags: ["da_bubble"],
        result: "은행은 살았습니다. '왜 은행만 구하냐'는 피켓이 광장을 메웠습니다." },
      { label: "빚진 가계를 직접 구제한다", effects: { approval: 7, economy: -4 }, gdp: -1.5, debt: 5,
        clearFlags: ["da_bubble"],
        result: "가계 부채 일부가 탕감됐습니다. 성실하게 빚을 갚은 사람들은 허탈해했습니다." },
      { label: "시장에 맡긴다", effects: { economy: -6, approval: -5, diplomacy: 4 }, gdp: -3.0,
        clearFlags: ["da_bubble"],
        followups: [{ after: 12, text: "부실을 털어낸 금융시장이 서서히 살아났습니다.", tone: "good", effects: { economy: 3 } }],
        result: "부실 은행이 문을 닫았습니다. 해외 투자자들은 '원칙 있는 대응'이라고 평가했습니다." }
    ]
  },
  {
    id: "da_eco_009", category: "economy", speaker: "노동부 장관", icon: "👔",
    title: "주 4일제를 하자고요?",
    text: "{title}님, 노동계가 주 4일제를 요구합니다. 시범 기업은 생산성이 오히려 올랐다지만, 중소기업들은 비명을 지릅니다.",
    choices: [
      { label: "전면 도입한다", effects: { approval: 10, economy: -4 }, gdp: -0.6,
        ongoing: { months: 12, growth: -0.3 },
        followups: [{ after: 12, text: "주 4일제 1년, 직장인 행복도 조사가 역대 최고를 기록했습니다.", tone: "good", effects: { approval: 2 } }],
        result: "금요일 도심이 텅 비었습니다. 주말 여행 업계만 함박웃음을 지었습니다." },
      { label: "희망 기업만 지원한다", effects: { approval: 4, economy: -3 }, gdp: -0.2, debt: 1,
        result: "대기업 몇 곳이 동참했습니다. 작은 회사 직원들은 부러운 눈치였습니다." },
      { label: "오히려 근로시간을 늘린다", effects: { economy: 6, approval: -10 }, gdp: 0.8,
        followups: [{ after: 6, text: "과로로 쓰러진 노동자 소식이 잇따라 보도됐습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "공장은 쉬지 않고 돌아갑니다. 직장인 커뮤니티가 불타올랐습니다." }
    ]
  },
  {
    id: "da_eco_010", category: "economy", speaker: "소상공인 대표", icon: "🛵",
    title: "배달 앱 수수료 갑질",
    text: "{title}님, 배달 앱 수수료가 30%를 넘었습니다. 치킨 한 마리 팔면 남는 게 동전 몇 개입니다!",
    choices: [
      { label: "수수료 상한을 법으로 정한다", effects: { approval: 7, economy: -4, diplomacy: -3 }, gdp: -0.3,
        result: "{power}에 본사를 둔 플랫폼이 '협의하겠다'며 반발했습니다. 사장님들은 환호했습니다." },
      { label: "공공 배달 앱을 만든다", effects: { approval: 4, economy: -3 }, debt: 1,
        followups: [{ after: 6, text: "공공 배달 앱 이용자가 기대에 못 미쳐 예산 낭비 지적이 나왔습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "공공 배달 앱이 출시됐습니다. 디자인이 1998년 같다는 평가가 나왔습니다." },
      { label: "시장 자율에 맡긴다", effects: { economy: 4, approval: -6 }, gdp: 0.3,
        result: "플랫폼 주가는 올랐습니다. 동네 치킨집 몇 곳이 간판을 내렸습니다." }
    ]
  },
  {
    id: "da_eco_011", category: "economy", speaker: "관광공사 사장", icon: "🧳",
    title: "관광객이 너무 많아요",
    text: "{title}님, 올해 관광객이 인구의 다섯 배를 넘었습니다. 돈은 벌리는데 주민들은 '우리 동네를 돌려달라'고 외칩니다.",
    tags: ["tourism"],
    choices: [
      { label: "관광세를 걷는다", effects: { economy: -4, approval: 5, environment: 3 }, gdp: -0.3, debt: -1,
        ongoing: { months: 24, effects: { environment: 0.1 } },
        result: "관광객 1인당 하루 5달러씩 걷기로 했습니다. 골목길에 다시 빨래가 걸렸습니다." },
      { label: "관광객을 더 받는다", effects: { economy: 6, approval: -6, environment: -4 }, gdp: 0.8,
        ongoing: { months: 12, growth: 0.3 },
        followups: [{ after: 10, text: "관광지 주변 월세가 치솟아 원주민들이 밀려났다는 보도가 나왔습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "호텔이 하루에 하나씩 생겼습니다. 주민들은 출근길 셀카봉을 피해 다닙니다." },
      { label: "주민 전용 시간을 정한다", effects: { approval: 4, diplomacy: -3, economy: -2 },
        result: "아침 9시까지 관광지가 주민 전용이 됐습니다. 외국 여행사들은 불만을 터뜨렸습니다." }
    ]
  },
  {
    id: "da_eco_012", category: "economy", speaker: "석유부 장관", icon: "🛢️",
    title: "유가가 폭락했습니다",
    text: "{title}님, 국제 유가가 배럴당 30달러 아래로 떨어졌습니다. 나라 예산의 절반이 석유에서 나오는데요.",
    tags: ["oil"],
    choices: [
      { label: "국부펀드를 헐어 버틴다", effects: { economy: -5, approval: 4 }, gdp: -0.8, debt: 2,
        result: "복지 예산은 지켰습니다. 미래 세대를 위해 모아둔 돈이 줄었습니다." },
      { label: "탈석유 산업에 올인한다", effects: { economy: -4, environment: 7, diplomacy: 3 }, gdp: -1.0,
        ongoing: { months: 36, growth: 0.3 },
        followups: [{ after: 24, text: "석유 밖에서 번 수출액이 처음으로 눈에 띄게 늘었습니다.", tone: "good", effects: { economy: 3 } }],
        result: "넓은 땅에 태양광 단지가 들어서기 시작했습니다. 당장의 살림은 빠듯해졌습니다." },
      { label: "연료 보조금을 끊는다", effects: { economy: 6, approval: -10 }, gdp: 0.4, debt: -3,
        followups: [{ after: 2, text: "연료값 인상에 항의하는 시위가 지방 도시로 번졌습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "기름값이 하룻밤에 세 배가 됐습니다. 주유소마다 긴 항의 줄이 생겼습니다." }
    ]
  },
  {
    id: "da_eco_013", category: "economy", speaker: "인프라 장관", icon: "🚄",
    title: "공짜에 가까운 고속철도",
    text: "{title}님, {power} 정부가 고속철도를 거의 공짜로 지어주겠다고 합니다. 대신 30년 상환 차관이고, 담보는 광산과 물류 거점 운영권입니다.",
    tags: ["developing"],
    choices: [
      { label: "덥석 받는다", effects: { economy: 7, security: -5, environment: -4 }, gdp: 1.2, debt: 6,
        ongoing: { months: 36, growth: 0.4 },
        followups: [{ after: 30, text: "고속철도가 개통됐습니다. 담보로 잡힌 광산에는 상대국 깃발이 걸렸습니다.", tone: "neutral", effects: { economy: 2 } }],
        result: "차관 계약서에 서명했습니다. 착공식에는 상대국 노동자 수천 명이 함께했습니다." },
      { label: "조건을 낮춰 재협상한다", effects: { economy: 4, diplomacy: -4 }, gdp: 0.5, debt: 3,
        ongoing: { months: 24, growth: 0.2 },
        result: "노선이 절반으로 줄었습니다. 상대국 대사는 표정이 굳었습니다." },
      { label: "우리 힘으로 천천히 짓는다", effects: { security: 3, economy: -4, approval: -3 }, debt: 1,
        result: "자주적인 선택이라는 평가가 나왔습니다. 완공은 15년 뒤로 예상됩니다." }
    ]
  },
  {
    id: "da_eco_014", category: "economy", speaker: "서민물가 담당관", icon: "🥐",
    title: "길거리 간식 값 폭등",
    text: "{title}님, {capital} 길거리 간식 값이 1년 새 세 배가 됐습니다. SNS에선 '간식 지수'가 지지율보다 화제입니다.",
    choices: [
      { label: "국가 간식 원료 비축기지를 만든다", effects: { approval: 5, economy: -3, diplomacy: -2 },
        result: "국가 비축 설탕과 밀가루 500톤이 확보됐습니다. 외신은 이를 '이번 주 가장 이상한 뉴스'로 꼽았습니다." },
      { label: "밀가루·설탕 관세를 내린다", effects: { economy: 3, diplomacy: 2, approval: -5 }, gdp: 0.2,
        result: "간식 값은 내렸는데, 국내 곡물 농가가 트랙터를 몰고 수도로 올라왔습니다." },
      { label: "간식은 자유시장이다", effects: { economy: 2, approval: -4 },
        result: "'간식 상권'이라는 말이 부동산 광고에 등장하기 시작했습니다." }
    ]
  },
  {
    id: "da_eco_015", category: "economy", speaker: "대변인", icon: "🤧",
    title: "총재의 재채기",
    text: "{title}님, 중앙은행 총재가 생방송 금리 발표 중 재채기를 세 번 했습니다. 시장은 이걸 '금리 세 번 인상' 신호로 읽고 주가가 4% 빠졌습니다.",
    choices: [
      { label: "총재에게 해명 회견을 시킨다", effects: { economy: 3, approval: -3 }, gdp: 0.2,
        result: "총재가 '꽃가루 알레르기일 뿐'이라고 밝혔습니다. 국민들은 '이게 나라냐'며 웃었습니다." },
      { label: "총재를 교체한다", effects: { economy: 2, approval: 3, diplomacy: -4 },
        followups: [{ after: 6, text: "중앙은행 독립성을 걱정한 해외 자금 일부가 빠져나갔습니다.", tone: "bad", effects: { economy: -2 } }],
        result: "새 총재는 마스크를 쓰고 등장했습니다. 해외 투자자들은 중앙은행 독립성을 걱정했습니다." },
      { label: "도심 꽃가루 나무를 바꾼다", effects: { approval: 4, environment: -4, economy: -2 },
        result: "가로수 교체 사업이 시작됐습니다. 시장은 여전히 총재의 코만 쳐다봤습니다." }
    ]
  },
  {
    id: "da_eco_016", category: "economy", speaker: "과학기술부 장관", icon: "🤖",
    title: "로봇세를 걷자",
    text: "{title}님, 공장과 물류창고 일자리의 40%가 로봇으로 바뀌었습니다. 로봇 한 대당 세금을 매기자는 법안이 올라왔습니다.",
    minMonth: 80, focus: ["tech"],
    choices: [
      { label: "로봇세를 도입한다", effects: { approval: 7, economy: -4 }, gdp: -0.8, debt: -2,
        result: "로봇 한 대당 해마다 세금이 붙었습니다. 로봇 회사들은 {neighbor:로} 이전을 검토하기 시작했습니다." },
      { label: "로봇 산업을 더 밀어준다", effects: { economy: 7, approval: -8, security: 2 }, gdp: 1.0,
        ongoing: { months: 24, growth: 0.4 },
        followups: [{ after: 12, text: "로봇에 일자리를 잃은 노동자들이 {capital}에서 대규모 집회를 열었습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "{country:이} 로봇 수출 강국으로 떠오르기 시작했습니다. 실직자 집회는 점점 커졌습니다." },
      { label: "재교육 바우처를 뿌린다", effects: { approval: 4, economy: -3, diplomacy: 2 }, debt: 2,
        followups: [{ after: 12, text: "재교육을 마친 노동자 수천 명이 로봇 정비 일자리를 얻었습니다.", tone: "good", effects: { economy: 2 } }],
        result: "50대 용접공이 로봇 정비사로 재취업한 사연이 해외 언론에도 소개됐습니다." }
    ]
  },
  {
    id: "da_eco_017", category: "economy", speaker: "사이버안보 수석", icon: "💻",
    title: "해커가 은행을 털었습니다",
    text: "{title}님, 해커 조직이 시중은행 전산망을 뚫고 고객 예금 수백만 달러를 빼냈습니다. 시민들이 ATM 앞에 줄을 서고 있습니다.",
    choices: [
      { label: "사이버 방어청을 신설한다", effects: { security: 7, economy: -3 }, debt: 1,
        ongoing: { months: 24, effects: { security: 0.1 } },
        result: "사이버 방어청이 문을 열었습니다. 첫해 예산이 전투기 두 대 값이었습니다." },
      { label: "잡힌 해커를 스카우트한다", effects: { security: 5, economy: 4, approval: -6 }, gdp: 0.2,
        result: "체포된 해커가 국가 보안 고문이 됐습니다. 피해자들은 어이가 없다는 반응이었습니다." },
      { label: "은행에 전액 배상시킨다", effects: { approval: 6, security: -4 },
        followups: [{ after: 5, text: "같은 해커 조직이 다른 은행을 또 노렸다는 첩보가 들어왔습니다.", tone: "bad", effects: { security: -2 } }],
        result: "예금은 돌아왔습니다. 정작 해커 조직은 아직 잡히지 않았습니다." }
    ]
  },
  {
    id: "da_eco_018", category: "economy", speaker: "해양물류부 장관", icon: "⚓",
    title: "항구와 물류 기지를 무인화하자",
    text: "{title}님, 무인 크레인과 자율주행 트럭으로 항구와 물류 기지를 전면 자동화하자는 계획입니다. 물동량은 두 배, 하역 노동자는 절반이 됩니다.",
    minMonth: 60,
    choices: [
      { label: "전면 자동화한다", effects: { economy: 7, approval: -7, security: -2 }, gdp: 0.8,
        ongoing: { months: 24, growth: 0.3 },
        followups: [{ after: 4, text: "하역 노조의 파업이 한 달째 이어졌습니다.", tone: "bad", effects: { economy: -2 } }],
        result: "물류 기지가 24시간 쉬지 않고 돌아가게 됐습니다. 노조는 파업에 들어갔고, 보안팀은 해킹을 걱정했습니다." },
      { label: "노동자 재배치와 함께 간다", effects: { economy: 4, approval: -2 }, gdp: 0.4,
        result: "크레인 기사들이 관제실 요원으로 옮겨 갔습니다. 속도는 느려도 잡음은 적었습니다." },
      { label: "지금 방식을 지킨다", effects: { approval: 4, economy: -3 },
        result: "하역 노동자들이 환호했습니다. 화물 일부는 {neighbor} 쪽 물류 거점으로 빠져나갔습니다." }
    ]
  },
  {
    id: "da_eco_019", category: "economy", speaker: "과학기술부 장관", icon: "🚀",
    title: "우주 발사장을 유치할까요",
    text: "{title}님, 민간 우주 기업들이 {city} 외곽에 로켓 발사장을 짓고 싶어 합니다. 군은 이참에 정찰위성을 먼저 쏘자고 합니다.",
    minMonth: 80,
    choices: [
      { label: "민간 발사장을 허가한다", effects: { economy: 6, environment: -5, approval: -2 }, gdp: 0.6,
        ongoing: { months: 36, growth: 0.2 },
        followups: [{ after: 18, text: "첫 상업 위성이 {country}에서 우주로 올라갔습니다.", tone: "good", effects: { approval: 3 } }],
        result: "발사장 공사가 시작됐습니다. 인근 철새 서식지가 반으로 줄었습니다." },
      { label: "군사 위성부터 쏜다", effects: { security: 8, diplomacy: -5, economy: -2 }, debt: 2,
        result: "정찰위성 발사가 결정됐습니다. {neighbor:이} '군사적 도발'이라며 대사를 불러들였습니다." },
      { label: "우리 땅은 안 된다", effects: { environment: 4, economy: -3 },
        result: "부지는 지켰습니다. 발사장은 {neighbor:로} 가기로 했습니다." }
    ]
  },
  {
    id: "da_eco_020", category: "economy", speaker: "관세청장", icon: "📦",
    title: "가짜 명품이 쏟아집니다",
    text: "{title}님, 국경과 항구로 밀수품과 가짜 명품이 쏟아져 들어옵니다. 단속하면 세수는 늘지만 시장 상인들의 반발이 큽니다.",
    choices: [
      { label: "세관 단속을 대폭 강화한다", effects: { economy: 4, security: 4, approval: -4 }, gdp: 0.3,
        result: "가짜 명품 30만 점이 압수됐습니다. 상인들은 '먹고살 길을 막는다'며 항의했습니다." },
      { label: "적당히 눈감아준다", effects: { approval: 4, economy: -2, security: -4 },
        followups: [{ after: 8, text: "밀수 조직이 무기까지 들여오기 시작했다는 첩보가 들어왔습니다.", tone: "bad", effects: { security: -3 } }],
        result: "시장은 활기를 찾았습니다. 밀수 조직의 배짱도 함께 커졌습니다." },
      { label: "압수품으로 박람회를 연다", effects: { economy: 4, diplomacy: -5 }, gdp: 0.2,
        result: "'세계 가짜 명품 박람회'에 관광객이 몰렸습니다. 해외 브랜드들이 일제히 항의 서한을 보냈습니다." }
    ]
  },
  {
    id: "da_eco_021", category: "economy", speaker: "지역 축제 위원장", icon: "🎃",
    title: "거대 호박 대회 초청",
    text: "{title}님, 올해 '거대 호박 대회' 우승 호박이 800kg입니다. {title}님이 직접 시상해 주시면 지역 경제가 산다고 합니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "직접 내려가 시상한다", effects: { approval: 3, economy: 2, security: -2 },
        result: "호박 위에서 찍은 기념사진이 화제가 됐습니다. 경호팀은 호박 뒤에 숨느라 고생했습니다." },
      { label: "축하 영상만 보낸다", effects: { economy: 2, approval: -2 },
        result: "축제는 무사히 끝났습니다. 주민들은 '호박만도 못한 대접'이라며 서운해했습니다." }
    ]
  },
  {
    id: "da_eco_022", category: "economy", speaker: "경제부총리", icon: "📈",
    title: "규제 300개를 풀자",
    text: "{title}님, 재임 10년의 경제 성적표가 나왔습니다. 성장률은 괜찮지만 규제가 너무 많다는 평가입니다. 규제 300개를 한꺼번에 풀자는 안이 올라왔습니다.",
    minMonth: 120, focus: ["growth"],
    choices: [
      { label: "300개를 한 번에 푼다", effects: { economy: 8, environment: -6, security: -3 }, gdp: 1.0,
        ongoing: { months: 24, growth: 0.4 },
        followups: [{ after: 10, text: "안전 규정이 사라진 공사장에서 큰 사고가 났습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "투자가 쏟아졌습니다. 안전 점검과 환경 영향 평가 규정도 함께 사라졌습니다." },
      { label: "신산업 규제만 푼다", effects: { economy: 5, approval: -3 }, gdp: 0.5,
        ongoing: { months: 12, growth: 0.2 },
        result: "드론 배달과 원격 의료가 풀렸습니다. 기존 업계는 '형평성'을 따졌습니다." },
      { label: "규제는 국민 안전이다", effects: { security: 4, economy: -3 },
        result: "규제는 그대로 남았습니다. 경제 단체는 '기업하기 힘든 나라'라는 보고서를 냈습니다." }
    ]
  },

  // ===================== 복지 → 민심 (v1 a_wel_*) =====================
  {
    id: "da_wel_001", category: "approval", speaker: "복지부 장관", icon: "💳",
    title: "기본소득 실험",
    text: "{title}님, 한 지역 주민 전원에게 매달 일정 금액을 2년간 지급하는 기본소득 실험을 제안합니다. 찬반이 팽팽합니다.",
    minMonth: 4, maxMonth: 80, focus: ["welfare"],
    choices: [
      { label: "실험을 시작한다", effects: { approval: 6, economy: -4 }, debt: 1,
        setFlags: ["da_basic_income"],
        followups: [{ after: 12, text: "기본소득 실험 지역에서 창업이 늘었다는 중간 보고가 나왔습니다.", tone: "good", effects: { economy: 1 } }],
        result: "실험 지역 주민들에게 첫 지급이 이뤄졌습니다. 전 세계 연구자들이 주목했습니다." },
      { label: "전국으로 바로 확대한다", effects: { approval: 12, economy: -6 }, gdp: -0.8, debt: 6,
        setFlags: ["da_basic_income"],
        followups: [{ after: 6, text: "기본소득 재원을 두고 국채 발행 논란이 커졌습니다.", tone: "bad", effects: { economy: -2 } }],
        result: "전 국민 통장에 첫 기본소득이 꽂혔습니다. 재무장관은 사표를 품고 다닌다는 소문이 돌았습니다." },
      { label: "일하는 사람에게만 준다", effects: { economy: 3, approval: -4 },
        result: "근로장려금이 늘었습니다. '기본소득은 어디 갔냐'는 댓글이 쏟아졌습니다." }
    ]
  },
  {
    id: "da_wel_002", category: "approval", speaker: "정책연구원장", icon: "📊",
    title: "기본소득 성적표",
    text: "{title}님, 기본소득 실험 결과가 나왔습니다. 행복도와 창업은 늘었고, 근로시간은 4% 줄었습니다. 이제 어떻게 할까요?",
    requires: ["da_basic_income"], minMonth: 30, weight: 2,
    choices: [
      { label: "정식 제도로 만든다", effects: { approval: 9, economy: -5 }, gdp: -0.8, debt: 4,
        ongoing: { months: 36, effects: { approval: 0.1 }, growth: -0.2 },
        result: "기본소득법이 통과됐습니다. {country:은} 세계에서 가장 과감한 복지 실험국이 됐습니다." },
      { label: "탄소세로 재원을 마련한다", effects: { environment: 6, approval: 3, economy: -6 }, gdp: -0.5,
        ongoing: { months: 24, effects: { environment: 0.15 } },
        result: "'탄소 배당'이라는 이름으로 제도가 굳어졌습니다. 공장들은 울상이었습니다." },
      { label: "실험을 종료한다", effects: { economy: 5, approval: -8 }, debt: -2,
        clearFlags: ["da_basic_income"],
        result: "지급이 끝났습니다. 실험 지역 카페 사장님은 '손님이 반으로 줄었다'고 말했습니다." }
    ]
  },
  {
    id: "da_wel_003", category: "approval", speaker: "연금공단 이사장", icon: "👴",
    title: "연금이 바닥납니다",
    text: "{title}님, 이대로면 국민연금이 30년 안에 바닥납니다. 누군가는 손해를 봐야 합니다.",
    tags: ["aging"], focus: ["welfare"],
    choices: [
      { label: "보험료를 올린다", effects: { economy: 4, approval: -6 }, debt: -2,
        result: "기금 고갈 시점이 20년 늦춰졌습니다. 월급 명세서를 본 직장인들은 말을 잃었습니다." },
      { label: "받는 나이를 늦춘다", effects: { economy: 6, approval: -9 }, gdp: 0.3, debt: -3,
        followups: [{ after: 3, text: "연금 개혁에 반대하는 은퇴 예정자들의 집회가 열렸습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "연금 받는 나이가 늦춰졌습니다. 은퇴를 앞둔 세대가 거리로 나왔습니다." },
      { label: "국고로 메운다", effects: { approval: 5, economy: -4 }, gdp: -0.4, debt: 5,
        result: "당장은 조용해졌습니다. 청년들은 '청구서는 우리한테 온다'고 말했습니다." }
    ]
  },
  {
    id: "da_wel_004", category: "approval", speaker: "교육부 장관", icon: "🍱",
    title: "급식 확대와 디저트 청원",
    text: "{title}님, 무상급식을 고등학교까지 확대하자는 요구가 큽니다. 급식에 달콤한 디저트를 매일 넣어 달라는 학생 청원도 함께 들어왔습니다.",
    choices: [
      { label: "전면 확대한다", effects: { approval: 7, economy: -4 }, debt: 2,
        ongoing: { months: 24, effects: { approval: 0.1 } },
        result: "모든 학생이 무상급식을 받게 됐습니다. 지방 재정 담당자들은 계산기를 두드렸습니다." },
      { label: "소득 하위만 지원한다", effects: { economy: 3, approval: -4 },
        result: "예산은 아꼈지만, '눈칫밥'이라는 말이 다시 나오기 시작했습니다." },
      { label: "확대하고 디저트도 넣는다", effects: { approval: 9, economy: -4 }, debt: 2.5,
        followups: [{ after: 12, text: "학생 충치가 늘었다는 치과의사협회 보고서가 나왔습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "학생 만족도가 98%를 찍었습니다. 치과의사협회가 감사패를 보내왔습니다." }
    ]
  },
  {
    id: "da_wel_005", category: "approval", speaker: "보건부 장관", icon: "🩺",
    title: "지방에 의사가 없습니다",
    text: "{title}님, 지방 병원에 의사가 없어 산모가 몇 시간을 달려 출산하는 일이 생겼습니다. 응급실 불이 하나둘 꺼지고 있습니다.",
    choices: [
      { label: "공공의대를 세운다", effects: { approval: 6, economy: -4 }, debt: 2,
        followups: [{ after: 36, text: "공공의대 첫 학생들이 지방 병원 실습을 시작했습니다.", tone: "good", effects: { approval: 3 } }],
        result: "공공의대 설립법이 통과됐습니다. 첫 졸업생은 10년 뒤에 나옵니다." },
      { label: "원격진료를 허용한다", effects: { economy: 5, approval: 2, security: -3 }, gdp: 0.3,
        result: "스마트폰 진료가 시작됐습니다. 해커들이 진료 기록을 노린다는 경고가 나왔습니다." },
      { label: "해외 의사를 영입한다", effects: { diplomacy: 4, approval: 3, economy: -5 },
        result: "{partner} 등지에서 온 의사들이 지방 병원에 부임했습니다. 진료실마다 통역 앱 소리가 울렸습니다." }
    ]
  },
  {
    id: "da_wel_006", category: "approval", speaker: "인구전략 장관", icon: "👶",
    title: "출생아 역대 최저",
    text: "{title}님, 작년 출생아 수가 역대 최저입니다. 이대로면 50년 뒤 {country} 인구가 절반이 됩니다.",
    tags: ["aging"],
    choices: [
      { label: "아이마다 목돈을 준다", effects: { approval: 8, economy: -4 }, gdp: -0.4, debt: 4,
        followups: [{ after: 12, text: "출생아 수가 몇 년 만에 처음으로 늘었다는 통계가 나왔습니다.", tone: "good", effects: { approval: 3 } }],
        result: "산부인과 예약이 밀려들었습니다. 재정 당국은 밤잠을 설쳤습니다." },
      { label: "육아휴직을 3년으로 늘린다", effects: { approval: 6, economy: -6 }, gdp: -0.4,
        result: "부모들은 환영했지만, 작은 회사들은 대체 인력을 구하지 못해 쩔쩔맸습니다." },
      { label: "이민의 문을 연다", effects: { economy: 6, diplomacy: 3, approval: -7 }, gdp: 0.5,
        ongoing: { months: 36, growth: 0.2 },
        result: "젊은 이민자들이 들어오기 시작했습니다. 일부 지역에서 반대 집회가 열렸습니다." }
    ]
  },
  {
    id: "da_wel_007", category: "approval", speaker: "비서실장", icon: "📢",
    title: "광장이 가득 찼습니다",
    text: "{title}님, 생활고에 지친 시민 수십만 명이 광장에 모였습니다. '이게 나라냐'는 구호가 집무실까지 들립니다.",
    when: { approval: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "긴급 생활지원금을 뿌린다", effects: { approval: 10, economy: -4 }, gdp: -0.3, debt: 4,
        result: "전 가구에 한 달 치 생활비가 지급됐습니다. 광장의 인파가 절반으로 줄었습니다." },
      { label: "직접 광장에 나가 사과한다", effects: { approval: 8, security: -5 },
        result: "{title}님의 눈물이 생중계됐습니다. 경호처는 밤새 한숨도 못 잤습니다." },
      { label: "경찰로 해산시킨다", effects: { security: 5, approval: -6, diplomacy: -6 },
        followups: [{ after: 2, text: "강제 해산 영상이 해외 언론에 잇따라 실렸습니다.", tone: "bad", effects: { diplomacy: -2 } }],
        result: "광장은 비었습니다. 외신 1면에 물대포 사진이 실렸습니다." }
    ]
  },
  {
    id: "da_wel_008", category: "approval", speaker: "국토부 장관", icon: "🏘️",
    title: "공공임대 대량 공급",
    text: "{title}님, 집 없는 청년과 신혼부부를 위해 공공임대 아파트를 대규모로 짓자는 계획입니다. 땅은 도시 주변 녹지를 풀어야 합니다.",
    minMonth: 6, maxMonth: 110, focus: ["welfare"],
    choices: [
      { label: "녹지를 풀어 짓는다", effects: { approval: 8, environment: -9, economy: -3 }, gdp: 0.4, debt: 3,
        setFlags: ["da_public_housing"],
        followups: [{ after: 24, text: "첫 공공임대 단지에 입주가 시작됐습니다.", tone: "good", effects: { approval: 3 } }],
        result: "도시 외곽 숲에 측량 깃발이 꽂혔습니다. 청년 커뮤니티는 '드디어'라며 환호했습니다." },
      { label: "도심 빈 건물을 개조한다", effects: { approval: 4, economy: -4, environment: 2 }, debt: 2,
        setFlags: ["da_public_housing"],
        result: "빈 사무실이 원룸으로 바뀌기 시작했습니다. 공급 속도는 느리지만 숲은 지켰습니다." },
      { label: "민간 건설사에 맡긴다", effects: { economy: 5, approval: -5 }, gdp: 0.5,
        result: "고급 아파트가 줄줄이 올라갔습니다. 청년들은 분양가를 보고 창을 닫았습니다." }
    ]
  },
  {
    id: "da_wel_009", category: "approval", speaker: "국토부 장관", icon: "🎰",
    title: "공공임대 추첨 대란",
    text: "{title}님, 첫 공공임대 단지 경쟁률이 870 대 1입니다. 그런데 당첨자 중에 고급 스포츠카 주인이 섞여 있었습니다.",
    requires: ["da_public_housing"], minMonth: 24, weight: 2,
    choices: [
      { label: "당첨자를 전수 조사한다", effects: { approval: 5, economy: -3 },
        result: "부정 당첨자 412명이 적발됐습니다. 스포츠카 주인은 '삼촌 차'라고 해명했습니다." },
      { label: "물량을 두 배로 늘린다", effects: { approval: 8, economy: -3, environment: -4 }, gdp: -0.3, debt: 3,
        followups: [{ after: 18, text: "2차 공공임대 단지 공사가 예정보다 빨리 끝났습니다.", tone: "good", effects: { approval: 2 } }],
        result: "2차 공급 계획이 발표됐습니다. 건설 현장의 흙먼지도 두 배가 됐습니다." },
      { label: "추첨을 생방송으로 한다", effects: { approval: 4, economy: -2 },
        result: "추첨 방송 시청률이 인기 드라마를 넘었습니다. 탈락자들의 단체 탄식이 화제가 됐습니다." }
    ]
  },
  {
    id: "da_wel_010", category: "approval", speaker: "국민청원 담당관", icon: "😴",
    title: "낮잠 의무화 청원",
    text: "{title}님, '오후 2시 전 국민 낮잠 30분 의무화' 청원이 100만 명을 넘었습니다. 청원인은 '나라도 좀 쉬어야 한다'고 주장합니다.",
    choices: [
      { label: "낮잠을 법으로 보장한다", effects: { approval: 8, economy: -6, diplomacy: -2 }, gdp: -0.4,
        result: "오후 2시, {country} 전역에 코 고는 소리가 울려 퍼졌습니다. 해외 거래처는 전화를 받지 않는 공무원에 당황했습니다." },
      { label: "공공기관만 시범 실시한다", effects: { approval: 3, economy: -2 },
        followups: [{ after: 6, text: "낮잠 시범 기관의 오후 업무 실수가 12% 줄었다는 보고가 나왔습니다.", tone: "good", effects: { economy: 1 } }],
        result: "구청 민원실에 '낮잠 중' 팻말이 걸렸습니다." },
      { label: "단호히 거절한다", effects: { economy: 3, approval: -5 },
        result: "'우리 {title}님은 잠도 안 자냐'는 밈이 온라인을 휩쓸었습니다." }
    ]
  },
  {
    id: "da_wel_011", category: "approval", speaker: "교통공사 사장", icon: "🚌",
    title: "어르신 무임승차 적자",
    text: "{title}님, 어르신 대중교통 무임승차로 적자가 쌓였습니다. 조사해 보니 무임 승객의 30%가 '심심해서 종점까지 왕복'하신답니다.",
    tags: ["aging"],
    choices: [
      { label: "무임 나이를 70세로 올린다", effects: { economy: 5, approval: -7 }, debt: -1,
        result: "적자는 줄었습니다. 노인회는 거세게 반발했습니다." },
      { label: "국비로 적자를 메운다", effects: { approval: 5, economy: -4 }, debt: 1.5,
        result: "버스와 열차는 그대로입니다. 종점 왕복 어르신들도 그대로였습니다." },
      { label: "어르신을 안전도우미로 쓴다", effects: { security: 3, approval: 3, economy: -4 },
        followups: [{ after: 6, text: "어르신 안전도우미가 배치된 정류장에서 소매치기가 눈에 띄게 줄었습니다.", tone: "good", effects: { security: 2 } }],
        result: "형광 조끼를 입은 어르신들이 정류장마다 섰습니다." }
    ]
  },
  {
    id: "da_wel_012", category: "approval", speaker: "청년 대표", icon: "🎓",
    title: "청년에게 일자리를",
    text: "{title}님, 청년 실업률이 25%입니다. 청년들은 '수당보다 일자리를 달라'고 하고, 재무부는 '돈이 없다'고 합니다.",
    tags: ["young"],
    choices: [
      { label: "청년수당을 준다", effects: { approval: 8, economy: -3 }, gdp: -0.2, debt: 3,
        result: "청년수당 신청 사이트가 접속 폭주로 다운됐습니다." },
      { label: "직업 훈련 학교를 세운다", effects: { economy: 4, approval: -3 }, gdp: 0.3, debt: 1,
        ongoing: { months: 36, growth: 0.2 },
        followups: [{ after: 24, text: "직업 훈련 학교 첫 졸업생 대부분이 일자리를 찾았습니다.", tone: "good", effects: { approval: 3 } }],
        result: "코딩·용접·간호 학교가 문을 열었습니다. '당장 월세가 없다'는 불만도 컸습니다." },
      { label: "청년 공공근무단을 만든다", effects: { approval: 6, economy: -3 }, debt: 2,
        result: "청년들이 조끼를 입고 마을 보수와 돌봄 현장에 나섰습니다. 임금 예산이 해마다 불어났습니다." }
    ]
  },
  {
    id: "da_wel_013", category: "approval", speaker: "재무장관", icon: "💰",
    title: "세금이 남아돕니다",
    text: "{title}님, 경기 호황으로 세금이 예상보다 훨씬 많이 걷혔습니다. 벌써 모든 부처가 이 돈을 노리고 있습니다.",
    when: { economy: ">75" }, weight: 2,
    choices: [
      { label: "전 국민 보너스를 준다", effects: { approval: 10, economy: -3 }, gdp: 0.4,
        result: "모든 국민에게 보너스가 지급됐습니다. 백화점 매출이 사상 최고를 찍었습니다." },
      { label: "나랏빚부터 갚는다", effects: { economy: 4, diplomacy: 3, approval: -5 }, debt: -6,
        followups: [{ after: 6, text: "국가 신용등급이 한 단계 올랐습니다.", tone: "good", effects: { economy: 2 } }],
        result: "빚이 줄었습니다. 국민들은 '내 몫은 어디 갔냐'고 물었습니다." },
      { label: "국방비에 쓴다", effects: { security: 9, approval: -4, diplomacy: -4 },
        result: "최신 장비를 대거 주문했습니다. {neighbor:이} '군비 경쟁'이라며 날을 세웠습니다." }
    ]
  },
  {
    id: "da_wel_014", category: "approval", speaker: "복지부 장관", icon: "🦾",
    title: "돌봄 로봇 보급",
    text: "{title}님, 혼자 사는 어르신 댁에 돌봄 로봇을 보급하자는 안입니다. 로봇 회사들은 수출 기회라며 들떠 있습니다.",
    minMonth: 80, focus: ["welfare", "tech"],
    choices: [
      { label: "전국에 보급한다", effects: { economy: 5, approval: 3, security: -4 }, gdp: 0.4, debt: 2,
        followups: [{ after: 8, text: "해커가 돌봄 로봇 스피커로 노래를 틀어 소동이 났습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "로봇이 약 드실 시간을 알려드리기 시작했습니다." },
      { label: "요양보호사를 늘린다", effects: { approval: 5, economy: -3 }, debt: 1.5,
        result: "사람 손이 닿는 돌봄이 늘었습니다. 인건비 예산은 빠듯해졌습니다." },
      { label: "시범 지역만 한다", effects: { economy: 3, approval: -2 }, gdp: 0.2,
        result: "시범 지역 어르신들이 로봇에게 이름을 붙여주기 시작했습니다." }
    ]
  },
  {
    id: "da_wel_015", category: "approval", speaker: "고용부 차관", icon: "🏖️",
    title: "실업급여로 해외여행?",
    text: "{title}님, 실업급여를 받으며 해외 휴양지 사진을 SNS에 올린 사람들이 적발됐습니다. 제도를 손보자는 목소리가 큽니다.",
    choices: [
      { label: "부정수급을 전수 조사한다", effects: { economy: 4, approval: -3 }, debt: -1,
        result: "부정수급 1만 2천 건이 적발됐습니다. 진짜 실직자들도 서류 지옥에 빠졌습니다." },
      { label: "구직 활동 의무를 강화한다", effects: { economy: 4, approval: -5 }, gdp: 0.2,
        result: "매주 면접 인증이 의무가 됐습니다. 고용센터 대기 줄이 건물 밖까지 이어졌습니다." },
      { label: "재난 대비 일자리로 잇는다", effects: { security: 4, environment: 2, economy: -3 },
        result: "실업자들이 산불 감시원과 제방 보수 요원으로 투입됐습니다." }
    ]
  },
  {
    id: "da_wel_016", category: "approval", speaker: "동네 부모 모임 대표", icon: "🛝",
    title: "놀이터 미끄럼틀이 녹슬었어요",
    text: "{title}님, 동네 놀이터 미끄럼틀이 녹슬어 아이가 다칠 뻔했습니다. 비슷한 민원이 전국에서 들어옵니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "전국 놀이터를 점검한다", effects: { security: 3, approval: 2, economy: -3 },
        result: "낡은 놀이기구 2천 개가 교체됐습니다. 아이들은 새 그네를 차지하려 줄을 섰습니다." },
      { label: "놀이터 부지를 상가로 바꾼다", effects: { economy: 4, approval: -4 }, gdp: 0.1,
        result: "놀이터 자리에 카페가 들어섰습니다. 아이들은 주차장에서 술래잡기를 했습니다." }
    ]
  },
  {
    id: "da_wel_017", category: "approval", speaker: "도시 시장 협의회", icon: "🏚️",
    title: "역 앞 노숙인 문제",
    text: "{title}님, 대도시 역 앞에 노숙인이 늘면서 상인들의 민원과 안전 사고가 잇따릅니다. 시장들이 정부 대책을 요구합니다.",
    choices: [
      { label: "자립 주택을 제공한다", effects: { approval: 4, security: 3, economy: -4 }, debt: 1,
        followups: [{ after: 12, text: "자립 주택 입주자 상당수가 일자리를 찾아 자립했다는 조사가 나왔습니다.", tone: "good", effects: { approval: 2 } }],
        result: "노숙인 수백 명이 작은 원룸에 입주했습니다. 역 앞이 한결 조용해졌습니다." },
      { label: "단속으로 내보낸다", effects: { economy: 3, security: 2, approval: -6 },
        result: "역 앞은 깨끗해졌습니다. 노숙인들은 옆 동네 공원으로 옮겨 갔을 뿐이었습니다." },
      { label: "역 앞을 재개발한다", effects: { economy: 5, approval: -3, environment: -3 }, gdp: 0.4,
        result: "역 앞에 쇼핑몰 공사가 시작됐습니다. 오래된 골목과 가로수가 함께 사라졌습니다." }
    ]
  },
  {
    id: "da_wel_018", category: "approval", speaker: "노동부 장관", icon: "🧓",
    title: "정년을 70세로?",
    text: "{title}님, 건강한 60대가 넘쳐납니다. 정년을 70세로 늘리자는 안에 청년들은 '그럼 우리 자리는요?'라고 묻습니다.",
    minMonth: 110, tags: ["aging"],
    choices: [
      { label: "정년을 70세로 늘린다", effects: { economy: 6, approval: -5 }, gdp: 0.4,
        ongoing: { months: 24, growth: 0.2 },
        result: "숙련 기술자들이 현장에 남았습니다. 청년 구직자들의 한숨은 깊어졌습니다." },
      { label: "시니어 재난 구조대를 만든다", effects: { security: 4, approval: 3, economy: -2 },
        result: "은퇴한 소방관과 군인들이 재난 구조대로 다시 뭉쳤습니다." },
      { label: "정년은 그대로 둔다", effects: { approval: 5, economy: -4 },
        result: "청년들은 안도했습니다. 기업들은 숙련 인력 공백에 머리를 싸맸습니다." }
    ]
  },

  // ===================== 환경 (v1 a_env_*) =====================
  {
    id: "da_env_001", category: "environment", speaker: "에너지부 장관", icon: "⚛️",
    title: "원전을 새로 지을까요",
    text: "{title}님, 전기 수요가 폭증하는데 화력발전은 공기를 더럽힙니다. 새 원전(소형 원자로 포함)을 짓자는 안이 올라왔고, 후보지 주민들은 촛불을 들었습니다.",
    maxMonth: 90, when: { economy: ">40" },
    choices: [
      { label: "새 원전을 짓는다", effects: { economy: 7, environment: 5, approval: -10 }, gdp: 0.5, debt: 4,
        setFlags: ["da_nuclear"],
        ongoing: { months: 36, growth: 0.2 },
        followups: [{ after: 24, text: "새 원자로가 전력망에 처음 연결됐습니다.", tone: "good", effects: { economy: 3 } }],
        result: "원전 부지가 확정됐습니다. 후보지 주민들은 '우리 마을은 안 된다'며 농성에 들어갔습니다." },
      { label: "태양광·풍력에 투자한다", effects: { environment: 8, economy: -4 }, gdp: -0.3, debt: 2,
        ongoing: { months: 24, effects: { environment: 0.1 } },
        result: "산비탈과 지붕마다 태양광 패널이 깔리기 시작했습니다. 전기요금 고지서는 조금씩 무거워졌습니다." },
      { label: "석탄 발전을 늘린다", effects: { economy: 7, environment: -12, diplomacy: -3 }, gdp: 0.6,
        followups: [{ after: 12, text: "석탄 발전소 인근 주민들의 호흡기 질환이 늘었다는 보고가 나왔습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "전기는 넉넉해졌습니다. 하늘은 조금씩 누레지기 시작했습니다." }
    ]
  },
  {
    id: "da_env_002", category: "environment", speaker: "원자력안전위원장", icon: "☢️",
    title: "원전 냉각수 누출 경보",
    text: "{title}님, 원전에서 냉각수 누출 경보가 울렸습니다. 방사능 유출은 없다지만 SNS에는 '돌연변이 물고기' 사진이 돌고 있습니다.",
    requires: ["da_nuclear"], minMonth: 40, weight: 2,
    choices: [
      { label: "전 원전을 멈추고 점검한다", effects: { approval: 6, environment: 3, economy: -4 }, gdp: -0.6,
        result: "모든 원전이 멈췄습니다. 여름 전력 예비율이 위험 수준으로 떨어졌습니다." },
      { label: "투명하게 공개하고 돌린다", effects: { economy: 4, approval: -5, diplomacy: -3 },
        followups: [{ after: 6, text: "실시간 점검 공개가 이어지자 원전 불안 여론이 차츰 가라앉았습니다.", tone: "good", effects: { approval: 2 } }],
        result: "점검 결과가 실시간 공개됐습니다. {neighbor:은} 수산물 수입을 잠시 멈췄습니다." },
      { label: "물고기 사진을 고발한다", effects: { security: 3, approval: -8 },
        result: "사진 속 물고기는 원래 그렇게 생긴 심해어로 밝혀졌습니다. 그래도 불신은 남았습니다." }
    ]
  },
  {
    id: "da_env_003", category: "environment", speaker: "산업부 장관", icon: "💡",
    title: "전기가 싸졌습니다",
    text: "{title}님, 원전이 돌아가며 전기요금이 30% 내렸습니다. 데이터센터 기업들이 줄지어 {country}에 오겠다고 합니다.",
    requires: ["da_nuclear"], minMonth: 30,
    choices: [
      { label: "데이터센터를 대거 유치한다", effects: { economy: 8, environment: -6, approval: -2 }, gdp: 1.0,
        ongoing: { months: 24, growth: 0.3 },
        result: "거대한 서버 건물이 줄지어 섰습니다. 냉각수 때문에 근처 하천 수온이 올랐습니다." },
      { label: "요금을 더 내려 국민에게", effects: { approval: 7, environment: -4 },
        result: "한여름에도 에어컨을 마음껏 켜게 됐습니다. 전력 소비량은 사상 최고를 찍었습니다." },
      { label: "남는 전기를 수출한다", effects: { diplomacy: 6, economy: 4, security: -4 }, gdp: 0.5,
        result: "{neighbor:과} 전력 수출 계약을 맺었습니다. 군은 '전력망이 약점이 될 수 있다'고 보고했습니다." }
    ]
  },
  {
    id: "da_env_004", category: "environment", speaker: "환경부 장관", icon: "🌍",
    title: "탄소세를 도입하자",
    text: "{title}님, 국제사회가 탄소 감축 약속을 지키라고 압박합니다. 탄소 1톤당 세금을 매기면 제조업은 비명을 지를 겁니다.",
    focus: ["environment"],
    choices: [
      { label: "강력한 탄소세를 도입한다", effects: { environment: 8, diplomacy: 5, economy: -5 }, gdp: -0.8, debt: -2,
        ongoing: { months: 24, effects: { environment: 0.15 }, growth: -0.2 },
        result: "국제회의에서 {country:이} 모범 사례로 소개됐습니다. 철강 공장 두 곳이 감산에 들어갔습니다." },
      { label: "단계적으로 도입한다", effects: { environment: 4, diplomacy: 2, economy: -3 }, gdp: -0.2,
        ongoing: { months: 36, effects: { environment: 0.1 } },
        result: "10년에 걸쳐 세율을 올리기로 했습니다. 양쪽 모두 '미지근하다'고 했습니다." },
      { label: "국내 산업이 먼저다", effects: { economy: 5, diplomacy: -7, environment: -4 }, gdp: 0.4,
        followups: [{ after: 8, text: "{partner:이} 우리 수출품에 탄소 국경세를 물리겠다고 예고했습니다.", tone: "bad", effects: { economy: -3 } }],
        result: "공장은 그대로 돌아갔습니다. 국제사회의 시선은 차가워졌습니다." }
    ]
  },
  {
    id: "da_env_005", category: "environment", speaker: "환경부 차관", icon: "🥤",
    title: "일회용 컵 퇴출",
    text: "{title}님, {capital} 하천에서 건진 쓰레기의 절반이 일회용 컵입니다. 카페 사장님들은 '설거지는 누가 하냐'고 반발합니다.",
    choices: [
      { label: "일회용 컵을 전면 금지한다", effects: { environment: 7, approval: -5, economy: -2 },
        followups: [{ after: 12, text: "하천에서 건진 일회용 컵이 1년 새 크게 줄었습니다.", tone: "good", effects: { environment: 2 } }],
        result: "카페마다 머그컵이 쌓였습니다. 아르바이트생들의 손이 퉁퉁 불었습니다." },
      { label: "컵 보증금 제도를 만든다", effects: { environment: 4, economy: -3 },
        result: "컵 하나마다 보증금이 붙었습니다. 컵 줍는 부업이 생겼습니다." },
      { label: "종이 빨대로 타협한다", effects: { environment: 2, approval: -4 },
        result: "'종이 빨대가 눅눅해진다'는 민원이 3만 건 접수됐습니다." }
    ]
  },
  {
    id: "da_env_006", category: "environment", speaker: "환경부 장관", icon: "😷",
    title: "숨 막히는 하늘",
    text: "{title}님, 대기오염이 3주째 '매우 나쁨'입니다. 학교는 휴교했고 마스크가 품절됐습니다. 이대로면 국토가 회색이 됩니다.",
    when: { environment: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "공장·발전소를 강제로 멈춘다", effects: { environment: 12, economy: -6 }, gdp: -1.5,
        result: "굴뚝 연기가 멈추자 일주일 만에 파란 하늘이 돌아왔습니다. 산업계는 비상이 걸렸습니다." },
      { label: "차량 2부제를 시행한다", effects: { environment: 6, approval: -6 },
        ongoing: { months: 6, effects: { environment: 0.2 } },
        result: "홀짝 번호판 단속이 시작됐습니다. 출근길 버스가 콩나물시루가 됐습니다." },
      { label: "인공강우를 띄운다", effects: { environment: 5, diplomacy: -4, economy: -2 },
        result: "비가 내려 공기가 씻겼습니다. {neighbor:은} '우리 구름을 훔쳐 갔다'고 항의했습니다." }
    ]
  },
  {
    id: "da_env_007", category: "environment", speaker: "농업부 장관", icon: "🌾",
    title: "석 달째 가뭄",
    text: "{title}님, 석 달째 비가 오지 않습니다. 저수지가 바닥을 드러냈고, 농민들은 공장에 가는 물을 돌려달라고 합니다.",
    tags: ["agriculture"],
    choices: [
      { label: "공업용수를 농업용으로 돌린다", effects: { approval: 6, economy: -5 }, gdp: -0.5,
        result: "논밭에 물이 들어갔습니다. 공단 몇 곳은 생산 라인을 멈췄습니다." },
      { label: "지하수를 대량으로 판다", effects: { economy: 3, approval: 4, environment: -7 },
        followups: [{ after: 18, text: "지하수를 많이 퍼 올린 마을에서 땅꺼짐이 일어났습니다.", tone: "bad", effects: { environment: -3 } }],
        result: "올해 농사는 살렸습니다. 지반 침하 경고가 몇몇 마을에서 나왔습니다." },
      { label: "해외 곡물을 긴급 수입한다", effects: { diplomacy: 4, economy: -4, approval: -2 }, debt: 1,
        result: "{partner}에서 곡물을 긴급 수입해 밥상 물가는 잡았습니다. 농민들은 '우리를 버렸다'며 서운해했습니다." }
    ]
  },
  {
    id: "da_env_008", category: "environment", speaker: "홍보수석", icon: "🕊️",
    title: "셀럽 비둘기 '구구'",
    text: "{title}님, 광장의 비둘기 '구구'가 SNS 팔로워 300만을 넘었습니다. 구구가 앉는 가게마다 줄이 서는데, 구청은 비둘기 먹이 금지를 추진 중입니다.",
    choices: [
      { label: "구구를 홍보대사로 임명한다", effects: { approval: 6, diplomacy: 3, environment: -4 },
        followups: [{ after: 4, text: "광장 비둘기가 세 배로 늘어 상인들의 청소 민원이 쏟아졌습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "구구 굿즈가 10분 만에 매진됐습니다." },
      { label: "먹이 금지를 강행한다", effects: { environment: 4, approval: -6 },
        result: "'구구를 굶기지 마라' 해시태그가 하루 종일 1위였습니다." },
      { label: "구구의 짝을 찾아준다", effects: { approval: 4, economy: -3 },
        result: "구구 커플의 '결혼식' 생중계가 시청률 31%를 기록했습니다. 예산 출처를 묻는 질의서가 날아왔습니다." }
    ]
  },
  {
    id: "da_env_009", category: "environment", speaker: "교통부 장관", icon: "🚗",
    title: "전기차 보조금이 바닥",
    text: "{title}님, 전기차 보조금 예산이 석 달 만에 바닥났습니다. 주유소 사장님과 엔진 정비공들은 생계를 걱정합니다.",
    focus: ["environment"],
    choices: [
      { label: "보조금을 두 배로 늘린다", effects: { environment: 7, economy: -3 }, gdp: -0.2, debt: 2,
        ongoing: { months: 24, effects: { environment: 0.1 } },
        result: "전기차 판매가 두 배가 됐습니다. 재정 당국의 한숨도 두 배가 됐습니다." },
      { label: "보조금 대신 충전소만 짓는다", effects: { economy: 3, environment: 2, approval: -5 },
        result: "충전소는 늘었는데 차를 살 돈이 없다는 불만이 나왔습니다." },
      { label: "내연기관 판매 금지를 선언한다", effects: { environment: 9, diplomacy: 4, approval: -8 }, gdp: -0.6,
        ongoing: { months: 36, effects: { environment: 0.15 } },
        followups: [{ after: 3, text: "자동차 노조가 내연기관 금지에 반대하는 총파업에 들어갔습니다.", tone: "bad", effects: { economy: -3 } }],
        result: "10년 뒤 휘발유차 판매가 금지됩니다. 자동차 노조가 총파업을 예고했습니다." }
    ]
  },
  {
    id: "da_env_010", category: "environment", speaker: "산골 군수", icon: "🚡",
    title: "국립공원에 케이블카",
    text: "{title}님, 한 산골 군이 국립공원에 케이블카와 호텔을 짓게 해달라고 합니다. 이대로면 마을이 사라진다며 군수가 삭발까지 했습니다.",
    choices: [
      { label: "허가한다", effects: { economy: 5, approval: 3, environment: -8 }, gdp: 0.3,
        followups: [{ after: 12, text: "케이블카 개통 뒤 산골 마을 식당과 민박이 북적였습니다.", tone: "good", effects: { economy: 2 } }],
        result: "산 정상까지 10분이면 가게 됐습니다. 산양 서식지가 반으로 줄었습니다." },
      { label: "생태관광으로 대신 돕는다", effects: { environment: 3, economy: -3 },
        result: "숲 해설 프로그램이 생겼습니다. 군수는 머리가 자랄 때까지 지켜보겠다고 했습니다." },
      { label: "단호히 불허한다", effects: { environment: 6, approval: -5 },
        result: "산은 지켰습니다. 군청 앞에는 '도시 사람들만 산 보냐'는 현수막이 걸렸습니다." }
    ]
  },
  {
    id: "da_env_011", category: "environment", speaker: "산림청장", icon: "🌳",
    title: "1인 1나무 운동",
    text: "{title}님, 국민 한 사람이 나무 한 그루씩 심는 '1인 1나무' 운동을 제안합니다. 공휴일 하루를 '식목의 날'로 지정하면 됩니다.",
    minMonth: 4, maxMonth: 80, focus: ["environment"],
    choices: [
      { label: "전 국민 식목일을 선포한다", effects: { environment: 7, approval: 3, economy: -4 }, gdp: -0.2,
        setFlags: ["da_tree_campaign"],
        ongoing: { months: 36, effects: { environment: 0.1 } },
        followups: [{ after: 12, text: "식목의 날에 심은 묘목의 생존율이 80%를 넘었습니다.", tone: "good", effects: { environment: 2 } }],
        result: "하루 만에 묘목 수천만 그루가 심어졌습니다. 삽 판매량이 역대 최고를 찍었습니다." },
      { label: "기업에 나무 심기를 의무화한다", effects: { environment: 5, economy: -5 },
        setFlags: ["da_tree_campaign"],
        ongoing: { months: 24, effects: { environment: 0.1 } },
        result: "회사마다 '탄소 숲'을 하나씩 맡았습니다. 신입사원 첫 업무는 삽질이었습니다." },
      { label: "나무보다 주차장이 급하다", effects: { approval: 3, environment: -4 },
        result: "공원 일부가 주차장이 됐습니다. '콘크리트 정부'라는 별명이 붙었습니다." }
    ]
  },
  {
    id: "da_env_012", category: "environment", speaker: "야생동물 관리관", icon: "🐗",
    title: "멧돼지가 백화점에",
    text: "{title}님, 숲이 너무 잘 자라서 멧돼지가 늘었습니다. 어젯밤엔 멧돼지 가족이 {capital} 백화점 식품관에서 고구마를 먹다 붙잡혔습니다.",
    requires: ["da_tree_campaign"], minMonth: 40, weight: 2,
    choices: [
      { label: "포획단을 투입한다", effects: { security: 4, approval: 2, environment: -4 },
        result: "포획단이 도심 순찰을 시작했습니다. 동물단체는 '숲을 키워놓고 잡느냐'고 물었습니다." },
      { label: "생태통로와 울타리를 만든다", effects: { environment: 5, economy: -5 },
        result: "도시 외곽에 긴 울타리가 생겼습니다. 멧돼지들은 일단 숲으로 돌아갔습니다." },
      { label: "멧돼지를 관광 상품으로", effects: { economy: 4, approval: 2, security: -5 }, gdp: 0.2,
        followups: [{ after: 3, text: "'멧돼지 사파리'에서 관광객 한 명이 엉덩이를 들이받혔습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "'멧돼지 사파리'가 대박이 났습니다." }
    ]
  },
  {
    id: "da_env_013", category: "environment", speaker: "기상청장", icon: "🌡️",
    title: "폭염이 일상이 됐습니다",
    text: "{title}님, 올여름 40도를 넘은 날이 25일입니다. 야외 노동자들이 쓰러지고 전력 예비율은 바닥입니다.",
    minMonth: 90,
    choices: [
      { label: "폭염 때 야외 노동을 금지한다", effects: { approval: 6, economy: -5 }, gdp: -0.4,
        result: "한낮 공사장이 멈췄습니다. 건설 공기는 석 달씩 늘어났습니다." },
      { label: "도시 전체에 그늘숲을 만든다", effects: { environment: 7, economy: -4 }, gdp: -0.2, debt: 1.5,
        followups: [{ after: 24, text: "그늘숲이 자란 도심의 한낮 기온이 3도 내려갔습니다.", tone: "good", effects: { approval: 3 } }],
        result: "도로 위에 나무 터널을 만드는 공사가 시작됐습니다." },
      { label: "에어컨 전기료를 깎아준다", effects: { approval: 7, environment: -6, economy: -3 }, debt: 1,
        result: "집집마다 에어컨이 돌아갑니다. 실외기 열기로 골목은 더 뜨거워졌습니다." }
    ]
  },
  {
    id: "da_env_014", category: "environment", speaker: "소방청장", icon: "🔥",
    title: "대형 산불이 번집니다",
    text: "{title}님, 건조한 바람을 타고 산림에 대형 산불이 번지고 있습니다. 진화 헬기가 턱없이 모자랍니다.",
    choices: [
      { label: "군 헬기까지 총동원한다", effects: { environment: 6, security: -5 },
        result: "산불은 사흘 만에 잡혔습니다. 그사이 국경 경계가 느슨해졌다는 보고가 올라왔습니다." },
      { label: "외국 헬기를 빌린다", effects: { environment: 5, diplomacy: 3, economy: -3 },
        result: "{neighbor} 헬기가 날아왔습니다. 임대료 청구서도 함께 날아왔습니다." },
      { label: "마을 방어선만 지킨다", effects: { economy: 2, approval: 2, environment: -8 },
        followups: [{ after: 6, text: "산불이 휩쓴 산에서 여름 장마에 산사태가 났습니다.", tone: "bad", effects: { security: -2 } }],
        result: "마을은 모두 지켰습니다. 산 하나가 통째로 잿빛이 됐습니다." }
    ]
  },
  {
    id: "da_env_015", category: "environment", speaker: "산업부 차관", icon: "🔋",
    title: "폐배터리가 돈이 된다",
    text: "{title}님, 버려진 전기차 배터리에서 리튬을 뽑는 재활용 단지를 짓자는 제안입니다. 업계에선 '도시 광산'이라 부릅니다.",
    choices: [
      { label: "대규모 재활용 단지를 짓는다", effects: { economy: 6, environment: 3, approval: -4 }, gdp: 0.5,
        ongoing: { months: 24, growth: 0.2 },
        result: "폐배터리가 돈이 되기 시작했습니다. 단지 주변 주민들은 화재 위험에 불안해했습니다." },
      { label: "폐배터리를 해외에 판다", effects: { economy: 4, diplomacy: -4 }, gdp: 0.3,
        result: "수출 실적은 늘었습니다. '가난한 나라에 쓰레기를 떠넘긴다'는 비판 기사가 났습니다." },
      { label: "안전 기준부터 만든다", effects: { security: 3, economy: -2 },
        result: "배터리 보관·운송 안전 기준이 생겼습니다. 업계는 '일단 기다려 보겠다'고 했습니다." }
    ]
  },
  {
    id: "da_env_016", category: "environment", speaker: "주민센터 직원", icon: "🌃",
    title: "가로등 민원 대결",
    text: "{title}님, 같은 골목에서 '가로등이 침실을 비춰 잠을 못 잔다'는 민원과 '어두워서 무섭다'는 민원이 동시에 들어왔습니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "가로등을 더 밝게 한다", effects: { security: 3, environment: -3 },
        result: "골목이 대낮처럼 밝아졌습니다. 근처 나무의 매미가 밤새 울기 시작했습니다." },
      { label: "절전형 조명으로 바꾼다", effects: { environment: 3, economy: 2, security: -2 },
        result: "전기요금이 줄었습니다. 은은한 불빛 아래 골목이 조금 어둑해졌습니다." }
    ]
  },
  {
    id: "da_env_017", category: "environment", speaker: "국토부 장관", icon: "🌊",
    title: "바닷물이 밀려옵니다",
    text: "{title}님, 해안 도시 침수가 해마다 잦아집니다. 거대 방파제를 쌓을지, 해안 마을을 옮길지 정해야 합니다.",
    minMonth: 100, tags: ["sea_level", "island", "disaster"],
    choices: [
      { label: "거대 방파제를 쌓는다", effects: { security: 6, economy: 3, environment: -7 }, gdp: 0.3, debt: 4,
        result: "높이 12미터 방파제가 해안을 감쌌습니다. 바다가 보이던 횟집 거리에서는 이제 벽만 보입니다." },
      { label: "해안 마을을 내륙으로 옮긴다", effects: { environment: 5, security: 3, approval: -7 }, debt: 2,
        result: "300년 된 어촌이 짐을 쌌습니다. 노인들은 바다 쪽을 보며 눈물을 훔쳤습니다." },
      { label: "갯벌과 습지를 되살린다", effects: { environment: 7, economy: -4 },
        followups: [{ after: 36, text: "되살린 습지가 폭풍 해일을 막아 해안 마을이 무사했습니다.", tone: "good", effects: { security: 3 } }],
        result: "습지 복원 공사가 시작됐습니다. 효과가 나기까지 몇 년은 걸립니다." }
    ]
  },
  {
    id: "da_env_018", category: "environment", speaker: "자원부 장관", icon: "⛽",
    title: "땅속에서 가스가 나왔다",
    text: "{title}님, {city} 인근 지하에서 대형 천연가스층이 발견됐습니다. 수압 파쇄로 뽑으면 에너지 자립이 가능하지만, 지하수 오염 우려가 있습니다.",
    minMonth: 50,
    choices: [
      { label: "바로 채굴한다", effects: { economy: 9, security: 3, environment: -12 }, gdp: 1.2,
        ongoing: { months: 36, growth: 0.4 },
        followups: [{ after: 12, text: "가스전 인근 마을 수돗물에서 메탄이 검출됐습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "에너지 수입이 절반으로 줄었습니다. 시추탑이 들판 곳곳에 세워졌습니다." },
      { label: "엄격한 감시 속에 채굴한다", effects: { economy: 5, environment: -5 }, gdp: 0.6,
        ongoing: { months: 36, growth: 0.2 },
        result: "환경 감시관이 시추공마다 붙었습니다. 생산량은 절반이지만 수돗물은 멀쩡했습니다." },
      { label: "미래 세대에 남겨둔다", effects: { environment: 4, economy: -3 },
        result: "가스전은 봉인됐습니다. '보물을 두고 굶는다'는 비판이 나왔습니다." }
    ]
  },
  {
    id: "da_env_019", category: "environment", speaker: "외교부 장관", icon: "🌐",
    title: "기후 정상회의 의장국",
    text: "{title}님, {country:이} 세계 기후 정상회의 의장국으로 뽑혔습니다. 의장국답게 과감한 감축 목표를 내놓으라는 압박이 큽니다.",
    minMonth: 140, focus: ["environment", "diplomacy"],
    choices: [
      { label: "탄소중립을 10년 앞당긴다", effects: { environment: 9, diplomacy: 6, economy: -5, approval: -4 }, gdp: -0.5,
        ongoing: { months: 36, effects: { environment: 0.1 } },
        result: "각국 정상이 기립박수를 쳤습니다. 국내 제조업계는 '현실을 모른다'고 반발했습니다." },
      { label: "녹색 기술 박람회로 만든다", effects: { economy: 6, diplomacy: 3, environment: -3 }, gdp: 0.5,
        result: "녹색 기술 수출 계약이 쏟아졌습니다. 환경단체는 '기후 회의가 장터가 됐다'고 꼬집었습니다." },
      { label: "행사만 조용히 치른다", effects: { economy: 2, diplomacy: -4 },
        result: "회의는 무난하게 끝났습니다. 외신은 '역대 가장 존재감 없는 의장국'이라고 평했습니다." }
    ]
  },

  // ===================== 사회 (v1 a_soc_*) =====================
  {
    id: "da_soc_001", category: "economy", speaker: "노동부 장관", icon: "🧠",
    title: "AI가 일자리를 뺏어요",
    text: "{title}님, 콜센터·번역·회계 일자리가 AI로 빠르게 대체되고 있습니다. '사람 쓰는 회사에 혜택을 달라'는 서명이 50만 명입니다.",
    minMonth: 30, focus: ["tech"],
    choices: [
      { label: "AI 도입 속도를 법으로 늦춘다", effects: { approval: 6, economy: -4 }, gdp: -0.5,
        ongoing: { months: 12, growth: -0.2 },
        result: "AI 도입 전 '사람 영향 평가'가 의무화됐습니다. 스타트업들은 {neighbor:로} 떠나기 시작했습니다." },
      { label: "AI 강국으로 전력 질주한다", effects: { economy: 7, security: 3, approval: -8 }, gdp: 0.8,
        ongoing: { months: 24, growth: 0.4 },
        followups: [{ after: 12, text: "{country:이} AI 특허 순위 상위권에 올랐습니다.", tone: "good", effects: { diplomacy: 2 } }],
        result: "AI 투자 계획이 발표됐습니다. 실직자 상담 창구는 북새통이 됐습니다." },
      { label: "전 국민 AI 교육을 한다", effects: { approval: 4, economy: -3 }, debt: 1,
        ongoing: { months: 36, growth: 0.15 },
        result: "70대 할머니가 AI로 웹툰을 그려 화제가 됐습니다. 교육 예산은 빠듯해졌습니다." }
    ]
  },
  {
    id: "da_soc_002", category: "approval", speaker: "교육부 장관", icon: "📱",
    title: "교실 휴대폰 금지",
    text: "{title}님, 수업 중 휴대폰 때문에 교실이 무너졌다는 교사들의 호소가 쏟아집니다. 학생들은 '인권 침해'라며 등교 거부를 예고했습니다.",
    choices: [
      { label: "교실에 '폰 보관함'을 둔다", effects: { approval: 5, economy: -2 },
        followups: [{ after: 12, text: "휴대폰 보관함을 둔 학교의 학업 성취도가 올랐다는 조사가 나왔습니다.", tone: "good", effects: { approval: 2 } }],
        result: "자물쇠 달린 휴대폰 보관함이 전국 교실에 설치됐습니다. 학생들은 '탈옥' 영상을 찍어 올렸습니다." },
      { label: "학생 자율에 맡긴다", effects: { economy: 2, approval: -4 },
        result: "학생들은 환호했습니다. 교사 커뮤니티에는 사직서 인증 글이 올라왔습니다." }
    ]
  },
  {
    id: "da_soc_003", category: "politics", speaker: "정무수석", icon: "✍️",
    title: "퇴진 서명 100만 명",
    text: "{title}님, {title}님의 퇴진을 요구하는 서명이 100만 명을 넘었습니다. 지지율은 역대 최저이고, 측근들도 눈치를 봅니다.",
    when: { approval: "<25" }, weight: 2, gov: ["single", "limited", "parliament", "open"],
    choices: [
      { label: "내각을 전원 교체한다", effects: { approval: 9, security: -4, economy: -4 },
        result: "장관들이 한꺼번에 바뀌었습니다. 새 장관들은 업무 파악에 정신이 없었습니다." },
      { label: "인기 정책 3개를 즉시 발표한다", effects: { approval: 11, economy: -5 }, gdp: -0.4, debt: 4,
        result: "통신비 인하, 대중교통 무료, 공휴일 추가가 발표됐습니다. 재무부는 침묵했습니다." },
      { label: "언론 탓을 한다", effects: { security: 3, approval: -5, diplomacy: -4 },
        result: "기자회견은 10분 만에 끝났습니다. 해외 언론은 '언론 자유 후퇴'를 우려했습니다." }
    ]
  },
  {
    id: "da_soc_004", category: "approval", speaker: "동물복지 담당관", icon: "🐶",
    title: "반려동물 보유세",
    text: "{title}님, 유기동물이 매년 늘자 반려동물 보유세를 걷자는 안이 나왔습니다. 고양이 집사들의 반발이 특히 거셉니다.",
    choices: [
      { label: "보유세를 도입한다", effects: { economy: 4, approval: -7 }, debt: -0.5,
        result: "세금 고지서가 발송됐습니다. 고양이 사진 피켓이 {capital} 광장을 덮었습니다." },
      { label: "입양 장려금을 준다", effects: { approval: 6, economy: -4 },
        followups: [{ after: 6, text: "보호소 입양률이 두 배로 올랐습니다.", tone: "good", effects: { approval: 2 } }],
        result: "보호소의 개와 고양이가 새 가족을 찾아 떠났습니다. 보호소 직원들이 울었습니다." },
      { label: "반려동물부를 신설한다", effects: { approval: 7, economy: -4, diplomacy: -3 },
        result: "초대 장관이 임명됐습니다. 첫 업무는 장관실 고양이 이름 짓기였습니다. 외신이 크게 웃었습니다." }
    ]
  },
  {
    id: "da_soc_005", category: "politics", speaker: "균형발전위원장", icon: "🏛️",
    title: "행정수도를 옮기자",
    text: "{title}님, 인구의 절반이 {capital} 주변에 몰렸고 지방 소도시는 사라지고 있습니다. 행정수도를 {city:로} 옮기자는 안이 나왔습니다.",
    minMonth: 8, maxMonth: 80,
    choices: [
      { label: "수도 이전을 결단한다", effects: { approval: 6, economy: -4, environment: -4 }, gdp: -0.5, debt: 5,
        setFlags: ["da_capital_move"],
        ongoing: { months: 36, growth: 0.15 },
        followups: [{ after: 12, text: "{capital} 집값이 1년 새 크게 떨어졌습니다.", tone: "neutral", effects: { economy: -1 } }],
        result: "수도 이전이 발표됐습니다. 지방에서는 환호성이 터졌습니다." },
      { label: "공공기관만 지방으로 보낸다", effects: { approval: 3, economy: -3 }, debt: 1,
        result: "공기업 본사 20곳이 짐을 쌌습니다. 직원들은 주말부부가 됐습니다." },
      { label: "수도권을 더 키운다", effects: { economy: 6, approval: -6, environment: -3 }, gdp: 0.6,
        result: "수도권에 새 산업단지가 들어섰습니다. 지방 단체장들은 단체로 상경 시위에 나섰습니다." }
    ]
  },
  {
    id: "da_soc_006", category: "politics", speaker: "국토부 장관", icon: "🏗️",
    title: "새 행정수도 첫 삽",
    text: "{title}님, 새 행정수도 공사가 시작됐습니다. 그런데 공무원 70%가 '{capital}에서 출퇴근하겠다'며 이사를 거부하고 있습니다.",
    requires: ["da_capital_move"], minMonth: 36, weight: 2,
    choices: [
      { label: "이주 수당을 두둑이 준다", effects: { approval: 4, economy: -5 }, debt: 1.5,
        result: "이삿짐 트럭 행렬이 고속도로를 메웠습니다. 수당 액수를 본 민간인들은 배가 아팠습니다." },
      { label: "안 오면 승진을 막는다", effects: { economy: 4, approval: -5 },
        result: "공무원 노조가 반발했지만, 새 수도 아파트는 금세 다 찼습니다." },
      { label: "두 도시를 고속철로 잇는다", effects: { approval: 6, economy: -3, environment: -4 }, gdp: 0.4, debt: 3,
        followups: [{ after: 24, text: "두 수도를 잇는 고속철이 개통됐습니다. 이제 아무도 이사하지 않습니다.", tone: "neutral", effects: { approval: 1 } }],
        result: "고속철 공사가 시작됐습니다." }
    ]
  },
  {
    id: "da_soc_007", category: "approval", speaker: "국립천문대장", icon: "🛸",
    title: "수상한 우주 신호",
    text: "{title}님, 천문대가 17초마다 반복되는 수상한 신호를 포착했습니다. 다만... 연구실 전자레인지일 가능성이 80%입니다.",
    choices: [
      { label: "외계문명 대응위원회를 만든다", effects: { approval: 5, economy: -3, diplomacy: -3 },
        result: "신호는 전자레인지로 판명됐습니다. 위원회는 '전자레인지 안전위원회'로 이름을 바꿨습니다." },
      { label: "천문대 예산을 깎는다", effects: { economy: 3, approval: -3 },
        result: "신호가 멈췄습니다. 천문대 직원들의 점심이 차가워졌습니다." },
      { label: "세계에 공동 연구를 제안한다", effects: { diplomacy: 6, approval: -4 },
        result: "각국 학자들이 몰려와 다 같이 전자레인지를 확인했습니다. 국민들은 조금 창피해했습니다." }
    ]
  },
  {
    id: "da_soc_008", category: "approval", speaker: "가족부 장관", icon: "👪",
    title: "청소년 SNS 금지법",
    text: "{title}님, 16세 미만 SNS 사용을 금지하자는 법안이 올라왔습니다. 부모들은 환영하지만, 청소년들은 '우린 투표권도 없는데'라며 분노합니다.",
    choices: [
      { label: "16세 미만 SNS를 금지한다", effects: { approval: 5, economy: -3, diplomacy: -3 },
        result: "{power}의 거대 플랫폼들이 '과도한 규제'라며 반발했습니다. 놀이터에 아이들이 돌아왔습니다." },
      { label: "하루 2시간만 허용한다", effects: { approval: 3, economy: -2 },
        followups: [{ after: 6, text: "부모 계정으로 몰래 접속하는 꼼수가 청소년 사이에 유행했습니다.", tone: "bad", effects: { approval: -1 } }],
        result: "밤 10시면 청소년 계정이 잠기게 됐습니다." },
      { label: "표현의 자유를 지킨다", effects: { diplomacy: 3, approval: -5 },
        result: "국제 인권단체가 환영했습니다. 학부모 단체는 '아이들을 방치했다'고 비판했습니다." }
    ]
  },
  {
    id: "da_soc_009", category: "economy", speaker: "법무부 장관", icon: "🛂",
    title: "외국인 노동자를 대거 받을까요",
    text: "{title}님, 공장과 농촌에 일손이 모자랍니다. 외국인 노동자를 대규모로 받자는 안에 찬반이 크게 갈립니다.",
    choices: [
      { label: "대규모로 받는다", effects: { economy: 7, diplomacy: 4, approval: -8 }, gdp: 0.8,
        ongoing: { months: 24, growth: 0.3 },
        followups: [{ after: 6, text: "몇몇 동네에서 '우리 일자리를 뺏는다'는 집회가 열렸습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "{partner} 등지에서 온 노동자들이 공장 라인을 다시 돌리기 시작했습니다." },
      { label: "숙련 인력만 골라 받는다", effects: { economy: 4, approval: -2 }, gdp: 0.3,
        result: "엔지니어와 간호사 위주로 비자가 나갔습니다. 농촌 일손은 여전히 부족했습니다." },
      { label: "문을 닫고 자동화로 버틴다", effects: { approval: 4, economy: -5, diplomacy: -3 }, gdp: -0.4,
        result: "로봇 발주가 늘었지만 수확철 과일이 밭에서 썩어갔습니다." }
    ]
  },
  {
    id: "da_soc_010", category: "politics", speaker: "측근 의원", icon: "🗽",
    title: "동상을 세우자고요?",
    text: "{title}님, 지지율이 하늘을 찌르자 측근들이 {capital} 광장에 {title}님의 동상을 세우자는 건의를 올렸습니다. 높이는 30미터입니다.",
    when: { approval: ">75" }, weight: 2,
    choices: [
      { label: "동상을 세운다", effects: { approval: 4, diplomacy: -6, economy: -4 },
        result: "동상이 완성됐습니다. 외신은 '위험한 신호'라고 썼고, 비둘기들은 '최고의 휴식처'라고 여겼습니다." },
      { label: "사양하고 도서관을 짓는다", effects: { approval: 6, economy: -3 },
        followups: [{ after: 18, text: "새 도서관이 해마다 수십만 명이 찾는 명소가 됐습니다.", tone: "good", effects: { approval: 2 } }],
        result: "'겸손한 지도자'라는 평가가 이어졌습니다. 동상을 추진한 측근들은 머쓱해졌습니다." },
      { label: "국민 얼굴 모자이크로 바꾼다", effects: { approval: 7, economy: -4, environment: -2 },
        result: "국민 수십만 명의 셀카로 만든 벽화가 공개됐습니다. 자기 얼굴 찾기가 국민 놀이가 됐습니다." }
    ]
  },
  {
    id: "da_soc_011", category: "approval", speaker: "문화부 장관", icon: "🦝",
    title: "국가 마스코트 투표",
    text: "{title}님, 국가 마스코트 국민 투표 1위가 '배 나온 너구리'입니다. 아무래도 {title}님을 닮았다는 말이 돕니다.",
    choices: [
      { label: "결과를 쿨하게 받아들인다", effects: { approval: 7, diplomacy: -3 },
        followups: [{ after: 4, text: "너구리 마스코트 인형이 해외 관광객에게도 불티나게 팔렸습니다.", tone: "good", effects: { economy: 1 } }],
        result: "정상회담에서 상대 정상이 너구리 인형을 보고 웃음을 참지 못했습니다." },
      { label: "2위 '용맹한 호랑이'로 바꾼다", effects: { security: 3, approval: -6 },
        result: "'투표 조작'이라는 해시태그가 하루 종일 1위였습니다. 군 홍보물은 멋져졌습니다." }
    ]
  },
  {
    id: "da_soc_012", category: "approval", speaker: "민원 비서관", icon: "🔊",
    title: "층간소음 전쟁",
    text: "{title}님, 층간소음 민원이 하루 3천 건입니다. 어제는 우퍼 스피커로 윗집에 복수하려던 시민이 엉뚱하게 옆집을 공격해 일이 커졌습니다.",
    choices: [
      { label: "바닥 두께 기준을 강화한다", effects: { approval: 5, economy: -4 }, gdp: -0.2,
        result: "새 아파트 바닥이 두꺼워집니다. 분양가도 같이 두꺼워졌습니다." },
      { label: "층간소음 중재단을 만든다", effects: { approval: 3, security: 2, economy: -3 },
        result: "중재단이 출동해 윗집과 아랫집을 화해시켰습니다. 중재단 연락처가 부적처럼 팔렸습니다." },
      { label: "국민 슬리퍼를 배포한다", effects: { approval: 4, economy: -3, environment: -2 },
        result: "모든 가정에 '국민 슬리퍼'가 배달됐습니다. 너무 못생겨서 오히려 유행이 됐습니다." }
    ]
  },
  {
    id: "da_soc_013", category: "politics", speaker: "비서실장", icon: "📚",
    title: "무엇을 남기시겠습니까",
    text: "{title}님, 재임도 어느덧 10년이 훌쩍 넘었습니다. 참모진이 '{title} 기념관' 건립을 제안했습니다. 역사에 무엇을 남기시겠습니까?",
    minMonth: 150,
    choices: [
      { label: "기념관 대신 도서관 100곳", effects: { approval: 6, economy: -4 }, debt: 1.5,
        followups: [{ after: 12, text: "작은 마을 도서관마다 아이들 발길이 이어졌습니다.", tone: "good", effects: { approval: 2 } }],
        result: "작은 마을마다 도서관을 짓기로 했습니다. 기념관 설계도는 서랍 속으로 들어갔습니다." },
      { label: "인기 없는 개혁을 몰아 한다", effects: { economy: 5, diplomacy: 3, approval: -9 }, gdp: 0.5,
        ongoing: { months: 24, growth: 0.3 },
        result: "미뤄둔 개혁 법안 5개가 통과됐습니다. 후세는 고마워할 겁니다. 지금 국민은 아닙니다." },
      { label: "조용히 회고록을 쓴다", effects: { approval: 3, economy: -3 },
        result: "회고록 원고가 출판사 7곳에 팔렸습니다. 그사이 국정 회의 몇 개가 취소됐습니다." }
    ]
  },
  {
    id: "da_soc_014", category: "security", speaker: "경찰청장", icon: "🚓",
    title: "밤길이 무섭습니다",
    text: "{title}님, 묻지마 범죄가 잇따르면서 시민들이 밤길을 두려워합니다. 경찰 대폭 증원을 요청드립니다.",
    choices: [
      { label: "경찰을 크게 늘린다", effects: { security: 7, approval: 3, economy: -3 }, debt: 1.5,
        result: "골목마다 순찰차가 늘었습니다. 경찰 인건비가 해마다 불어나게 됐습니다." },
      { label: "CCTV와 AI 순찰을 깐다", effects: { security: 6, economy: 3, approval: -5 }, gdp: 0.2,
        followups: [{ after: 8, text: "AI 감시 카메라를 둘러싼 사생활 침해 소송이 줄을 이었습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "거리마다 눈이 생겼습니다." },
      { label: "정신건강 상담을 늘린다", effects: { approval: 5, security: -3 },
        followups: [{ after: 18, text: "정신건강 상담을 받은 고위험군의 범죄 재발률이 크게 줄었습니다.", tone: "good", effects: { security: 3 } }],
        result: "상담센터 예약이 꽉 찼습니다. 당장 순찰이 늘지 않아 불안하다는 목소리도 있었습니다." }
    ]
  },
  {
    id: "da_soc_015", category: "approval", speaker: "행정안전부 직원", icon: "📮",
    title: "동네 이름을 바꿔주세요",
    text: "{title}님, '똥골마을' 주민들이 동네 이름을 바꿔달라고 청원했습니다. 그런데 관광객들은 바로 그 이름 때문에 찾아온답니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "새 이름을 지어준다", effects: { approval: 3, economy: -2 },
        result: "'햇살마을'로 이름이 바뀌었습니다. 표지판 사진을 찍으러 오던 관광객이 끊겼습니다." },
      { label: "이름을 관광 브랜드로 키운다", effects: { economy: 4, approval: -3 }, gdp: 0.1,
        result: "'똥골 빵'이 불티나게 팔렸습니다. 주민들은 택배 주소를 쓸 때마다 한숨을 쉽니다." }
    ]
  },
  {
    id: "da_soc_016", category: "security", speaker: "경찰청 수사국장", icon: "☎️",
    title: "보이스피싱 조직 소탕",
    text: "{title}님, {neighbor}에 본거지를 둔 보이스피싱 조직이 날마다 거액을 털어갑니다. 피해자는 대부분 어르신입니다.",
    minMonth: 20,
    choices: [
      { label: "합동 소탕 작전을 편다", effects: { security: 7, diplomacy: 2, economy: -3 },
        result: "국경을 넘은 합동 작전으로 조직원 200명이 붙잡혔습니다. 작전 비용이 만만치 않았습니다." },
      { label: "범죄 계좌를 몰수한다", effects: { economy: 5, security: 3, diplomacy: -4 }, gdp: 0.1,
        result: "조직 계좌의 거액이 동결됐습니다. 계좌가 있던 나라 정부는 '주권 침해'라며 항의했습니다." },
      { label: "어르신 금융 교육을 한다", effects: { approval: 3, security: 2, economy: -2 },
        followups: [{ after: 9, text: "어르신 보이스피싱 피해가 1년 새 절반으로 줄었습니다.", tone: "good", effects: { approval: 2 } }],
        result: "'모르는 번호는 끊는다' 구호가 경로당마다 붙었습니다." }
    ]
  },
  {
    id: "da_soc_017", category: "economy", speaker: "문화부 장관", icon: "🎮",
    title: "e스포츠 세계 제패",
    text: "{title}님, {country} 대표팀이 세계 e스포츠 대회에서 우승했습니다. 이참에 게임 산업을 국가 전략 산업으로 키우자는 제안입니다.",
    minMonth: 90, focus: ["tech"],
    choices: [
      { label: "국가 전략 산업으로 지정한다", effects: { economy: 6, approval: -4 }, gdp: 0.5,
        ongoing: { months: 24, growth: 0.2 },
        result: "게임 회사에 투자가 몰렸습니다. 학부모 단체는 '공부는 언제 하냐'고 항의했습니다." },
      { label: "우승팀 카퍼레이드를 한다", effects: { approval: 5, economy: -2 },
        result: "도심 퍼레이드에 수십만 명이 몰렸습니다. 다음 날 출근길은 쓰레기 산이었습니다." },
      { label: "선수들을 사이버 요원으로", effects: { security: 5, approval: -4 },
        result: "프로게이머들이 사이버사령부에 특채됐습니다. 팬들은 '우리 선수를 돌려달라'고 외쳤습니다." }
    ]
  },
  {
    id: "da_soc_018", category: "politics", speaker: "연설비서관", icon: "🎤",
    title: "장기 재임 국정연설",
    text: "{title}님, 재임이 길어지면서 올해 국정연설의 무게도 커졌습니다. 무엇을 가장 강조하시겠습니까? 국민들이 TV 앞에 모일 겁니다.",
    minMonth: 160,
    choices: [
      { label: "경제 성과를 자랑한다", effects: { economy: 3, approval: -3 }, gdp: 0.2,
        result: "투자자들은 고개를 끄덕였고, 서민들은 '내 지갑은 아니다'라며 채널을 돌렸습니다." },
      { label: "재난 대비 10년 계획을 발표한다", effects: { security: 5, environment: 3, economy: -3 }, debt: 2,
        ongoing: { months: 36, effects: { security: 0.05 } },
        result: "제방·대피소·조기경보망을 담은 계획이 발표됐습니다." },
      { label: "국민에게 감사 인사만 한다", effects: { approval: 5, diplomacy: -3 },
        result: "짧고 진심 어린 연설에 시청자들이 울었습니다. 외교 성과를 기대한 외신은 실망했습니다." }
    ]
  },

  // ===================== 정치 체제별 (새 결정) =====================
  // ---- 단임·연임제 ----
  {
    id: "da_pol_001", category: "politics", speaker: "집권당 대표", icon: "📜",
    title: "임기 연장 개헌안",
    text: "{title}님, 집권당 안에서 연임 제한을 한 번 더 늘리는 개헌안을 내자는 목소리가 커지고 있습니다. '하던 일을 마무리해야 한다'는 쪽과 '헌정 질서를 흔든다'는 쪽이 팽팽합니다. 국민투표까지 밀어붙이면 국제사회의 시선도 차가워질 겁니다.",
    gov: ["single", "limited"], minMonth: 24, excludes: ["gov_amend"], weight: 1.5,
    choices: [
      { label: "개헌을 밀어붙인다", effects: { approval: -12, diplomacy: -10, security: 3 },
        setFlags: ["gov_amend"],
        followups: [
          { after: 3, text: "개헌에 반대하는 시민들이 {capital} 도심에서 촛불 집회를 이어 갔습니다.", tone: "bad", effects: { approval: -3 } },
          { after: 12, text: "국제 민주주의 평가 보고서가 {country}의 점수를 크게 낮췄습니다.", tone: "bad", effects: { diplomacy: -3 } }
        ],
        result: "개헌안이 국민투표를 아슬아슬하게 통과했습니다. 연임 제한이 한 번 늘었고, 야당은 '헌정 파괴'라며 장외 투쟁에 들어갔습니다." },
      { label: "임기는 두고 권력 구조만 손본다", effects: { approval: 4, diplomacy: 2, economy: -2 },
        result: "연임 조항은 그대로 두고 지방 분권 조항만 고치기로 했습니다. 정치권의 긴장이 한결 누그러졌습니다." },
      { label: "개헌 논의를 공개적으로 거부한다", effects: { approval: 6, diplomacy: 4, security: -3 },
        followups: [{ after: 6, text: "집권당 안에서 차기 후계 경쟁이 일찍부터 달아올랐습니다.", tone: "neutral", effects: { security: -1 } }],
        result: "'정해진 임기만 일하겠다'는 선언이 크게 보도됐습니다." }
    ]
  },
  {
    id: "da_pol_002", category: "politics", speaker: "정무수석", icon: "🧭",
    title: "개헌 반대 연대",
    text: "{title}님, 개헌 이후 야당과 시민단체, 일부 법조인이 '임기 연장 반대 연대'를 꾸렸습니다. 다음 선거에서 {title}님을 반드시 막겠다며 단일 후보를 내세우고 있습니다.",
    gov: ["single", "limited"], requires: ["gov_amend"], minMonth: 30, weight: 2,
    choices: [
      { label: "국민 통합 내각을 꾸린다", effects: { approval: 7, economy: -2, security: -2 },
        result: "야당 인사 셋이 장관으로 들어왔습니다. 연대의 기세가 조금 꺾였습니다." },
      { label: "연대 지도부를 수사한다", effects: { security: 4, approval: -8, diplomacy: -6 },
        followups: [{ after: 4, text: "수사 대상이 된 연대 인사들이 국제 인권단체에 도움을 요청했습니다.", tone: "bad", effects: { diplomacy: -2 } }],
        result: "연대 지도부 사무실에 압수수색이 들어갔습니다. 지지자들은 '정치 보복'이라고 외쳤습니다." },
      { label: "성과로 답하겠다며 대형 사업을 발표한다", effects: { economy: 4, approval: 4 }, gdp: 0.3, debt: 4,
        ongoing: { months: 12, growth: 0.3 },
        result: "전국 곳곳에 대형 공사 현수막이 걸렸습니다. 재정 당국은 한숨을 쉬었습니다." }
    ]
  },
  {
    id: "da_pol_003", category: "politics", speaker: "민정수석", icon: "🗂️",
    title: "측근 비리 의혹",
    text: "{title}님, 오랜 측근인 비서관이 건설사로부터 금품을 받았다는 의혹이 터졌습니다. 언론은 연일 1면에 다루고, 야당은 특별검사를 요구합니다.",
    gov: ["single", "limited"], minMonth: 12,
    choices: [
      { label: "즉시 경질하고 특검을 받는다", effects: { approval: 4, security: -3 },
        followups: [{ after: 8, text: "특별검사가 측근의 혐의 일부를 확인했다고 발표했습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "측근이 물러나고 특별검사가 임명됐습니다. 수사가 어디까지 번질지 관저 분위기가 무거웠습니다." },
      { label: "의혹을 부인하며 감싼다", effects: { security: 2, approval: -8 },
        followups: [{ after: 6, text: "측근을 감싼 데 실망한 여당 의원들이 공개적으로 쓴소리를 했습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "'근거 없는 정치 공세'라는 해명이 나왔습니다. 여론은 싸늘했습니다." },
      { label: "독립 반부패 기구를 새로 만든다", effects: { approval: 6, economy: -2 }, debt: 0.5,
        ongoing: { months: 24, effects: { approval: 0.05 } },
        result: "대통령 친인척과 측근까지 감시하는 독립 기구가 출범했습니다. 측근들은 몸을 사리기 시작했습니다." }
    ]
  },
  {
    id: "da_pol_004", category: "politics", speaker: "비서실장", icon: "🦆",
    title: "레임덕이 시작됐습니다",
    text: "{title}님, 임기 말이 다가오자 공무원들은 다음 정부 눈치를 보고, 여당 의원들도 차기 주자 쪽으로 몰려가고 있습니다. 남은 기간을 어떻게 쓰실지 정하셔야 합니다.",
    gov: ["single"], minMonth: 40,
    choices: [
      { label: "핵심 개혁안을 끝까지 밀어붙인다", effects: { economy: 4, approval: -5 }, gdp: 0.3,
        ongoing: { months: 18, growth: 0.2 },
        result: "개혁 법안 두 개가 가까스로 의회를 통과했습니다. 여당 안에서도 불만이 터져 나왔습니다." },
      { label: "차기 주자와 손잡는다", effects: { approval: 3, security: 2, economy: -3 },
        result: "차기 주자와 공동 정책 발표를 했습니다. 정국은 안정됐지만 {title}님의 존재감은 옅어졌습니다." },
      { label: "공직 기강을 다잡는다", effects: { security: 4, approval: -3 },
        result: "임기 말 공직 감찰이 시작됐습니다. 관가에는 '마지막까지 피곤하다'는 말이 돌았습니다." }
    ]
  },
  {
    id: "da_pol_005", category: "politics", speaker: "선거대책위원장", icon: "📣",
    title: "재선 출마 선언",
    text: "{title}님, 다음 선거까지 얼마 남지 않았습니다. 캠프는 지금 재선 출마를 선언하고 지지층 결집에 나서자고 합니다. 재무부는 선거용 선심 예산은 안 된다고 못 박았습니다.",
    gov: ["limited"], minMonth: 28, maxMonth: 46,
    choices: [
      { label: "감세와 지원금 공약을 내건다", effects: { approval: 8, economy: -2 }, debt: 4,
        followups: [{ after: 6, text: "선거 공약을 맞추느라 내년 예산안에 구멍이 났다는 지적이 나왔습니다.", tone: "bad", effects: { economy: -2 } }],
        result: "출마 선언장에 지지자 수만 명이 모였습니다. 경제학자들은 공약 계산서를 걱정했습니다." },
      { label: "성과만 차분히 알린다", effects: { approval: 3, economy: 2 },
        followups: [{ after: 3, text: "'선거 운동이 너무 밋밋하다'는 캠프 내부 불만이 언론에 흘러나왔습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "지난 임기의 성과를 담은 담담한 출마 연설이 나왔습니다." },
      { label: "출마 발표를 미루고 국정에 전념한다", effects: { economy: 4, approval: -3 },
        result: "'선거보다 국정'이라는 메시지가 나왔습니다. 지지층 일부는 불안해했습니다." }
    ]
  },

  // ---- 의원내각제 ----
  {
    id: "da_pol_006", category: "politics", speaker: "집권당 사무총장", icon: "🤝",
    title: "연정이 흔들립니다",
    text: "{title}님, 연립정부의 작은 파트너 정당이 자기 공약인 지역 지원 예산을 두 배로 늘려 주지 않으면 연정을 깨겠다고 합니다. 그들의 의석이 빠지면 과반이 무너집니다.",
    gov: ["parliament"], minMonth: 6,
    choices: [
      { label: "요구를 들어준다", effects: { approval: 3, economy: -3 }, debt: 2,
        followups: [{ after: 6, text: "연정 파트너 정당이 또 다른 예산을 요구하고 나섰습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "연정은 지켰습니다. '꼬리가 몸통을 흔든다'는 비판이 이어졌습니다." },
      { label: "중도 야당과 새 연정을 짠다", effects: { economy: 3, approval: -3 },
        result: "중도 야당과 손잡고 새 연정을 꾸렸습니다. 지지층 일부는 '배신'이라며 등을 돌렸습니다." },
      { label: "소수 정부로 버틴다", effects: { approval: 3, economy: -2 },
        ongoing: { months: 12, effects: { economy: -0.1 } },
        result: "원칙을 지켰다는 평가가 나왔습니다. 법안 하나 통과시킬 때마다 표를 구해야 하는 처지가 됐습니다." }
    ]
  },
  {
    id: "da_pol_007", category: "politics", speaker: "원내대표", icon: "🗳️",
    title: "불신임안이 올라옵니다",
    text: "{title}님, 지지율이 바닥을 기자 야당이 내각 불신임안을 냈습니다. 여당에서도 이탈표가 나올 거라는 소문입니다. 표결은 다음 주입니다.",
    gov: ["parliament"], when: { approval: "<35" }, weight: 3,
    choices: [
      { label: "개각으로 민심을 달랜다", effects: { approval: 6, economy: -2, security: -2 },
        result: "핵심 장관 다섯이 물러났습니다. 불신임안은 몇 표 차로 부결됐습니다." },
      { label: "이탈 의원들에게 지역 예산을 약속한다", effects: { approval: 3, economy: -2 }, debt: 3,
        followups: [{ after: 6, text: "불신임 표결 직전의 지역 예산 거래 의혹을 다룬 탐사 보도가 나왔습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "지역구 다리와 체육관 예산이 쏟아졌습니다. 불신임안은 부결됐습니다." },
      { label: "표결 전에 대국민 연설을 한다", effects: { approval: 5, economy: -2 },
        result: "{title}님이 실책을 인정하는 연설을 했습니다. 불신임안은 부결됐지만 정부의 개혁 동력은 눈에 띄게 약해졌습니다." }
    ]
  },
  {
    id: "da_pol_008", category: "politics", speaker: "선거 전략가", icon: "📊",
    title: "조기 총선 요구",
    text: "{title}님, 야당과 주요 언론이 '국민의 신임을 다시 물으라'며 조기 총선을 요구하고 있습니다. 당 안에서도 지금 선거를 치르면 불리하다는 걱정과, 정면 돌파하자는 목소리가 엇갈립니다.",
    gov: ["parliament"], when: { approval: "<45" }, minMonth: 18,
    choices: [
      { label: "정해진 일정을 지킨다", effects: { economy: 2, approval: -4 },
        result: "'선거는 정해진 때에 치른다'고 못 박았습니다. 야당은 '국민이 두렵냐'고 맞받았습니다." },
      { label: "예산안 처리 뒤 신임을 묻겠다고 약속한다", effects: { approval: 4, economy: -2 },
        followups: [{ after: 6, text: "선거를 의식한 선심성 법안이 의회에 잇따라 올라왔습니다.", tone: "bad", effects: { economy: -2 } }],
        result: "의회가 예산안을 서둘러 처리했습니다. 정치권은 벌써 선거 준비에 들어갔습니다." },
      { label: "야당과 정책 협약을 맺는다", effects: { economy: 3, approval: 2 },
        followups: [{ after: 4, text: "정책 협약 조건으로 핵심 공약 두 개를 접었다는 사실이 알려졌습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "여야가 연금과 주거 정책에 함께 서명했습니다. 조기 총선 요구는 잦아들었습니다." }
    ]
  },
  {
    id: "da_pol_009", category: "politics", speaker: "당 원내총무", icon: "🗡️",
    title: "당권 도전",
    text: "{title}님, 여당 안에서 젊은 실세 장관이 당 대표 경선에 도전하겠다고 나섰습니다. 그가 이기면 총리직도 내줘야 할지 모릅니다.",
    gov: ["parliament"], minMonth: 30,
    choices: [
      { label: "그를 해임한다", effects: { security: 2, approval: -5 },
        followups: [{ after: 6, text: "경질된 장관이 신당 창당을 저울질한다는 보도가 나왔습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "실세 장관이 경질됐습니다. 당 안의 그의 지지자들은 부글부글 끓었습니다." },
      { label: "부총리로 끌어안는다", effects: { approval: 3, security: -2 },
        result: "도전자를 부총리로 앉혔습니다. 다음 총선 공천권을 두고 벌써 신경전이 시작됐습니다." },
      { label: "당원 투표로 정면 승부한다", effects: { approval: 6, economy: -3 },
        result: "당원 투표에서 {title}님이 넉넉히 이겼습니다. 한 달간 국정이 사실상 멈췄습니다." }
    ]
  },

  // ---- 일당 체제 ----
  {
    id: "da_pol_010", category: "politics", speaker: "당 원로", icon: "👴",
    title: "정치국의 두 파벌",
    text: "{title}님, 정치국 안에서 개혁파와 보수파가 정면으로 부딪치고 있습니다. 개혁파는 시장 개방을, 보수파는 당의 통제 강화를 요구합니다. 어느 쪽 손을 들어 주느냐에 따라 다음 당 대회의 판도가 갈립니다.",
    gov: ["party"], minMonth: 6,
    choices: [
      { label: "개혁파의 손을 든다", effects: { economy: 5, diplomacy: 3, security: -5 }, gdp: 0.3,
        ongoing: { months: 24, growth: 0.3 },
        followups: [{ after: 8, text: "보수파 원로들이 당 기관지에 개혁 노선을 비판하는 글을 실었습니다.", tone: "bad", effects: { security: -2 } }],
        result: "시장 개방 조치가 발표됐습니다. 보수파는 회의장을 박차고 나갔습니다." },
      { label: "보수파의 손을 든다", effects: { security: 6, economy: -4, diplomacy: -3 },
        result: "당의 지도가 모든 기업에 다시 미치게 됐습니다. 외국 투자자들은 관망세로 돌아섰습니다." },
      { label: "두 파벌 수장을 함께 승진시킨다", effects: { approval: 2, security: 2, economy: -3 },
        ongoing: { months: 12, effects: { economy: -0.1 } },
        result: "두 사람 모두 요직을 맡았습니다. 결정이 늦어진다는 불만이 관료들 사이에 돌았습니다." }
    ]
  },
  {
    id: "da_pol_011", category: "politics", speaker: "당 기율검사위원장", icon: "🔍",
    title: "반부패 대숙청",
    text: "{title}님, 지방 당 간부들의 부패가 도를 넘었습니다. 기율검사위원회는 고위 간부 수십 명을 한꺼번에 조사하겠다고 보고합니다. 그중에는 {title}님을 도운 인사들도 있습니다.",
    gov: ["party"], minMonth: 12,
    choices: [
      { label: "성역 없이 모두 조사한다", effects: { approval: 8, security: -3, economy: -2 },
        setFlags: ["da_purge"],
        followups: [{ after: 6, text: "부패 간부들에게서 압수한 호화 재산 목록이 공개됐습니다.", tone: "good", effects: { approval: 2 } }],
        result: "측근 둘도 조사를 받게 됐습니다. 당 안에 긴장감이 감돌았습니다." },
      { label: "정적들만 골라 조사한다", effects: { security: 6, approval: 2, diplomacy: -4 },
        setFlags: ["da_purge"],
        followups: [{ after: 12, text: "숙청 대상이 된 파벌이 은밀히 세력을 모으고 있다는 보고가 올라왔습니다.", tone: "bad", effects: { security: -3 } }],
        result: "반대파 간부들이 줄줄이 낙마했습니다. 외신은 '권력 다지기'라고 분석했습니다." },
      { label: "내부 경고로 덮는다", effects: { security: 3, approval: -6 },
        result: "조사는 조용히 끝났습니다. 거리에서는 '위만 썩었다'는 말이 돌았습니다." }
    ]
  },
  {
    id: "da_pol_012", category: "politics", speaker: "국가안전부장", icon: "🕵️",
    title: "숙청의 그늘",
    text: "{title}님, 반부패 조사 이후 관료들이 몸을 사리며 아무 결정도 내리지 않고 있습니다. 승인 하나에 몇 달씩 걸리자 지방 경제가 멈춰 섰습니다.",
    gov: ["party"], requires: ["da_purge"], minMonth: 20, weight: 2,
    choices: [
      { label: "적극 행정 면책 규정을 만든다", effects: { economy: 5, approval: 2, security: -3 },
        clearFlags: ["da_purge"],
        ongoing: { months: 12, growth: 0.3 },
        result: "'일하다 생긴 실수는 묻지 않는다'는 규정이 내려갔습니다. 멈췄던 사업 승인이 다시 돌기 시작했습니다." },
      { label: "조사를 더 밀어붙인다", effects: { security: 4, approval: 3, economy: -5 }, gdp: -0.3,
        result: "2차 조사 명단이 발표됐습니다. 관가는 얼어붙었습니다." },
      { label: "성과 평가로 관료를 압박한다", effects: { economy: 3, approval: -3 },
        clearFlags: ["da_purge"],
        result: "지방 간부들에게 성장 목표치가 내려갔습니다. 숫자 맞추기식 행정이 다시 시작됐습니다." }
    ]
  },
  {
    id: "da_pol_013", category: "politics", speaker: "당 선전부장", icon: "📕",
    title: "사상 학습 운동",
    text: "{title}님, 선전부가 전 국민 사상 학습 운동을 제안합니다. 직장마다 매주 학습 모임을 열고, 젊은이들의 해외 문화 소비를 줄이자는 내용입니다.",
    gov: ["party"],
    choices: [
      { label: "전국적으로 펼친다", effects: { security: 6, approval: -5, economy: -3 },
        ongoing: { months: 12, effects: { security: 0.1 } },
        followups: [{ after: 6, text: "학습 모임 출석 앱을 우회하는 방법이 젊은이들 사이에 퍼졌습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "전국 직장에 학습 모임이 꾸려졌습니다. 해외 드라마 사이트 접속이 막혔습니다." },
      { label: "당원에게만 적용한다", effects: { security: 3, approval: -1 },
        result: "당원들의 주말 학습이 의무가 됐습니다. 일반 국민의 생활은 그대로였습니다." },
      { label: "실용 노선 교육으로 바꾼다", effects: { economy: 4, approval: 3, security: -4 },
        result: "학습 교재가 '경제 살리기 실천 사례집'으로 바뀌었습니다. 원로들은 '당의 뿌리를 잊었다'고 불평했습니다." }
    ]
  },

  // ---- 종신·세습 ----
  {
    id: "da_pol_014", category: "politics", speaker: "비서실장", icon: "👑",
    title: "후계자를 정할 때입니다",
    text: "{title}님, 측근들 사이에서 후계 문제가 공공연히 거론되고 있습니다. 경험 많은 형제를 미는 원로들과, 젊은 자녀를 미는 소장파가 갈렸습니다. 정하지 않으면 권력의 빈틈을 노리는 자들이 생깁니다.",
    gov: ["life"], minMonth: 24,
    choices: [
      { label: "젊은 자녀를 후계자로 세운다", effects: { approval: 4, security: -4, diplomacy: 2 },
        followups: [{ after: 12, text: "젊은 후계자가 해외 순방에서 좋은 평가를 받았습니다.", tone: "good", effects: { diplomacy: 2 } }],
        result: "젊은 후계자가 공식 행사에 모습을 드러냈습니다. 원로들은 불편한 기색을 감추지 않았습니다." },
      { label: "원로들이 미는 형제를 세운다", effects: { security: 5, approval: -3 },
        result: "경험 많은 후계자가 군과 원로들의 지지를 얻었습니다. 젊은 층은 '바뀌는 게 없다'며 실망했습니다." },
      { label: "아직 정하지 않는다", effects: { approval: 3, security: -4 },
        followups: [{ after: 9, text: "후계를 둘러싼 파벌들의 물밑 줄 서기가 심해졌다는 보고가 올라왔습니다.", tone: "bad", effects: { security: -2 } }],
        result: "후계 논의를 금지했습니다. 파벌들은 저마다 {title}님께 충성을 다퉜습니다." }
    ]
  },
  {
    id: "da_pol_015", category: "politics", speaker: "경호실장", icon: "🗡️",
    title: "궁정의 음모",
    text: "{title}님, 측근 중 한 사람이 군 지휘관들과 은밀히 만나고 있다는 첩보입니다. 증거는 아직 확실하지 않습니다.",
    gov: ["life"], minMonth: 12,
    choices: [
      { label: "당장 체포한다", effects: { security: 7, approval: -3, diplomacy: -4 },
        result: "측근과 지휘관 셋이 연행됐습니다. 해외 인권단체가 재판 공개를 요구했습니다." },
      { label: "감시만 붙여 둔다", effects: { security: 2, economy: -2 },
        followups: [{ after: 6, text: "감시 끝에 음모의 전모가 드러나 관련자들이 조용히 물러났습니다.", tone: "good", effects: { security: 3 } }],
        result: "정보기관이 측근의 모든 동선을 지켜보기 시작했습니다." },
      { label: "측근을 먼 나라 대사로 보낸다", effects: { security: 4, diplomacy: -2 },
        result: "측근은 {partner} 주재 대사로 떠났습니다. 군 지휘관들도 차례로 지방으로 전출됐습니다." }
    ]
  },
  {
    id: "da_pol_016", category: "politics", speaker: "선전 담당 비서", icon: "🖼️",
    title: "초상화를 더 걸자고요",
    text: "{title}님, 측근들이 관공서와 학교, 시장마다 {title}님의 초상화를 걸고, 생일을 국경일로 정하자고 건의했습니다. 충성심은 높아지겠지만 외국 언론은 비웃을 겁니다.",
    gov: ["life", "party"],
    choices: [
      { label: "전국에 건다", effects: { security: 6, approval: -2, diplomacy: -6 },
        ongoing: { months: 24, effects: { security: 0.1 } },
        result: "모든 관공서와 교실에 같은 초상화가 걸렸습니다. 외신은 이를 사진 기사로 다뤘습니다." },
      { label: "생일 국경일만 정한다", effects: { approval: 3, economy: -3 },
        result: "하루 쉬는 날이 생겼다며 국민들이 반겼습니다. 생산 일수가 하루 줄었습니다." },
      { label: "검소한 지도자 이미지를 택한다", effects: { approval: 5, diplomacy: 3, security: -4 },
        result: "초상화 대신 {title}님이 시장에서 장을 보는 사진이 퍼졌습니다. 일부 원로들은 '권위가 떨어진다'며 못마땅해했습니다." }
    ]
  },

  // ---- 연임 제한 없는 선거제(권위주의 성향) ----
  {
    id: "da_pol_017", category: "politics", speaker: "법무장관", icon: "⚖️",
    title: "야당 대표를 체포할까요",
    text: "{title}님, 지지율이 가장 높은 야당 대표에게 오래된 횡령 혐의가 있다는 수사 보고가 올라왔습니다. 체포하면 경쟁자는 사라지지만, 정치 탄압이라는 비난을 피하기 어렵습니다.",
    gov: ["open"], minMonth: 12,
    choices: [
      { label: "체포 영장을 집행한다", effects: { security: 5, approval: -6, diplomacy: -10 },
        setFlags: ["da_opp_jailed"],
        followups: [{ after: 2, text: "{power} 정부가 야당 대표의 석방을 요구하는 성명을 냈습니다.", tone: "bad", effects: { diplomacy: -3 } }],
        result: "야당 대표가 새벽에 자택에서 연행됐습니다. 지지자 수천 명이 경찰서를 에워쌌습니다." },
      { label: "법원 판단에 맡긴다", effects: { diplomacy: 4, approval: 2, security: -3 },
        result: "재판은 선거 뒤로 미뤄졌습니다. 야당 대표는 법정 앞에서 유세를 이어 갔습니다." },
      { label: "출국 금지만 건다", effects: { security: 3, diplomacy: -3 },
        result: "야당 대표의 해외 일정이 모두 취소됐습니다. 그는 '국내에서 싸우겠다'고 말했습니다." }
    ]
  },
  {
    id: "da_pol_018", category: "politics", speaker: "교정본부장", icon: "🍞",
    title: "수감된 야당 대표의 단식",
    text: "{title}님, 수감된 야당 대표가 단식 20일째입니다. 건강이 위독하다는 소식에 지지자들이 매일 밤 교도소 앞에 모입니다.",
    gov: ["open"], requires: ["da_opp_jailed"], minMonth: 16, weight: 2,
    choices: [
      { label: "석방하고 가택연금으로 바꾼다", effects: { approval: 4, diplomacy: 5, security: -4 },
        clearFlags: ["da_opp_jailed"],
        result: "야당 대표가 구급차에 실려 자택으로 옮겨졌습니다. 지지자들은 승리를 외쳤습니다." },
      { label: "강제 급식을 지시한다", effects: { security: 4, approval: -7, diplomacy: -6 },
        followups: [{ after: 3, text: "단식 사태를 다룬 다큐멘터리가 해외에서 화제가 됐습니다.", tone: "bad", effects: { diplomacy: -2 } }],
        result: "단식은 강제로 중단됐습니다. 교도소 앞 촛불은 더 늘었습니다." },
      { label: "해외 망명을 조건으로 풀어 준다", effects: { diplomacy: 3, security: 3, approval: -3 },
        clearFlags: ["da_opp_jailed"],
        result: "야당 대표가 {partner:로} 떠났습니다. 그는 공항에서 '반드시 돌아온다'고 말했습니다." }
    ]
  },
  {
    id: "da_pol_019", category: "politics", speaker: "내무장관", icon: "🚨",
    title: "광장의 천막",
    text: "{title}님, 선거 부정 의혹을 제기한 시민들이 {capital} 중앙 광장에 천막을 치고 2주째 농성 중입니다. 경찰은 해산 명령만 내려 주면 하루 안에 정리하겠다고 합니다.",
    gov: ["open"], minMonth: 6,
    choices: [
      { label: "강제 해산한다", effects: { security: 6, approval: -8, diplomacy: -7 },
        followups: [{ after: 4, text: "해산 과정에서 다친 시민들의 사진이 인터넷에 계속 퍼졌습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "새벽에 경찰이 투입돼 천막이 철거됐습니다." },
      { label: "대표단과 협상한다", effects: { approval: 5, security: -4 },
        result: "선거관리위원 일부를 교체하기로 합의했습니다. 천막이 하나둘 걷혔습니다." },
      { label: "광장을 봉쇄하고 지치기를 기다린다", effects: { security: 3, economy: -2, approval: -2 },
        result: "광장 주변 상점들이 한 달째 문을 닫았습니다. 농성장은 점점 작아졌습니다." }
    ]
  },
  {
    id: "da_pol_020", category: "politics", speaker: "공보장관", icon: "📰",
    title: "언론을 길들일까요",
    text: "{title}님, 정부를 비판하는 독립 방송사가 시청률 1위에 올랐습니다. {power} 쪽 자금을 받았다는 의혹을 들어 방송 허가를 재심사하자는 건의가 올라왔습니다.",
    gov: ["open"],
    choices: [
      { label: "방송 허가를 취소한다", effects: { security: 5, approval: -5, diplomacy: -7 },
        ongoing: { months: 24, effects: { approval: 0.1 } },
        followups: [{ after: 12, text: "국제 언론 자유 지수에서 {country}의 순위가 크게 떨어졌습니다.", tone: "bad", effects: { diplomacy: -3 } }],
        result: "방송사 송출이 끊겼습니다. 기자들은 인터넷 방송으로 자리를 옮겼습니다." },
      { label: "국영 방송에 예산을 쏟는다", effects: { approval: 3, economy: -3 }, debt: 1,
        result: "국영 방송에 화려한 새 예능과 뉴스 프로그램이 생겼습니다. 시청률은 아직 2위였습니다." },
      { label: "비판 보도를 그냥 둔다", effects: { diplomacy: 4, approval: -3 },
        result: "'권력은 비판을 견뎌야 한다'는 발언이 해외 언론에 소개됐습니다. 측근들은 불안해했습니다." }
    ]
  },

  // ---- 자치령 ----
  {
    id: "da_pol_021", category: "politics", speaker: "자치정부 법무국장", icon: "🏛️",
    title: "자치권을 지킬까요",
    text: "{title}님, {partner} 중앙정부가 우리 자치정부의 예산과 법률에 더 깊이 관여하겠다는 개정안을 내놓았습니다. 받아들이면 보조금은 늘지만, 스스로 정할 수 있는 일은 줄어듭니다.",
    tags: ["territory"],
    choices: [
      { label: "자치권 수호를 선언한다", effects: { approval: 7, diplomacy: -6, economy: -2 },
        setFlags: ["da_autonomy_push"],
        followups: [{ after: 6, text: "자치권 수호 집회에 주민 수만 명이 모였습니다.", tone: "good", effects: { approval: 2 } }],
        result: "자치의회가 개정안 반대 결의를 채택했습니다. 중앙정부와의 관계가 냉랭해졌습니다." },
      { label: "보조금 증액을 조건으로 받아들인다", effects: { economy: 5, approval: -6 }, gdp: 0.3,
        ongoing: { months: 24, growth: 0.2 },
        result: "중앙정부 보조금이 크게 늘었습니다. 주민들은 '돈에 자치를 팔았다'고 비판했습니다." },
      { label: "주민 공청회부터 연다", effects: { approval: 2, economy: -2 },
        result: "공청회가 석 달간 이어졌습니다. 결정이 늦어지는 사이 투자 몇 건이 보류됐습니다." }
    ]
  },
  {
    id: "da_pol_022", category: "politics", speaker: "자치의회 의장", icon: "🗳️",
    title: "독립 주민투표 요구",
    text: "{title}님, 자치의회 안에서 완전 독립을 묻는 주민투표를 하자는 결의안이 올라왔습니다. 경제는 {partner} 시장과 보조금에 크게 기대고 있어 재계는 걱정이 큽니다.",
    tags: ["territory"], minMonth: 36, weight: 1.5,
    choices: [
      { label: "주민투표를 추진한다", effects: { approval: 6, diplomacy: -10, economy: -4 }, gdp: -0.4,
        followups: [{ after: 9, text: "독립 논란 속에 일부 기업이 본사를 옮겼습니다.", tone: "bad", effects: { economy: -3 } }],
        result: "주민투표 일정이 발표됐습니다. 중앙정부는 '법적 효력이 없다'고 못 박았습니다." },
      { label: "자치권 확대 협상으로 돌린다", effects: { diplomacy: 3, economy: 2, approval: -4 },
        result: "독립 대신 자치권 확대를 협상하기로 했습니다. 독립파는 '배신'이라며 반발했습니다." },
      { label: "현 지위를 지키자고 설득한다", effects: { economy: 3, diplomacy: 4, approval: -7 },
        clearFlags: ["da_autonomy_push"],
        result: "'지금의 번영을 지키자'는 연설이 나왔습니다. 젊은 층의 반발이 거셌습니다." }
    ]
  },

  // ===================== 국정 과제 연동 (새 결정) =====================
  // ---- 성장 ----
  {
    id: "da_gro_001", category: "economy", speaker: "투자청장", icon: "🏗️",
    title: "경제특구를 만들까요",
    text: "{title}님, {city} 인근에 세금과 규제를 대폭 낮춘 경제특구를 만들자는 안입니다. {partner} 기업들이 이미 입주 의향서를 보내왔습니다.",
    focus: ["growth"], minMonth: 6,
    choices: [
      { label: "파격적인 특구를 만든다", effects: { economy: 5, environment: -4, approval: -2 }, gdp: 0.4, debt: 2,
        ongoing: { months: 36, growth: 0.5 },
        followups: [
          { after: 12, text: "경제특구에서 첫 외국 공장들이 가동을 시작했습니다.", tone: "good", effects: { economy: 2 } },
          { after: 24, text: "경제특구 노동자들의 저임금 문제가 국제 노동단체 보고서에 실렸습니다.", tone: "bad", effects: { diplomacy: -2 } }
        ],
        result: "경제특구 지정 고시가 났습니다. 땅값이 하룻밤에 두 배가 됐습니다." },
      { label: "작은 시범 특구로 시작한다", effects: { economy: 2, environment: -1 }, debt: 1,
        ongoing: { months: 24, growth: 0.2 },
        result: "공단 한 곳을 시범 특구로 지정했습니다. 기업들은 '간만 본다'고 아쉬워했습니다." },
      { label: "특혜 시비를 피해 접는다", effects: { approval: 3, economy: -3 },
        result: "'대기업 특혜'라는 비판은 피했습니다. 의향서를 낸 기업들은 다른 나라를 알아보기 시작했습니다." }
    ]
  },
  {
    id: "da_gro_002", category: "economy", speaker: "건설교통부 장관", icon: "🛣️",
    title: "국토를 다시 잇는 계획",
    text: "{title}님, 낡은 도로와 철도, 전력망을 한꺼번에 새로 깔자는 10년 계획이 올라왔습니다. 경기를 살리겠지만, 나랏빚이 크게 늘어납니다.",
    focus: ["growth"], minMonth: 6,
    choices: [
      { label: "국채를 찍어 전부 추진한다", effects: { economy: 6, approval: 3, environment: -4 }, gdp: 0.6, debt: 8,
        ongoing: { months: 36, growth: 0.6 },
        followups: [
          { after: 18, text: "새 도로 첫 구간이 개통돼 물류 시간이 크게 줄었습니다.", tone: "good", effects: { economy: 2 } },
          { after: 30, text: "공사비가 예산보다 크게 불어났다는 감사 결과가 나왔습니다.", tone: "bad", effects: { approval: -3 } }
        ],
        result: "전국 동시 착공식이 열렸습니다. 건설 경기가 달아올랐습니다." },
      { label: "민간 자본과 나눠 짓는다", effects: { economy: 3, approval: -3 }, gdp: 0.3, debt: 3,
        ongoing: { months: 24, growth: 0.3 },
        result: "통행료가 붙은 민자 도로가 계획에 들어갔습니다. '길도 돈 내고 다니냐'는 불만이 나왔습니다." },
      { label: "급한 보수 공사만 한다", effects: { security: 2, economy: -2 }, debt: 1,
        result: "무너질 듯한 다리 몇 곳만 손봤습니다. 재정 당국은 안도했습니다." }
    ]
  },
  {
    id: "da_gro_003", category: "economy", speaker: "재무장관", icon: "🧾",
    title: "법인세를 낮출까요",
    text: "{title}님, {neighbor:이} 법인세를 크게 내리자 우리 기업 몇 곳이 본사 이전을 검토하고 있습니다. 우리도 맞불을 놓을지 정해야 합니다.",
    focus: ["growth"],
    choices: [
      { label: "법인세를 과감히 내린다", effects: { economy: 5, approval: -4 }, gdp: 0.3, debt: 3,
        ongoing: { months: 24, growth: 0.4 },
        followups: [{ after: 12, text: "법인세 인하 뒤 해외 기업 지역 본부가 잇따라 들어왔습니다.", tone: "good", effects: { economy: 2 } }],
        result: "법인세율이 주변국 최저 수준이 됐습니다. '부자 감세'라는 비판이 쏟아졌습니다." },
      { label: "투자한 만큼만 깎아 준다", effects: { economy: 3, approval: -1 }, debt: 1,
        ongoing: { months: 24, growth: 0.2 },
        result: "설비 투자 세액공제가 늘었습니다. 기업들은 '나쁘지 않다'는 반응이었습니다." },
      { label: "세금 대신 인재와 기반으로 경쟁한다", effects: { approval: 3, economy: -3 }, debt: 1,
        followups: [{ after: 18, text: "기업 만족도 조사에서 {country:이} 인력과 기반시설 항목 상위권에 올랐습니다.", tone: "good", effects: { economy: 2 } }],
        result: "세율은 그대로 두고 직업 교육과 물류 투자를 늘리기로 했습니다. 기업 두 곳은 결국 떠났습니다." }
    ]
  },

  // ---- 복지 ----
  {
    id: "da_wel_019", category: "approval", speaker: "보건부 장관", icon: "🏥",
    title: "모두를 위한 건강보험",
    text: "{title}님, 아직 국민 상당수가 병원비 걱정에 아파도 병원에 가지 못합니다. 모든 국민을 하나의 건강보험으로 묶자는 개혁안이 올라왔습니다.",
    focus: ["welfare"], minMonth: 6,
    choices: [
      { label: "전 국민 건강보험을 도입한다", effects: { approval: 9, economy: -4 }, debt: 5,
        ongoing: { months: 36, effects: { approval: 0.1 } },
        followups: [
          { after: 12, text: "건강보험 도입 1년, 처음 병원을 찾은 사람이 크게 늘었습니다.", tone: "good", effects: { approval: 2 } },
          { after: 24, text: "건강보험 재정 적자가 예상보다 빨리 불어났습니다.", tone: "bad", effects: { economy: -2 } }
        ],
        result: "전 국민 건강보험법이 통과됐습니다. 병원 대기실이 붐비기 시작했습니다." },
      { label: "저소득층부터 넓혀 간다", effects: { approval: 4, economy: -2 }, debt: 2,
        ongoing: { months: 24, effects: { approval: 0.05 } },
        result: "저소득층 의료비 지원이 먼저 시작됐습니다. 중산층은 '우리는 언제냐'고 물었습니다." },
      { label: "민간 보험 가입을 장려한다", effects: { economy: 3, approval: -5 }, gdp: 0.2,
        result: "민간 보험 세제 혜택이 늘었습니다. 보험료를 낼 수 없는 사람들은 그대로 남았습니다." }
    ]
  },
  {
    id: "da_wel_020", category: "approval", speaker: "노동부 장관", icon: "💵",
    title: "최저임금 대폭 인상",
    text: "{title}님, 노동계가 최저임금을 한 번에 20% 올리자고 요구합니다. 자영업자들은 '가게 문을 닫으라는 말'이라며 반발합니다.",
    focus: ["welfare"],
    choices: [
      { label: "20% 올린다", effects: { approval: 7, economy: -5 }, gdp: -0.3,
        ongoing: { months: 12, growth: -0.3 },
        followups: [{ after: 6, text: "작은 가게들이 직원 대신 무인 주문기를 들였다는 보도가 이어졌습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "최저임금이 크게 올랐습니다. 저임금 노동자들은 환호했고 자영업자들은 한숨을 쉬었습니다." },
      { label: "물가만큼만 올린다", effects: { economy: 2, approval: -3 },
        result: "최저임금이 물가 상승률만큼 올랐습니다. 노동계는 '사실상 동결'이라고 비판했습니다." },
      { label: "올리고 자영업자 지원금도 준다", effects: { approval: 6, economy: -2 }, debt: 3,
        result: "인상과 함께 소상공인 지원금이 발표됐습니다. 재정 당국은 계산기를 다시 두드렸습니다." }
    ]
  },
  {
    id: "da_wel_021", category: "approval", speaker: "가족부 장관", icon: "🧸",
    title: "어린이집을 무료로",
    text: "{title}님, 맞벌이 부부들이 어린이집 비용 때문에 한 사람이 일을 그만두고 있습니다. 만 5세까지 무상 보육을 하자는 안입니다.",
    focus: ["welfare"],
    choices: [
      { label: "전면 무상 보육을 한다", effects: { approval: 8, economy: -2 }, debt: 4,
        ongoing: { months: 36, growth: 0.15 },
        followups: [{ after: 12, text: "어린 자녀를 둔 부모들의 취업률이 눈에 띄게 올랐습니다.", tone: "good", effects: { economy: 2 } }],
        result: "모든 아이의 보육료를 나라가 내게 됐습니다. 어린이집 입소 대기가 길어졌습니다." },
      { label: "국공립 어린이집을 늘린다", effects: { approval: 4, economy: -3 }, debt: 2,
        followups: [{ after: 24, text: "새 국공립 어린이집 수백 곳이 문을 열었습니다.", tone: "good", effects: { approval: 2 } }],
        result: "국공립 어린이집 확충 계획이 나왔습니다. 당장 혜택은 크지 않았습니다." },
      { label: "직장 어린이집을 의무화한다", effects: { approval: 4, economy: -4 },
        result: "일정 규모 이상 회사에 직장 어린이집이 의무가 됐습니다. 경영계는 부담을 호소했습니다." }
    ]
  },

  // ---- 환경 ----
  {
    id: "da_env_020", category: "environment", speaker: "에너지부 장관", icon: "🏭",
    title: "석탄 발전소를 닫을까요",
    text: "{title}님, 낡은 석탄 발전소들이 나라 전기의 상당 부분을 대지만 공기를 가장 많이 더럽힙니다. 발전소 마을 주민들은 일자리를 잃을까 걱정합니다.",
    focus: ["environment"], minMonth: 6,
    choices: [
      { label: "10년 안에 모두 닫는다", effects: { environment: 8, economy: -4, approval: -3 }, gdp: -0.3,
        ongoing: { months: 36, effects: { environment: 0.15 } },
        followups: [{ after: 18, text: "석탄 발전소가 멈춘 도시에 맑은 날이 크게 늘었습니다.", tone: "good", effects: { approval: 2 } }],
        result: "석탄 발전 퇴출 일정표가 발표됐습니다. 발전소 노조가 거리로 나왔습니다." },
      { label: "닫는 만큼 지역 일자리를 만든다", effects: { environment: 5, approval: 2, economy: -3 }, debt: 3,
        ongoing: { months: 24, effects: { environment: 0.1 } },
        result: "발전소 노동자들을 재생에너지 설비 일자리로 옮기는 계획이 함께 나왔습니다." },
      { label: "아직은 석탄이 필요하다", effects: { economy: 4, environment: -6, diplomacy: -3 },
        result: "석탄 발전소 수명이 연장됐습니다. 국제 기후 단체가 {country:을} '기후 악당'으로 꼽았습니다." }
    ]
  },
  {
    id: "da_env_021", category: "environment", speaker: "환경부 장관", icon: "🦜",
    title: "국토의 30%를 보호구역으로",
    text: "{title}님, 국제 생물다양성 목표에 맞춰 국토의 30%를 보호구역으로 묶자는 안입니다. 개발업자와 일부 농어민은 생계를 걱정합니다.",
    note: "2022년 유엔 생물다양성 회의에서 2030년까지 육지와 바다의 30%를 보호하자는 목표가 채택됐습니다.",
    focus: ["environment"],
    choices: [
      { label: "30%를 지정한다", effects: { environment: 9, diplomacy: 4, economy: -5 },
        ongoing: { months: 36, effects: { environment: 0.1 } },
        followups: [
          { after: 6, text: "보호구역 지정에 반발한 주민들이 군청 앞에서 시위를 벌였습니다.", tone: "bad", effects: { approval: -2 } },
          { after: 24, text: "보호구역에서 사라졌던 희귀 동물이 다시 발견됐습니다.", tone: "good", effects: { environment: 3 } }
        ],
        result: "보호구역 지도가 새로 그려졌습니다. 개발 계획 수십 건이 멈췄습니다." },
      { label: "생태관광과 묶어 지정한다", effects: { environment: 5, economy: 2, approval: -2 },
        ongoing: { months: 24, growth: 0.1 },
        result: "보호구역마다 탐방로와 생태 숙소가 함께 계획됐습니다. 환경단체는 '반쪽 보호'라고 했습니다." },
      { label: "개발 여지를 남겨 둔다", effects: { economy: 4, environment: -3, diplomacy: -3 },
        result: "보호구역 목표가 15%로 낮춰졌습니다. 국제회의에서 {country:은} 따가운 눈총을 받았습니다." }
    ]
  },
  {
    id: "da_env_022", category: "environment", speaker: "환경부 차관", icon: "♻️",
    title: "쓰레기를 받아 달랍니다",
    text: "{title}님, {power}의 재활용 업체들이 처리비를 두둑이 줄 테니 자기 나라 플라스틱 쓰레기를 받아 달라고 합니다. 일자리는 생기지만, 처리 과정에서 강과 땅이 오염될 수 있습니다.",
    focus: ["environment"],
    choices: [
      { label: "받아들인다", effects: { economy: 5, environment: -8, approval: -2 }, gdp: 0.3,
        followups: [{ after: 10, text: "쓰레기 처리장 인근 강에서 미세플라스틱이 대량 검출됐습니다.", tone: "bad", effects: { environment: -3 } }],
        result: "쓰레기를 실은 컨테이너가 들어오기 시작했습니다. 처리장 주변에 매캐한 냄새가 퍼졌습니다." },
      { label: "엄격한 기준으로 일부만 받는다", effects: { economy: 2, diplomacy: 2, environment: -2 },
        result: "깨끗하게 분리된 재활용품만 받기로 했습니다. 업체들은 물량을 크게 줄였습니다." },
      { label: "쓰레기 수입을 전면 금지한다", effects: { environment: 5, diplomacy: -3, economy: -1 },
        result: "{country:은} 남의 쓰레기를 받지 않는다는 원칙이 법이 됐습니다." }
    ]
  },

  // ---- 기술·교육 ----
  {
    id: "da_tec_001", category: "economy", speaker: "과학기술부 장관", icon: "🖥️",
    title: "국가 AI 연산센터",
    text: "{title}님, 우리 연구자와 기업들이 AI 연산 자원을 전부 외국 클라우드에 기대고 있습니다. 국가 AI 연산센터를 짓자는 안인데, 막대한 전기와 예산이 듭니다. {partner} 정부는 공동 건설을 제안해 왔습니다.",
    focus: ["tech"], minMonth: 12,
    choices: [
      { label: "대형 연산센터를 짓는다", effects: { economy: 4, security: 3, environment: -4 }, debt: 4,
        ongoing: { months: 36, growth: 0.3 },
        followups: [{ after: 18, text: "국가 AI 연산센터에서 만든 공공 AI 서비스가 문을 열었습니다.", tone: "good", effects: { approval: 2 } }],
        result: "연산센터 부지가 정해졌습니다. 전력 당국은 송전선 증설을 서둘렀습니다." },
      { label: "우방국과 공동으로 짓는다", effects: { economy: 2, diplomacy: 3, security: -2 }, debt: 2,
        ongoing: { months: 24, growth: 0.15 },
        result: "공동 연산센터 협정에 서명했습니다. 데이터 주권을 걱정하는 목소리도 나왔습니다." },
      { label: "외국 클라우드를 계속 쓴다", effects: { economy: 2, security: -3 },
        result: "예산은 아꼈습니다. 보안 당국은 '핵심 데이터가 밖에 있다'고 경고했습니다." }
    ]
  },
  {
    id: "da_tec_002", category: "approval", speaker: "교육부 장관", icon: "💻",
    title: "모든 학교에 코딩 수업을",
    text: "{title}님, 초등학교부터 코딩과 AI 수업을 의무로 하자는 안입니다. 교사가 모자라고, 학부모들은 사교육비가 또 늘까 걱정합니다.",
    focus: ["tech"],
    choices: [
      { label: "전면 의무화한다", effects: { approval: -2, economy: -2 }, debt: 2,
        ongoing: { months: 36, growth: 0.3 },
        followups: [{ after: 30, text: "국제 학력평가에서 {country} 학생들의 디지털 역량 점수가 크게 올랐습니다.", tone: "good", effects: { economy: 3 } }],
        result: "새 학기부터 모든 학교에 코딩 수업이 생겼습니다. 코딩 학원 간판이 늘었습니다." },
      { label: "교사 양성부터 한다", effects: { approval: 2, economy: -1 }, debt: 1,
        ongoing: { months: 36, growth: 0.15 },
        result: "정보 교사 양성 과정이 대학마다 생겼습니다. 본격 수업은 몇 년 뒤입니다." },
      { label: "방과 후 선택 과목으로 둔다", effects: { approval: 3, economy: -1 },
        result: "학부모 부담은 줄었지만, 도시와 시골 아이들의 격차가 벌어졌다는 지적이 나왔습니다." }
    ]
  },
  {
    id: "da_tec_003", category: "economy", speaker: "행정안전부 장관", icon: "🪪",
    title: "모든 행정을 스마트폰으로",
    text: "{title}님, 전자 신분증 하나로 세금, 각종 증명서, 복지 신청을 스마트폰에서 처리하는 디지털 정부를 만들자는 계획입니다. 편리하지만 해킹과 개인정보 유출이 걱정입니다.",
    focus: ["tech"],
    choices: [
      { label: "한 번에 전환한다", effects: { economy: 4, approval: 3, security: -5 }, debt: 1,
        ongoing: { months: 24, growth: 0.2 },
        followups: [{ after: 10, text: "전자 신분증 시스템이 몇 시간 동안 멈춰 민원이 쏟아졌습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "관공서 창구 줄이 눈에 띄게 줄었습니다. 보안 전문가들은 우려를 거두지 않았습니다." },
      { label: "보안 검증을 거쳐 천천히 간다", effects: { security: 3, economy: 1 }, debt: 2,
        result: "단계별 전환 계획이 나왔습니다. '느려도 안전하게'라는 평가였습니다." },
      { label: "종이 행정을 지킨다", effects: { security: 2, economy: -3 },
        result: "도장과 서류철이 계속 일합니다. 젊은 층은 '아직도 줄 서야 하냐'고 불평했습니다." }
    ]
  },
  {
    id: "da_tec_004", category: "economy", speaker: "과학기술부 차관", icon: "✈️",
    title: "인재가 떠납니다",
    text: "{title}님, 올해 이공계 박사의 절반이 {power} 기업과 대학으로 떠났습니다. 연봉이 세 배라고 합니다.",
    focus: ["tech"],
    choices: [
      { label: "연구자 연봉을 크게 올린다", effects: { economy: 2, approval: -2 }, debt: 3,
        ongoing: { months: 24, growth: 0.2 },
        followups: [{ after: 12, text: "해외로 떠났던 연구자 수십 명이 돌아왔습니다.", tone: "good", effects: { economy: 2 } }],
        result: "국가 연구소 연봉이 크게 올랐습니다. 다른 공무원들은 형평성을 따졌습니다." },
      { label: "해외 인재와 연결망을 만든다", effects: { diplomacy: 4, economy: -2 },
        result: "해외에 나간 연구자들과 공동 연구를 잇는 연결망이 생겼습니다." },
      { label: "의무 복무 기간을 둔다", effects: { economy: 2, approval: -5 },
        followups: [{ after: 12, text: "의무 복무를 피하려 아예 처음부터 유학을 떠나는 학생이 늘었습니다.", tone: "bad", effects: { economy: -2 } }],
        result: "국비 장학생은 국내에서 몇 년 일해야 하게 됐습니다." }
    ]
  },

  // ===================== 지표 위기 (priority) =====================
  {
    id: "da_cri_001", category: "crisis", speaker: "재무장관", icon: "📉",
    title: "나랏빚이 한계에 이르렀습니다",
    text: "{title}님, 정부 부채가 GDP의 120%를 넘자 국채 금리가 치솟고 있습니다. 국제통화기금(IMF)이 구제금융 협상을 제안했지만, 연금 삭감과 공공부문 감축이 조건입니다.",
    when: { debt: ">120" }, priority: true,
    choices: [
      { label: "IMF 조건을 받아들인다", effects: { economy: 6, approval: -10, diplomacy: 4 }, gdp: -0.6, debt: -8,
        ongoing: { months: 24, effects: { approval: -0.1 }, growth: -0.3 },
        followups: [
          { after: 6, text: "공무원 노조가 긴축에 반대하는 총파업을 벌였습니다.", tone: "bad", effects: { approval: -3 } },
          { after: 12, text: "긴축 1년, 국채 금리가 처음으로 안정세를 보였습니다.", tone: "good", effects: { economy: 3 } }
        ],
        result: "구제금융 협약에 서명했습니다. 연금과 공공 일자리가 줄어든다는 소식에 거리가 술렁였습니다." },
      { label: "채권단에 채무 조정을 요구한다", effects: { economy: -5, diplomacy: -8, approval: 3 }, gdp: -1.0, debt: -10,
        followups: [{ after: 6, text: "국제 신용평가사가 {country}의 신용등급을 크게 낮췄습니다.", tone: "bad", effects: { economy: -3 } }],
        result: "'빚을 다 갚을 수는 없다'는 선언이 나왔습니다. 국민들은 자존심을 지켰다며 박수를 쳤습니다." },
      { label: "중앙은행에 국채를 사게 한다", effects: { approval: 2, economy: -5 }, debt: -4,
        ongoing: { months: 12, growth: -0.4 },
        followups: [{ after: 6, text: "돈을 찍어 빚을 메우자 물가가 가파르게 올랐습니다.", tone: "bad", effects: { approval: -4 } }],
        result: "중앙은행이 국채를 대거 사들였습니다. 당장 금리는 내려갔지만 화폐 가치가 흔들렸습니다." }
    ]
  },
  {
    id: "da_cri_002", category: "crisis", speaker: "중앙은행 총재", icon: "🔥",
    title: "물가가 손쓸 수 없이 뜁니다",
    text: "{title}님, 물가상승률이 8%를 넘었습니다. 월급이 물가를 못 따라가 서민들의 살림이 무너지고, 사재기 조짐까지 보입니다.",
    when: { inflation: ">8" }, priority: true,
    choices: [
      { label: "금리를 큰 폭으로 올린다", effects: { economy: -6, approval: 3 }, gdp: -0.8,
        ongoing: { months: 12, growth: -0.5 },
        followups: [{ after: 9, text: "고금리 속에 물가 상승세가 눈에 띄게 꺾였습니다.", tone: "good", effects: { approval: 3 } }],
        result: "기준금리가 한 번에 크게 올랐습니다. 대출이 있는 가계와 기업은 비명을 질렀습니다." },
      { label: "정부 지출을 대폭 줄인다", effects: { economy: -3, approval: -6 }, debt: -4,
        followups: [{ after: 12, text: "긴축 재정 1년, 물가가 안정을 되찾기 시작했습니다.", tone: "good", effects: { economy: 2 } }],
        result: "내년 예산이 크게 깎였습니다. 공공사업 현장 곳곳이 멈췄습니다." },
      { label: "가격 통제와 보조금으로 버틴다", effects: { approval: 6, economy: -5 }, debt: 3,
        followups: [{ after: 6, text: "가격 통제 품목을 중심으로 암시장이 생겨났습니다.", tone: "bad", effects: { economy: -3 } }],
        result: "빵과 연료 값이 묶였습니다. 당장 장바구니는 가벼워졌습니다." }
    ]
  },
  {
    id: "da_cri_003", category: "crisis", speaker: "고용노동부 장관", icon: "🏚️",
    title: "실업자가 넘쳐납니다",
    text: "{title}님, 실업률이 10%를 넘었습니다. 고용센터 앞 줄이 길어지고, 일자리를 잃은 가장들의 사연이 연일 보도됩니다.",
    when: { unemployment: ">10" }, priority: true,
    choices: [
      { label: "대규모 공공근로를 편다", effects: { approval: 7, economy: -2 }, debt: 5,
        ongoing: { months: 12, growth: 0.3 },
        result: "도로 정비와 숲 가꾸기 일자리 수십만 개가 생겼습니다. 재정 당국은 고개를 저었습니다." },
      { label: "고용하는 기업에 세금을 깎아 준다", effects: { economy: 4, approval: -2 }, debt: 3,
        ongoing: { months: 18, growth: 0.3 },
        followups: [{ after: 9, text: "고용 세액공제를 받은 기업들의 채용이 늘기 시작했습니다.", tone: "good", effects: { approval: 2 } }],
        result: "신규 채용 기업에 세금 혜택이 생겼습니다. 효과가 나기까지 시간이 걸린다는 평가였습니다." },
      { label: "노동시장 규제를 푼다", effects: { economy: 6, approval: -7 }, gdp: 0.3,
        ongoing: { months: 24, growth: 0.4 },
        followups: [{ after: 6, text: "해고가 쉬워졌다는 불안에 노동계가 총파업을 벌였습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "채용과 해고가 모두 쉬워졌습니다. 기업들은 환영했습니다." }
    ]
  },

  // ===================== 나라 특성별 (새 결정) =====================
  // ---- 고령화 ----
  {
    id: "da_agi_001", category: "approval", speaker: "지방자치부 장관", icon: "🏚️",
    title: "사라지는 마을",
    text: "{title}님, 지방 마을 열 곳 중 세 곳은 주민 대부분이 70대 이상입니다. 학교가 문을 닫고 버스 노선이 끊기며 마을이 하나둘 비어 갑니다.",
    tags: ["aging"],
    choices: [
      { label: "청년 귀촌에 집과 일자리를 준다", effects: { approval: 4, economy: -3 }, debt: 2,
        followups: [{ after: 18, text: "귀촌 청년들이 문을 연 시골 카페와 공방이 입소문을 탔습니다.", tone: "good", effects: { approval: 2 } }],
        result: "빈집 수리비와 정착금 지원이 시작됐습니다. 첫해 신청자는 기대보다 적었습니다." },
      { label: "마을을 거점 도시로 모은다", effects: { economy: 3, approval: -5 },
        result: "흩어진 마을 주민들을 {city} 인근 거점 마을로 옮기기로 했습니다. 고향을 떠나는 어르신들의 반대가 컸습니다." },
      { label: "외국인 가족의 정착을 받는다", effects: { economy: 4, diplomacy: 2, approval: -4 },
        ongoing: { months: 24, growth: 0.1 },
        result: "빈집에 외국인 가족들이 들어왔습니다. 문 닫았던 마을 학교가 다시 열렸습니다." }
    ]
  },
  {
    id: "da_agi_002", category: "approval", speaker: "복지부 차관", icon: "🧑‍⚕️",
    title: "요양보호사가 모자랍니다",
    text: "{title}님, 요양원마다 일손이 모자라 한 사람이 어르신 열 명을 돌보고 있습니다. {partner} 정부가 자국 요양 인력을 대거 보내 주겠다고 제안했습니다.",
    tags: ["aging"], focus: ["welfare"],
    choices: [
      { label: "외국 요양 인력을 받는다", effects: { diplomacy: 4, approval: 3, economy: -2 },
        followups: [{ after: 12, text: "외국인 요양보호사와 어르신들의 우정이 다큐멘터리로 소개됐습니다.", tone: "good", effects: { approval: 2 } }],
        result: "첫 외국인 요양보호사들이 공항에 도착했습니다. 언어 교육이 급히 마련됐습니다." },
      { label: "요양보호사 임금을 크게 올린다", effects: { approval: 5, economy: -3 }, debt: 3,
        result: "요양보호사 임금이 크게 올랐습니다. 지원자가 늘었지만 요양원 비용도 올랐습니다." },
      { label: "가족 돌봄 휴직을 늘린다", effects: { approval: 3, economy: -4 },
        result: "부모를 돌보는 직장인의 휴직이 쉬워졌습니다. 회사들은 대체 인력 구하기에 애를 먹었습니다." }
    ]
  },

  // ---- 젊은 인구 ----
  {
    id: "da_yng_001", category: "economy", speaker: "청년부 장관", icon: "🧑‍🎓",
    title: "해마다 쏟아지는 청년 구직자",
    text: "{title}님, 해마다 학교를 마친 청년들이 노동시장에 쏟아지지만 일자리는 턱없이 모자랍니다. {partner} 정부가 우리 청년을 노동자로 받아 주겠다는 협정을 제안했습니다.",
    tags: ["young"],
    choices: [
      { label: "해외 취업 협정을 맺는다", effects: { economy: 3, diplomacy: 3, approval: -2 },
        ongoing: { months: 24, effects: { economy: 0.05 } },
        followups: [{ after: 12, text: "해외에서 일하는 청년들이 보내온 송금이 크게 늘었습니다.", tone: "good", effects: { economy: 2 } }],
        result: "첫 청년 노동자들이 출국했습니다. '인재를 수출한다'는 비판도 나왔습니다." },
      { label: "청년 창업 기금을 만든다", effects: { approval: 4, economy: 2 }, debt: 3,
        followups: [{ after: 18, text: "청년 창업 기금으로 세운 회사 몇 곳이 크게 성공했습니다.", tone: "good", effects: { economy: 2 } }],
        result: "창업 기금 공모에 수만 명이 몰렸습니다. 부실 심사 우려도 나왔습니다." },
      { label: "공공부문 채용을 늘린다", effects: { approval: 6, economy: -3 }, debt: 3,
        result: "공무원 채용 인원이 두 배가 됐습니다. 시험 준비 학원가가 북적였습니다." }
    ]
  },
  {
    id: "da_yng_002", category: "approval", speaker: "치안 담당 장관", icon: "📱",
    title: "청년들이 거리로 나왔습니다",
    text: "{title}님, SNS에서 시작된 청년 시위가 전국 도시로 번졌습니다. 일자리와 부패 척결을 요구하는 이들의 평균 나이는 스물셋입니다.",
    tags: ["young"], minMonth: 12,
    choices: [
      { label: "청년 대표들을 직접 만난다", effects: { approval: 6, security: -3 },
        followups: [{ after: 6, text: "약속한 청년 대책이 더디다는 비판이 다시 나왔습니다.", tone: "bad", effects: { approval: -2 } }],
        result: "생중계된 대화에서 {title}님이 청년 고용 대책을 약속했습니다." },
      { label: "SNS 접속을 차단한다", effects: { security: 5, approval: -8, economy: -3 },
        followups: [{ after: 2, text: "우회 접속 프로그램 내려받기가 하루 만에 수십만 건을 넘었습니다.", tone: "bad", effects: { security: -2 } }],
        result: "주요 SNS가 막혔습니다. 온라인 상점과 배달업도 함께 멈췄습니다." },
      { label: "청년 부패 감시단을 만든다", effects: { approval: 4, economy: -2 }, debt: 0.5,
        result: "청년들이 공공 예산 집행을 직접 들여다보는 감시단이 출범했습니다." }
    ]
  },

  // ---- 농업 ----
  {
    id: "da_agr_001", category: "economy", speaker: "농업부 장관", icon: "🌽",
    title: "풍년인데 농민이 웁니다",
    text: "{title}님, 올해 대풍작으로 주요 작물 값이 반토막 났습니다. 밭을 갈아엎는 농민들의 영상이 퍼지고 있습니다.",
    tags: ["agriculture"],
    choices: [
      { label: "정부가 사들여 비축한다", effects: { approval: 6, economy: -3 }, debt: 2,
        followups: [{ after: 12, text: "비축 창고에 쌓인 곡물 관리비가 문제로 떠올랐습니다.", tone: "bad", effects: { economy: -1 } }],
        result: "정부 수매가 시작됐습니다. 농민들의 트랙터가 집으로 돌아갔습니다." },
      { label: "수출 시장을 새로 뚫는다", effects: { economy: 4, diplomacy: 2, approval: -2 },
        ongoing: { months: 12, growth: 0.1 },
        result: "{partner} 등과 긴급 수출 계약을 맺었습니다. 값은 헐값이었습니다." },
      { label: "시장에 맡긴다", effects: { economy: 2, approval: -6 },
        result: "작물 값은 바닥에서 머물렀습니다. 빚을 진 농가 몇 곳이 땅을 내놓았습니다." }
    ]
  },
  {
    id: "da_agr_002", category: "economy", speaker: "농민단체 대표", icon: "🧑‍🌾",
    title: "비료값이 세 배가 됐습니다",
    text: "{title}님, 수입 비료값이 1년 새 세 배가 됐습니다. 이대로면 내년 농사를 포기하는 농가가 속출할 겁니다. {power}의 비료 회사가 장기 계약을 제안했지만 조건이 까다롭습니다.",
    tags: ["agriculture"],
    choices: [
      { label: "비료 보조금을 준다", effects: { approval: 6, economy: -2 }, debt: 3,
        result: "비료값의 절반을 나라가 대기로 했습니다. 올해 농사는 이어졌습니다." },
      { label: "장기 계약을 맺는다", effects: { economy: 3, security: -3 },
        result: "10년짜리 비료 공급 계약에 서명했습니다. 한 나라에 대한 의존이 커졌다는 지적이 나왔습니다." },
      { label: "유기농·자급 비료로 전환한다", effects: { environment: 6, economy: -4, approval: -2 },
        ongoing: { months: 24, effects: { environment: 0.1 } },
        followups: [{ after: 18, text: "유기농 인증 농산물이 해외에서 비싼 값에 팔리기 시작했습니다.", tone: "good", effects: { economy: 2 } }],
        result: "퇴비 공장과 유기농 교육이 시작됐습니다. 첫해 수확량은 줄었습니다." }
    ]
  },

  // ---- 자연재해 ----
  {
    id: "da_dis_001", category: "crisis", speaker: "재난안전본부장", icon: "🏚️",
    title: "큰 지진 뒤의 재건",
    text: "{title}님, {city} 인근에서 강한 지진이 일어나 건물 수백 채가 무너졌습니다. 구조는 마무리 단계지만 수만 명이 집을 잃었습니다. 재건 방식을 정하셔야 합니다.",
    tags: ["disaster"],
    choices: [
      { label: "내진 기준을 높여 다시 짓는다", effects: { approval: 4, economy: -4, security: 3 }, debt: 4,
        ongoing: { months: 24, growth: 0.2 },
        followups: [{ after: 18, text: "새 기준으로 지은 집들이 큰 여진을 무사히 견뎠습니다.", tone: "good", effects: { approval: 2 } }],
        result: "튼튼한 재건 계획이 발표됐습니다. 이재민들은 몇 년을 기다려야 합니다." },
      { label: "임시 주택부터 빨리 짓는다", effects: { approval: 6, economy: -2 }, debt: 2,
        followups: [{ after: 12, text: "임시 주택 생활이 길어지자 이재민들의 불만이 커졌습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "한 달 만에 조립식 임시 주택 마을이 세워졌습니다." },
      { label: "국제 원조를 요청한다", effects: { diplomacy: 4, economy: 3, approval: -3 },
        result: "{partner:을} 비롯한 여러 나라에서 구조대와 성금이 도착했습니다. '스스로 못 하냐'는 자존심 섞인 비판도 나왔습니다." }
    ]
  },
  {
    id: "da_dis_002", category: "security", speaker: "기상청장", icon: "📡",
    title: "재난 조기경보망",
    text: "{title}님, 해마다 태풍과 홍수, 지진이 반복되는데 경보는 늘 늦습니다. 전국에 조기경보망과 대피소를 갖추자는 계획이 올라왔습니다.",
    tags: ["disaster"],
    choices: [
      { label: "전국 조기경보망을 갖춘다", effects: { security: 4, approval: 2, economy: -3 }, debt: 3,
        followups: [{ after: 24, text: "조기경보 덕에 큰 태풍에도 인명 피해가 거의 없었습니다.", tone: "good", effects: { approval: 4 } }],
        result: "경보 기지국과 대피소 공사가 시작됐습니다." },
      { label: "재난 보험 기금을 만든다", effects: { economy: 3, approval: -2 },
        followups: [{ after: 24, text: "재난 보험 기금이 피해 복구비를 신속히 지급했습니다.", tone: "good", effects: { approval: 2 } }],
        result: "모든 가구가 조금씩 내는 재난 보험 기금이 생겼습니다. 고지서를 받은 국민들은 투덜댔습니다." },
      { label: "지금 장비로 버틴다", effects: { economy: 2, security: -3 },
        followups: [{ after: 10, text: "늦은 홍수 경보로 강변 마을 주민들이 고립됐습니다.", tone: "bad", effects: { approval: -3 } }],
        result: "예산은 다른 곳에 쓰기로 했습니다." }
    ]
  },

  // ---- 관광 ----
  {
    id: "da_tou_001", category: "economy", speaker: "관광부 장관", icon: "🏨",
    title: "대형 리조트 단지 개발",
    text: "{title}님, {power}의 대형 리조트 기업이 {city} 인근에 호텔과 카지노, 골프장이 딸린 리조트 단지를 짓겠다고 합니다. 일자리는 크게 늘지만 원래 있던 마을과 숲 일부가 사라집니다.",
    tags: ["tourism"],
    choices: [
      { label: "허가한다", effects: { economy: 6, environment: -6, approval: -2 }, gdp: 0.4,
        ongoing: { months: 24, growth: 0.3 },
        followups: [
          { after: 18, text: "대형 리조트 단지가 문을 열고 관광객이 몰렸습니다.", tone: "good", effects: { economy: 2 } },
          { after: 30, text: "리조트 카지노 주변에서 범죄가 늘었다는 보고가 올라왔습니다.", tone: "bad", effects: { security: -2 } }
        ],
        result: "리조트 착공식이 열렸습니다. 옮겨 가야 하는 마을 주민들은 보상금 협상에 들어갔습니다." },
      { label: "카지노는 빼고 허가한다", effects: { economy: 3, environment: -3, approval: 2 },
        result: "호텔과 골프장만 짓기로 했습니다. 상대 기업은 규모를 줄였습니다." },
      { label: "생태관광으로 방향을 튼다", effects: { environment: 4, economy: -2 },
        followups: [{ after: 24, text: "{country}의 생태관광 프로그램이 국제 여행 잡지에 소개됐습니다.", tone: "good", effects: { economy: 2 } }],
        result: "리조트 대신 숲길과 마을 민박을 키우기로 했습니다." }
    ]
  },
  {
    id: "da_tou_002", category: "economy", speaker: "관광공사 사장", icon: "🧳",
    title: "한 나라 관광객에 기대는 위험",
    text: "{title}님, 지난해 관광객의 절반이 {partner}에서 왔습니다. 그런데 그쪽 정부가 우리 정책에 불만을 품고 단체관광을 끊을 수 있다는 소문이 돕니다.",
    tags: ["tourism"],
    choices: [
      { label: "관광 시장을 다변화한다", effects: { economy: -2, diplomacy: 3 }, debt: 1,
        ongoing: { months: 24, growth: 0.15 },
        followups: [{ after: 18, text: "새로 연 직항 노선 덕에 관광객 출신국이 고르게 늘었습니다.", tone: "good", effects: { economy: 2 } }],
        result: "여러 나라에 관광 홍보 사무소를 새로 열었습니다." },
      { label: "그쪽 정부 비위를 맞춘다", effects: { economy: 3, approval: -4 },
        result: "상대국 정부가 원하는 발언을 내놓았습니다. 관광객은 그대로 왔지만 '자존심도 없냐'는 비판이 쏟아졌습니다." },
      { label: "국내 관광을 키운다", effects: { approval: 4, economy: -2 },
        result: "국내 여행 할인권이 풀렸습니다. 주말마다 국내 관광지가 붐볐습니다." }
    ]
  },

  // ---- 섬나라 ----
  {
    id: "da_isl_001", category: "economy", speaker: "정보통신부 장관", icon: "🌐",
    title: "해저 케이블이 끊겼습니다",
    text: "{title}님, 바깥 세상과 이어진 해저 인터넷 케이블이 끊겨 은행, 공항, 병원 전산이 마비됐습니다. 복구선이 오려면 몇 주가 걸립니다. {partner} 정부는 예비 케이블 공사를 돕겠다고 합니다.",
    tags: ["island"],
    choices: [
      { label: "위성 인터넷을 긴급 도입한다", effects: { economy: 3, approval: 2 }, debt: 2,
        result: "위성 안테나가 관공서 지붕마다 올라갔습니다. 속도는 느려도 은행은 다시 열렸습니다." },
      { label: "두 번째 케이블을 놓는다", effects: { security: 4, economy: -2 }, debt: 3,
        followups: [{ after: 24, text: "새 예비 해저 케이블이 개통돼 인터넷 끊김 걱정이 줄었습니다.", tone: "good", effects: { economy: 2 } }],
        result: "예비 케이블 공사 계약을 맺었습니다. 완공까지는 2년이 걸립니다." },
      { label: "통신사에 배상을 요구한다", effects: { approval: 3, diplomacy: -2, economy: -2 },
        result: "통신사가 요금 감면을 약속했습니다. 끊긴 몇 주 동안 관광 예약이 크게 줄었습니다." }
    ]
  },
  {
    id: "da_isl_002", category: "economy", speaker: "수산부 장관", icon: "🐟",
    title: "바다를 빌려 달랍니다",
    text: "{title}님, {power}의 원양 선단이 우리 배타적 경제수역의 어업권을 10년간 사겠다고 합니다. 액수는 나라 예산의 상당 부분이지만, 우리 어민들은 물고기가 씨가 마를 거라고 걱정합니다.",
    tags: ["island"],
    choices: [
      { label: "어업권을 판다", effects: { economy: 7, environment: -5, approval: -4 }, debt: -4,
        followups: [{ after: 18, text: "외국 선단이 다녀간 바다에서 어획량이 크게 줄었습니다.", tone: "bad", effects: { environment: -3 } }],
        result: "어업권 계약금이 국고에 들어왔습니다. 동네 어민들은 빈 그물을 걱정했습니다." },
      { label: "조업량을 제한해 판다", effects: { economy: 3, environment: -2, diplomacy: 2 }, debt: -2,
        result: "조업량과 감시선 탑승을 조건으로 계약했습니다. 상대국은 '까다롭다'며 액수를 깎았습니다." },
      { label: "우리 바다를 지킨다", effects: { environment: 4, approval: 3, economy: -4 },
        result: "어업권 판매를 거절했습니다. 어민들은 환영했지만 예산 담당자는 한숨을 쉬었습니다." }
    ]
  },

  // ---- 해수면 상승 ----
  {
    id: "da_sea_001", category: "environment", speaker: "기후장관", icon: "🌊",
    title: "국민의 이주를 준비할까요",
    text: "{title}님, 해수면이 올라 낮은 땅과 해안 마을이 해마다 바닷물에 잠깁니다. {partner} 정부가 우리 국민이 이주해 살 수 있게 해 주는 협정을 제안했습니다.",
    tags: ["sea_level"],
    choices: [
      { label: "이주 협정을 맺는다", effects: { diplomacy: 5, security: 3, approval: -4 },
        followups: [{ after: 12, text: "첫 이주 가족들이 새 나라에서 정착 소식을 전해 왔습니다.", tone: "neutral", effects: { approval: 1 } }],
        result: "해마다 일정 인원이 상대국으로 이주할 수 있게 됐습니다. '나라를 포기하는 것이냐'는 눈물 어린 반발도 있었습니다." },
      { label: "남아서 버티겠다고 선언한다", effects: { approval: 6, security: -4 },
        result: "'우리 땅을 떠나지 않는다'는 선언에 국민들이 박수를 보냈습니다. 바닷물은 선언을 듣지 않았습니다." },
      { label: "국제 기후 소송을 낸다", effects: { diplomacy: 4, economy: -3 },
        followups: [{ after: 24, text: "국제 법정이 기후 피해에 대한 국가 책임을 인정하는 의견을 냈습니다.", tone: "good", effects: { diplomacy: 3 } }],
        result: "탄소 배출 대국들을 상대로 한 국제 소송이 제기됐습니다." }
    ]
  },
  {
    id: "da_sea_002", category: "environment", speaker: "국토부 장관", icon: "🏝️",
    title: "땅을 높이자는 계획",
    text: "{title}님, 바다를 메워 높은 새 땅을 만들고 그 위로 사람들을 옮기자는 계획이 올라왔습니다. 비용은 엄청나지만 나라를 지킬 수 있는 길일지도 모릅니다.",
    tags: ["sea_level"], minMonth: 12,
    choices: [
      { label: "매립 공사를 시작한다", effects: { security: 6, environment: -5, economy: -3 }, debt: 6,
        ongoing: { months: 24, growth: 0.2 },
        followups: [{ after: 30, text: "새로 높인 땅에 첫 주민들이 입주했습니다.", tone: "good", effects: { approval: 4 } }],
        result: "준설선이 모래를 퍼 올리기 시작했습니다. 산호초 일부가 공사로 사라졌습니다." },
      { label: "맹그로브와 산호초를 되살린다", effects: { environment: 6, security: 2, economy: -3 },
        ongoing: { months: 36, effects: { environment: 0.1 } },
        result: "해안선을 따라 맹그로브 묘목이 심어졌습니다. 자라기까지 몇 년이 걸립니다." },
      { label: "국제 기금을 먼저 모은다", effects: { diplomacy: 4, security: -3 },
        result: "기후 적응 기금 모금은 시작됐지만 공사는 한참 뒤로 밀렸습니다." }
    ]
  },

  // ---- 광물 자원 ----
  {
    id: "da_min_001", category: "economy", speaker: "광업부 장관", icon: "⛏️",
    title: "광산을 국유화할까요",
    text: "{title}님, {power} 기업이 운영하는 최대 광산이 사상 최대 이익을 냈지만 우리 몫은 쥐꼬리만 합니다. 국유화하자는 목소리가 커지고 있습니다.",
    tags: ["mining"],
    choices: [
      { label: "국유화한다", effects: { approval: 8, diplomacy: -8, economy: -3 },
        ongoing: { months: 24, growth: -0.3 },
        followups: [{ after: 12, text: "국유화된 광산의 생산량이 기술 인력 부족으로 줄었습니다.", tone: "bad", effects: { economy: -3 } }],
        result: "광산에 국기가 올라갔습니다. 상대 기업은 국제 중재 소송을 예고했습니다." },
      { label: "로열티를 크게 올려 재협상한다", effects: { economy: 4, diplomacy: -3 }, debt: -3,
        result: "광산 로열티가 두 배로 올랐습니다. 상대 기업은 불만이지만 떠나지는 않았습니다." },
      { label: "현 계약을 지킨다", effects: { diplomacy: 4, economy: 2, approval: -6 },
        result: "'계약은 지킨다'는 원칙을 밝혔습니다. 광산 마을에서는 '누구를 위한 광산이냐'는 시위가 열렸습니다." }
    ]
  },
  {
    id: "da_min_002", category: "economy", speaker: "자원개발공사 사장", icon: "🔋",
    title: "원석으로만 팔 것인가",
    text: "{title}님, 우리 광물은 원석 그대로 수출돼 남의 나라 공장에서 몇 배 비싼 제품이 됩니다. 원석 수출을 막고 국내 제련 공장을 짓게 하자는 안입니다. {partner} 기업은 합작 제련소를 제안했습니다.",
    tags: ["mining"], focus: ["growth"],
    choices: [
      { label: "원석 수출을 금지한다", effects: { economy: -4, approval: 4, diplomacy: -4 },
        ongoing: { months: 36, growth: 0.4 },
        followups: [{ after: 24, text: "국내에 지은 첫 제련 공장이 가동을 시작했습니다.", tone: "good", effects: { economy: 3 } }],
        result: "원석 수출이 멈췄습니다. 당장 수출액은 크게 줄었습니다." },
      { label: "외국 기업과 합작 제련소를 짓는다", effects: { economy: 3, environment: -4 }, debt: 2,
        ongoing: { months: 24, growth: 0.2 },
        result: "합작 제련소 기공식이 열렸습니다. 주변 마을은 매연을 걱정했습니다." },
      { label: "지금처럼 원석을 판다", effects: { economy: 2, approval: -3 },
        result: "광물 수출은 그대로입니다. '언제까지 흙만 팔 거냐'는 비판이 나왔습니다." }
    ]
  },

  // ---- 개발도상국 ----
  {
    id: "da_dev_001", category: "economy", speaker: "기획재정부 장관", icon: "🤲",
    title: "원조에 붙은 조건",
    text: "{title}님, {power} 정부가 대규모 개발 원조를 약속하면서 공공 조달 개방과 국제 선거 감시단 파견을 조건으로 내걸었습니다.",
    tags: ["developing"],
    choices: [
      { label: "조건을 받아들인다", effects: { economy: 5, diplomacy: 4, approval: -3 },
        ongoing: { months: 24, growth: 0.3 },
        result: "원조 협정에 서명했습니다. 야당은 '주권을 팔았다'고 비판했습니다." },
      { label: "조건 없는 차관을 찾는다", effects: { economy: 3, diplomacy: -4 }, debt: 3,
        result: "다른 곳에서 조건 없는 차관을 들여왔습니다. 이자는 훨씬 비쌌습니다." },
      { label: "원조 없이 자립을 선언한다", effects: { approval: 6, economy: -4 },
        result: "'우리 힘으로 일어선다'는 선언에 국민들이 박수를 보냈습니다. 학교와 병원 공사는 미뤄졌습니다." }
    ]
  },
  {
    id: "da_dev_002", category: "economy", speaker: "에너지부 장관", icon: "💡",
    title: "전기가 없는 마을",
    text: "{title}님, 아직 시골 인구 상당수가 밤에 등유 램프로 지냅니다. 송전망을 길게 늘릴지, 마을마다 태양광 소형 전력망을 깔지 정해야 합니다.",
    tags: ["developing"],
    choices: [
      { label: "송전망을 전국으로 늘린다", effects: { economy: 4, approval: 3, environment: -3 }, debt: 4,
        ongoing: { months: 36, growth: 0.3 },
        result: "전국 송전탑 공사가 시작됐습니다. 끝까지 잇는 데 몇 년이 걸립니다." },
      { label: "마을 태양광 전력망을 깐다", effects: { environment: 4, approval: 4, economy: -2 }, debt: 2,
        ongoing: { months: 24, growth: 0.15 },
        followups: [{ after: 12, text: "처음 전기가 들어온 마을 아이들이 밤에도 공부할 수 있게 됐습니다.", tone: "good", effects: { approval: 3 } }],
        result: "마을마다 태양광 패널과 배터리가 설치되기 시작했습니다." },
      { label: "도시 전력부터 안정시킨다", effects: { economy: 3, approval: -5 },
        result: "도시 정전은 줄었습니다. 시골 주민들은 '우리는 국민이 아니냐'고 물었습니다." }
    ]
  }

]);
