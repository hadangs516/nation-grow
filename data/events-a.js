// 사건 작가 A — 경제 · 복지 · 환경 · 사회
// 체인 플래그: a_mega_factory, a_crypto_nation, a_bubble, a_basic_income,
//             a_public_housing, a_nuclear, a_tree_campaign, a_capital_move
window.EVENTS = (window.EVENTS || []).concat([

  // ===================== 경제 (economy) =====================
  {
    id: "a_eco_001", category: "economy", speaker: "경제부총리", icon: "💼",
    title: "물가가 치솟습니다",
    text: "{title}님, 장바구니 물가가 1년 새 11% 올랐습니다. 라면 한 봉지 값에 국민들이 한숨을 쉽니다.",
    choices: [
      { label: "기준금리를 크게 올린다", effects: { economy: -4, approval: 4 }, gdp: -0.8,
        result: "물가 상승세가 꺾였습니다. 대출 이자가 오르자 기업들은 투자를 미루고 있습니다." },
      { label: "생필품 가격 상한제를 편다", effects: { approval: 7, economy: -4 }, gdp: -0.5,
        result: "마트 진열대가 비기 시작했습니다. 상한 가격으로는 아무도 팔려 하지 않습니다." },
      { label: "시장을 믿고 지켜본다", effects: { economy: 3, approval: -7 }, gdp: 0.3,
        result: "기업 실적은 버텼지만, '대통령은 장 보러 안 가냐'는 비난이 쏟아집니다." }
    ]
  },
  {
    id: "a_eco_002", category: "economy", speaker: "산업부 장관", icon: "🏭",
    title: "초대형 반도체 공장 유치",
    text: "{title}님, 해외 반도체 기업이 {country}에 초대형 공장을 짓고 싶어 합니다. 조건은 10년 세금 면제와 공업용수 무제한 공급입니다.",
    minTurn: 2, maxTurn: 50,
    choices: [
      { label: "조건을 모두 받아들인다", effects: { economy: 12, approval: 3, environment: -9 }, gdp: 2.0,
        setFlags: ["a_mega_factory"],
        result: "공장 착공식이 열렸습니다. 일자리 2만 개가 생기고, 강 상류에 거대한 취수관이 놓였습니다." },
      { label: "세금 면제는 빼고 협상한다", effects: { economy: 5, diplomacy: -3 }, gdp: 0.8,
        result: "공장 규모가 절반으로 줄었습니다. 상대 기업은 '아쉽다'는 짧은 성명을 냈습니다." },
      { label: "정중히 거절한다", effects: { environment: 3, economy: -3, diplomacy: -2 },
        result: "공장은 이웃 나라로 갔습니다. 환경단체는 박수를 쳤습니다." }
    ]
  },
  {
    id: "a_eco_003", category: "economy", speaker: "공장 도시 주민 대표", icon: "👷",
    title: "공장 도시의 그림자",
    text: "{title}님, 반도체 공장 덕에 동네에 돈은 돕니다. 그런데 강물 색이 이상하고, 집값이 세 배가 돼 원주민들이 쫓겨나고 있어요.",
    requires: ["a_mega_factory"], minTurn: 15, weight: 2,
    choices: [
      { label: "폐수 기준을 엄격히 적용한다", effects: { environment: 8, economy: -5, diplomacy: -3 }, gdp: -0.5,
        result: "공장 측이 '투자 재검토'를 언급했습니다. 강물은 조금씩 맑아지고 있습니다." },
      { label: "주민 이주 보상금을 준다", effects: { approval: 6, economy: -6 }, gdp: -0.3,
        result: "보상금이 지급됐습니다. 정든 동네를 떠나는 주민들의 표정은 복잡합니다." },
      { label: "성장의 대가라고 설명한다", effects: { economy: 4, approval: -7, environment: -4 }, gdp: 0.5,
        result: "공장은 3교대로 돌아갑니다. 주민들은 '우리가 대가냐'는 현수막을 걸었습니다." }
    ]
  },
  {
    id: "a_eco_004", category: "economy", speaker: "디지털금융 특보", icon: "🪙",
    title: "코인을 법정화폐로?",
    text: "{title}님, 가상자산을 법정화폐로 채택하면 전 세계 투자자가 몰려온다고 합니다. 젊은 층은 벌써 열광하고 있습니다.",
    maxTurn: 60,
    choices: [
      { label: "법정화폐로 채택한다", effects: { economy: 6, approval: 5, diplomacy: -8 }, gdp: 1.0,
        setFlags: ["a_crypto_nation"],
        result: "국제 금융기구가 우려 성명을 냈습니다. 코인 커뮤니티는 축제 분위기입니다." },
      { label: "거래소만 규제 속에 허용한다", effects: { economy: 3, approval: -2 }, gdp: 0.3,
        result: "제도권 거래소가 문을 열었습니다. '반쪽짜리'라는 불만이 나옵니다." },
      { label: "전면 금지한다", effects: { diplomacy: 4, approval: -6, economy: -2 },
        result: "국제사회는 안도했습니다. 젊은 투자자들은 해외 거래소로 짐을 쌌습니다." }
    ]
  },
  {
    id: "a_eco_005", category: "economy", speaker: "중앙은행 총재", icon: "🏦",
    title: "국가 코인이 반토막",
    text: "{title}님, 나라가 보유한 코인 가치가 한 달 만에 58% 떨어졌습니다. 공무원 월급 일부를 코인으로 주고 있었는데요...",
    requires: ["a_crypto_nation"], minTurn: 12, weight: 3,
    choices: [
      { label: "국고로 손실을 메운다", effects: { approval: 4, economy: -5 }, gdp: -1.5,
        result: "공무원 월급은 지켜졌습니다. 대신 내년 예산에 커다란 구멍이 났습니다." },
      { label: "더 사들이며 버틴다", effects: { economy: 8, approval: -8, diplomacy: -4 }, gdp: 0.5,
        result: "6개월 뒤 코인이 반등했습니다. 다만 '존버 대통령'이라는 별명이 붙었습니다." },
      { label: "법정화폐 지위를 철회한다", effects: { diplomacy: 7, approval: -6, economy: -3 }, gdp: -0.5,
        clearFlags: ["a_crypto_nation"],
        result: "코인 실험이 막을 내렸습니다. 국제 금융기구는 '현명한 결정'이라고 논평했습니다." }
    ]
  },
  {
    id: "a_eco_006", category: "economy", speaker: "재무장관", icon: "📉",
    title: "국가 부도 직전입니다",
    text: "{title}님, 외환보유고가 바닥을 보입니다. 국제통화기구가 긴급 구제금융을 제안했지만 조건이 혹독합니다.",
    when: { economy: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "구제금융을 받는다", effects: { economy: 15, approval: -12, diplomacy: 4 }, gdp: 1.5,
        result: "공공요금이 오르고 공기업이 팔렸습니다. 금융시장은 한숨 돌렸습니다." },
      { label: "금 모으기 운동을 호소한다", effects: { economy: 9, approval: -5 }, gdp: 0.8,
        result: "장롱 속 금반지가 쏟아졌습니다. 결혼반지까지 내놓은 국민들의 피로가 쌓입니다." },
      { label: "이웃 나라에 차관을 빌린다", effects: { economy: 10, diplomacy: -6, security: -4 }, gdp: 1.0,
        result: "돈은 들어왔습니다. 이웃 나라는 그 대가로 항구 운영권을 가져갔습니다." }
    ]
  },
  {
    id: "a_eco_007", category: "economy", speaker: "중앙은행 총재", icon: "🎈",
    title: "부동산 거품 경보",
    text: "{title}님, 경기가 너무 좋아서 문제입니다. {capital} 아파트값이 1년에 40% 올랐고, 다들 빚내서 집을 사고 있습니다.",
    when: { economy: ">75" }, weight: 2,
    choices: [
      { label: "대출을 확 조인다", effects: { economy: -4, approval: 4 }, gdp: -1.0,
        result: "집값 상승이 멈췄습니다. 막차를 탄 사람들은 분통을 터뜨립니다." },
      { label: "신도시 5곳을 짓는다", effects: { economy: 4, approval: 5, environment: -9 }, gdp: 0.8,
        result: "논밭과 숲 위로 타워크레인이 올라갑니다. 집값은 조금 진정됐습니다." },
      { label: "축제는 계속돼야 한다", effects: { economy: 6, approval: -5 }, gdp: 1.0,
        setFlags: ["a_bubble"],
        result: "주가와 집값이 연일 최고치입니다. 무주택자들의 한숨도 최고치입니다." }
    ]
  },
  {
    id: "a_eco_008", category: "economy", speaker: "경제부총리", icon: "💥",
    title: "거품이 터졌습니다",
    text: "{title}님, 결국 터졌습니다. 집값이 석 달 새 30% 빠지고, 은행 두 곳이 위험합니다.",
    requires: ["a_bubble"], minTurn: 10, weight: 3,
    choices: [
      { label: "은행에 공적자금을 붓는다", effects: { economy: 6, approval: -8 }, gdp: -1.0,
        clearFlags: ["a_bubble"],
        result: "은행은 살았습니다. '왜 은행만 구하냐'는 피켓이 광장을 메웠습니다." },
      { label: "빚진 가계를 직접 구제한다", effects: { approval: 7, economy: -4 }, gdp: -2.0,
        clearFlags: ["a_bubble"],
        result: "가계 부채 일부가 탕감됐습니다. 성실하게 빚을 갚은 사람들은 허탈해합니다." },
      { label: "시장에 맡긴다", effects: { economy: -6, approval: -5, diplomacy: 4 }, gdp: -3.0,
        clearFlags: ["a_bubble"],
        result: "부실 은행이 문을 닫았습니다. 해외 투자자들은 '원칙 있는 대응'이라고 평가했습니다." }
    ]
  },
  {
    id: "a_eco_009", category: "economy", speaker: "노동부 장관", icon: "👔",
    title: "주 4일제를 하자고요?",
    text: "{title}님, 노동계가 주 4일제를 요구합니다. 시범 기업은 생산성이 오히려 올랐다지만, 중소기업들은 비명을 지릅니다.",
    choices: [
      { label: "전면 도입한다", effects: { approval: 10, economy: -4 }, gdp: -1.2,
        result: "금요일 도심이 텅 비었습니다. 주말 여행 업계만 함박웃음입니다." },
      { label: "희망 기업만 지원한다", effects: { approval: 4, economy: -3 }, gdp: -0.2,
        result: "대기업 몇 곳이 동참했습니다. 작은 회사 직원들은 부러운 눈치입니다." },
      { label: "오히려 근로시간을 늘린다", effects: { economy: 6, approval: -10 }, gdp: 0.8,
        result: "공장은 쉬지 않고 돌아갑니다. 직장인 커뮤니티가 불타올랐습니다." }
    ]
  },
  {
    id: "a_eco_010", category: "economy", speaker: "소상공인 대표", icon: "🛵",
    title: "배달앱 수수료 갑질",
    text: "{title}님, 배달 앱 수수료가 30%를 넘었습니다. 치킨 한 마리 팔면 남는 게 천 원입니다!",
    choices: [
      { label: "수수료 상한을 법으로 정한다", effects: { approval: 7, economy: -4, diplomacy: -3 }, gdp: -0.3,
        result: "해외 본사를 둔 플랫폼이 '협의하겠다'며 반발했습니다. 사장님들은 환호합니다." },
      { label: "공공 배달앱을 만든다", effects: { approval: 4, economy: -5 },
        result: "공공 배달앱이 출시됐습니다. 디자인이 1998년 같다는 평가입니다." },
      { label: "시장 자율에 맡긴다", effects: { economy: 4, approval: -6 }, gdp: 0.3,
        result: "플랫폼 주가는 올랐습니다. 동네 치킨집 몇 곳이 간판을 내렸습니다." }
    ]
  },
  {
    id: "a_eco_011", category: "economy", speaker: "관광공사 사장", icon: "🧳",
    title: "관광객이 너무 많아요",
    text: "{title}님, 올해 관광객이 인구의 다섯 배를 넘었습니다. 돈은 벌리는데 주민들은 '우리 동네를 돌려달라'고 외칩니다.",
    tags: ["tourism"],
    choices: [
      { label: "관광세를 걷는다", effects: { economy: -4, approval: 5, environment: 3 }, gdp: -0.4,
        result: "관광객 1인당 하루 5달러씩 걷습니다. 골목길에 다시 빨래가 걸렸습니다." },
      { label: "관광객을 더 받는다", effects: { economy: 7, approval: -6, environment: -4 }, gdp: 1.0,
        result: "호텔이 하루에 하나씩 생깁니다. 주민들은 출근길 셀카봉을 피해 다닙니다." },
      { label: "주민 전용 시간을 정한다", effects: { approval: 4, diplomacy: -3, economy: -2 },
        result: "아침 9시까지 관광지가 주민 전용이 됐습니다. 외국 여행사들은 불만입니다." }
    ]
  },
  {
    id: "a_eco_012", category: "economy", speaker: "석유부 장관", icon: "🛢️",
    title: "유가가 폭락했습니다",
    text: "{title}님, 국제 유가가 배럴당 30달러 아래로 떨어졌습니다. 나라 예산의 절반이 석유에서 나오는데요.",
    tags: ["oil"],
    choices: [
      { label: "국부펀드를 헐어 버틴다", effects: { economy: -5, approval: 4 }, gdp: -1.0,
        result: "복지 예산은 지켰습니다. 미래 세대를 위해 모아둔 돈이 줄었습니다." },
      { label: "탈석유 산업에 올인한다", effects: { economy: -4, environment: 7, diplomacy: 3 }, gdp: -1.5,
        result: "사막 한가운데 태양광 단지가 들어섭니다. 당장의 살림은 빠듯합니다." },
      { label: "연료 보조금을 끊는다", effects: { economy: 6, approval: -10 }, gdp: 0.5,
        result: "기름값이 하룻밤에 세 배가 됐습니다. 주유소마다 긴 항의 줄이 생겼습니다." }
    ]
  },
  {
    id: "a_eco_013", category: "economy", speaker: "인프라 장관", icon: "🚄",
    title: "공짜에 가까운 고속철도",
    text: "{title}님, 강대국 A가 고속철도를 거의 공짜로 지어주겠다고 합니다. 대신 30년 상환 차관이고, 담보는 광산 채굴권입니다.",
    tags: ["developing"],
    choices: [
      { label: "덥석 받는다", effects: { economy: 10, security: -5, environment: -4 }, gdp: 2.0,
        result: "3년 만에 철도가 개통됐습니다. 광산에는 낯선 나라 깃발이 걸렸습니다." },
      { label: "조건을 낮춰 재협상한다", effects: { economy: 4, diplomacy: -4 }, gdp: 0.6,
        result: "노선이 절반으로 줄었습니다. 강대국 A 대사는 표정이 굳었습니다." },
      { label: "우리 힘으로 천천히 짓는다", effects: { security: 3, economy: -4, approval: -3 },
        result: "자주적인 선택이라는 평가입니다. 완공은 15년 뒤로 예상됩니다." }
    ]
  },
  {
    id: "a_eco_014", category: "economy", speaker: "서민물가 담당관", icon: "🐟",
    title: "붕어빵 시세 폭등",
    text: "{title}님, 붕어빵이 세 개 천 원에서 한 개 천 원이 됐습니다. SNS에선 '붕어빵 지수'가 지지율보다 화제입니다.",
    choices: [
      { label: "국가 팥 비축기지를 만든다", effects: { approval: 5, economy: -3, diplomacy: -2 },
        result: "국가 비축 팥 500톤이 확보됐습니다. 외신은 이를 '이번 주 가장 이상한 뉴스'로 꼽았습니다." },
      { label: "밀가루·팥 관세를 내린다", effects: { economy: 3, diplomacy: 2, approval: -3 }, gdp: 0.2,
        result: "붕어빵 값은 내렸는데, 팥 농가가 트랙터를 몰고 상경했습니다." },
      { label: "붕어빵은 자유시장이다", effects: { economy: 2, approval: -4 },
        result: "'붕세권'이라는 말이 부동산 광고에 등장하기 시작했습니다." }
    ]
  },
  {
    id: "a_eco_015", category: "economy", speaker: "대변인", icon: "🤧",
    title: "총재의 재채기",
    text: "{title}님, 중앙은행 총재가 생방송 금리 발표 중 재채기를 세 번 했습니다. 시장은 이걸 '금리 세 번 인상' 신호로 읽고 주가가 4% 빠졌습니다.",
    choices: [
      { label: "총재에게 해명 회견을 시킨다", effects: { economy: 3, approval: -3 }, gdp: 0.2,
        result: "총재가 '꽃가루 알레르기일 뿐'이라고 밝혔습니다. 국민들은 '이게 나라냐'며 웃습니다." },
      { label: "총재를 교체한다", effects: { economy: 2, approval: 3, diplomacy: -4 },
        result: "새 총재는 마스크를 쓰고 등장했습니다. 해외 투자자들은 중앙은행 독립성을 걱정합니다." },
      { label: "도심 꽃가루 나무를 바꾼다", effects: { approval: 4, environment: -4, economy: -2 },
        result: "가로수 교체 사업이 시작됐습니다. 시장은 여전히 총재의 코만 쳐다봅니다." }
    ]
  },
  {
    id: "a_eco_016", category: "economy", speaker: "과학기술부 장관", icon: "🤖",
    title: "로봇세를 걷자",
    text: "{title}님, 공장과 물류창고 일자리의 40%가 로봇으로 바뀌었습니다. 로봇 한 대당 세금을 매기자는 법안이 올라왔습니다.",
    minTurn: 40,
    choices: [
      { label: "로봇세를 도입한다", effects: { approval: 7, economy: -4 }, gdp: -1.0,
        result: "로봇 한 대당 연 300만 원의 세금이 붙었습니다. 로봇 회사들은 이웃 나라로 이전을 검토합니다." },
      { label: "로봇 산업을 더 밀어준다", effects: { economy: 9, approval: -8, security: 2 }, gdp: 1.5,
        result: "{country}가 로봇 수출 강국으로 떠올랐습니다. 실직자 집회는 점점 커집니다." },
      { label: "재교육 바우처를 뿌린다", effects: { approval: 4, economy: -4, diplomacy: 2 },
        result: "50대 용접공이 로봇 정비사로 재취업한 사연이 해외 언론에도 소개됐습니다." }
    ]
  },

  // ===================== 복지 (welfare) =====================
  {
    id: "a_wel_001", category: "welfare", speaker: "복지부 장관", icon: "💳",
    title: "기본소득 실험",
    text: "{title}님, 한 지역 주민 전원에게 매달 50만 원씩 2년간 지급하는 기본소득 실험을 제안합니다. 찬반이 팽팽합니다.",
    minTurn: 2, maxTurn: 40,
    choices: [
      { label: "실험을 시작한다", effects: { approval: 6, economy: -5 }, gdp: -0.3,
        setFlags: ["a_basic_income"],
        result: "실험 지역 주민들에게 첫 지급이 이뤄졌습니다. 전 세계 연구자들이 주목합니다." },
      { label: "전국으로 바로 확대한다", effects: { approval: 14, economy: -8 }, gdp: -2.0,
        setFlags: ["a_basic_income"],
        result: "전 국민 통장에 50만 원이 꽂혔습니다. 재무장관은 사표를 품고 다닌다는 소문입니다." },
      { label: "일하는 사람에게만 준다", effects: { economy: 3, approval: -4 },
        result: "근로장려금이 늘었습니다. '기본소득은 어디 갔냐'는 댓글이 쏟아집니다." }
    ]
  },
  {
    id: "a_wel_002", category: "welfare", speaker: "정책연구원장", icon: "📊",
    title: "기본소득 성적표",
    text: "{title}님, 기본소득 실험 결과가 나왔습니다. 행복도와 창업은 늘었고, 근로시간은 4% 줄었습니다. 이제 어떻게 할까요?",
    requires: ["a_basic_income"], minTurn: 15, weight: 2,
    choices: [
      { label: "정식 제도로 만든다", effects: { approval: 10, economy: -5 }, gdp: -1.5,
        result: "기본소득법이 통과됐습니다. {country}는 세계에서 가장 과감한 복지 실험국이 됐습니다." },
      { label: "탄소세로 재원을 마련한다", effects: { environment: 6, approval: 3, economy: -6 }, gdp: -0.6,
        result: "'탄소 배당'이라는 이름으로 제도가 굳어졌습니다. 공장들은 울상입니다." },
      { label: "실험을 종료한다", effects: { economy: 5, approval: -8 },
        clearFlags: ["a_basic_income"],
        result: "지급이 끝났습니다. 실험 지역 카페 사장님은 '손님이 반으로 줄었다'고 말합니다." }
    ]
  },
  {
    id: "a_wel_003", category: "welfare", speaker: "연금공단 이사장", icon: "👴",
    title: "연금이 바닥납니다",
    text: "{title}님, 이대로면 국민연금이 30년 안에 바닥납니다. 누군가는 손해를 봐야 합니다.",
    tags: ["aging"],
    choices: [
      { label: "보험료를 올린다", effects: { economy: 4, approval: -6 },
        result: "기금 고갈 시점이 20년 늦춰졌습니다. 월급 명세서를 본 직장인들은 말을 잃었습니다." },
      { label: "받는 나이를 늦춘다", effects: { economy: 6, approval: -9 }, gdp: 0.3,
        result: "연금 수령이 68세부터로 바뀌었습니다. 은퇴를 앞둔 세대가 거리로 나왔습니다." },
      { label: "국고로 메운다", effects: { approval: 5, economy: -5 }, gdp: -0.8,
        result: "당장은 조용해졌습니다. 청년들은 '청구서는 우리한테 온다'고 말합니다." }
    ]
  },
  {
    id: "a_wel_004", category: "welfare", speaker: "교육부 장관", icon: "🍱",
    title: "급식 확대와 탕후루",
    text: "{title}님, 무상급식을 고등학교까지 확대하자는 요구가 큽니다. 급식에 탕후루를 넣어달라는 학생 청원도 함께 들어왔습니다.",
    choices: [
      { label: "전면 확대한다", effects: { approval: 7, economy: -5 },
        result: "모든 학생이 무상급식을 받습니다. 지방 재정 담당자들은 계산기를 두드립니다." },
      { label: "소득 하위만 지원한다", effects: { economy: 3, approval: -4 },
        result: "예산은 아꼈지만, '눈칫밥'이라는 말이 다시 나오기 시작했습니다." },
      { label: "확대하고 탕후루도 넣는다", effects: { approval: 10, economy: -4 },
        result: "학생 만족도가 98%입니다. 치과의사협회가 감사패를 보내왔습니다." }
    ]
  },
  {
    id: "a_wel_005", category: "welfare", speaker: "보건부 장관", icon: "🩺",
    title: "지방에 의사가 없습니다",
    text: "{title}님, 지방 병원에 의사가 없어 산모가 300km를 달려 출산하는 일이 생겼습니다. 응급실 불이 하나둘 꺼지고 있습니다.",
    choices: [
      { label: "공공의대를 세운다", effects: { approval: 7, economy: -6 },
        result: "공공의대 설립법이 통과됐습니다. 첫 졸업생은 10년 뒤에 나옵니다." },
      { label: "원격진료를 허용한다", effects: { economy: 5, approval: 2, security: -3 }, gdp: 0.4,
        result: "스마트폰 진료가 시작됐습니다. 해커들이 진료 기록을 노린다는 경고가 나왔습니다." },
      { label: "해외 의사를 영입한다", effects: { diplomacy: 4, approval: 3, economy: -5 },
        result: "외국인 의사 300명이 부임했습니다. 진료실마다 통역 앱 소리가 울립니다." }
    ]
  },
  {
    id: "a_wel_006", category: "welfare", speaker: "인구전략 장관", icon: "👶",
    title: "출생아 역대 최저",
    text: "{title}님, 작년 출생아 수가 역대 최저입니다. 이대로면 50년 뒤 {country} 인구가 절반이 됩니다.",
    tags: ["aging"],
    choices: [
      { label: "아이 한 명당 1억 원을 준다", effects: { approval: 8, economy: -6 }, gdp: -1.0,
        result: "산부인과 예약이 밀려들었습니다. 재정 당국은 밤잠을 설칩니다." },
      { label: "육아휴직을 3년으로 늘린다", effects: { approval: 6, economy: -6 }, gdp: -0.4,
        result: "부모들은 환영했지만, 작은 회사들은 대체 인력을 구하지 못해 쩔쩔맵니다." },
      { label: "이민의 문을 연다", effects: { economy: 6, diplomacy: 3, approval: -7 }, gdp: 0.6,
        result: "젊은 이민자들이 들어오기 시작했습니다. 일부 지역에서 반대 집회가 열렸습니다." }
    ]
  },
  {
    id: "a_wel_007", category: "welfare", speaker: "비서실장", icon: "📢",
    title: "광장이 가득 찼습니다",
    text: "{title}님, 생활고에 지친 시민 수십만 명이 광장에 모였습니다. '이게 나라냐'는 구호가 집무실까지 들립니다.",
    when: { approval: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "긴급 생활지원금을 뿌린다", effects: { approval: 12, economy: -5 }, gdp: -1.0,
        result: "전 가구에 100만 원이 지급됐습니다. 광장의 인파가 절반으로 줄었습니다." },
      { label: "직접 광장에 나가 사과한다", effects: { approval: 8, security: -5 },
        result: "{title}의 눈물이 생중계됐습니다. 경호처는 밤새 한숨도 못 잤습니다." },
      { label: "경찰로 해산시킨다", effects: { security: 5, approval: -6, diplomacy: -6 },
        result: "광장은 비었습니다. 외신 1면에 물대포 사진이 실렸습니다." }
    ]
  },
  {
    id: "a_wel_008", category: "welfare", speaker: "국토부 장관", icon: "🏘️",
    title: "공공임대 100만 호",
    text: "{title}님, 집 없는 청년과 신혼부부를 위해 공공임대 아파트 100만 호를 짓자는 계획입니다. 땅은 그린벨트를 풀어야 합니다.",
    minTurn: 3, maxTurn: 55,
    choices: [
      { label: "그린벨트를 풀어 짓는다", effects: { approval: 9, environment: -10, economy: -4 }, gdp: 0.5,
        setFlags: ["a_public_housing"],
        result: "도시 외곽 숲에 측량 깃발이 꽂혔습니다. 청년 커뮤니티는 '드디어'라며 환호합니다." },
      { label: "도심 빈 건물을 개조한다", effects: { approval: 4, economy: -5, environment: 2 },
        setFlags: ["a_public_housing"],
        result: "빈 사무실이 원룸으로 바뀝니다. 공급 속도는 느리지만 숲은 지켰습니다." },
      { label: "민간 건설사에 맡긴다", effects: { economy: 5, approval: -5 }, gdp: 0.6,
        result: "고급 아파트가 줄줄이 올라갑니다. 청년들은 분양가를 보고 창을 닫았습니다." }
    ]
  },
  {
    id: "a_wel_009", category: "welfare", speaker: "국토부 장관", icon: "🎰",
    title: "공공임대 추첨 대란",
    text: "{title}님, 첫 공공임대 단지 경쟁률이 870 대 1입니다. 그런데 당첨자 중에 고급 스포츠카 주인이 섞여 있었습니다.",
    requires: ["a_public_housing"], minTurn: 12, weight: 2,
    choices: [
      { label: "당첨자를 전수 조사한다", effects: { approval: 5, economy: -3 },
        result: "부정 당첨자 412명이 적발됐습니다. 스포츠카 주인은 '삼촌 차'라고 해명했습니다." },
      { label: "물량을 두 배로 늘린다", effects: { approval: 8, economy: -4, environment: -4 }, gdp: -0.5,
        result: "2차 공급 계획이 발표됐습니다. 건설 현장의 흙먼지도 두 배가 됐습니다." },
      { label: "추첨을 생방송으로 한다", effects: { approval: 4, economy: -2 },
        result: "추첨 방송 시청률이 인기 드라마를 넘었습니다. 탈락자들의 단체 탄식이 화제입니다." }
    ]
  },
  {
    id: "a_wel_010", category: "welfare", speaker: "국민청원 담당관", icon: "😴",
    title: "낮잠 의무화 청원",
    text: "{title}님, '오후 2시 전 국민 낮잠 30분 의무화' 청원이 100만 명을 넘었습니다. 청원인은 '나라도 좀 쉬어야 한다'고 주장합니다.",
    choices: [
      { label: "낮잠을 법으로 보장한다", effects: { approval: 8, economy: -6, diplomacy: -2 }, gdp: -0.5,
        result: "오후 2시, {country} 전역에 코 고는 소리가 울려 퍼졌습니다. 해외 거래처는 전화를 받지 않는 공무원에 당황했습니다." },
      { label: "공공기관만 시범 실시한다", effects: { approval: 3, economy: -2 },
        result: "구청 민원실에 '낮잠 중' 팻말이 걸렸습니다. 오후 업무 실수가 12% 줄었다는 보고입니다." },
      { label: "단호히 거절한다", effects: { economy: 3, approval: -5 },
        result: "'대통령은 잠도 안 자냐'는 밈이 온라인을 휩쓸었습니다." }
    ]
  },
  {
    id: "a_wel_011", category: "welfare", speaker: "교통공사 사장", icon: "🚇",
    title: "어르신 무임승차 적자",
    text: "{title}님, 어르신 무임승차로 지하철 적자가 쌓였습니다. 조사해 보니 무임 승객의 30%가 '심심해서 종점까지 왕복'하신답니다.",
    tags: ["aging"],
    choices: [
      { label: "무임 나이를 70세로 올린다", effects: { economy: 5, approval: -7 },
        result: "적자는 줄었습니다. 노인회는 '다음 선거에서 보자'고 경고했습니다." },
      { label: "국비로 적자를 메운다", effects: { approval: 5, economy: -6 },
        result: "지하철은 그대로입니다. 종점 왕복 어르신들도 그대로입니다." },
      { label: "어르신을 안전도우미로 쓴다", effects: { security: 3, approval: 3, economy: -4 },
        result: "형광 조끼를 입은 어르신들이 역마다 섰습니다. 소매치기가 눈에 띄게 줄었습니다." }
    ]
  },
  {
    id: "a_wel_012", category: "welfare", speaker: "청년 대표", icon: "🎓",
    title: "청년에게 일자리를",
    text: "{title}님, 청년 실업률이 25%입니다. 청년들은 '수당보다 일자리를 달라'고 하고, 재무부는 '돈이 없다'고 합니다.",
    tags: ["young"],
    choices: [
      { label: "월 50만 원 청년수당을 준다", effects: { approval: 8, economy: -4 }, gdp: -0.4,
        result: "청년수당 신청 사이트가 접속 폭주로 다운됐습니다." },
      { label: "직업 훈련 학교를 세운다", effects: { economy: 5, approval: -3 }, gdp: 0.4,
        result: "코딩·용접·간호 학교가 문을 열었습니다. '당장 월세가 없다'는 불만도 큽니다." },
      { label: "군 대신 공공근무를 허용한다", effects: { approval: 7, security: -8 },
        result: "청년들이 군복 대신 조끼를 입고 마을에 나섰습니다. 국방부는 병력 부족을 경고했습니다." }
    ]
  },
  {
    id: "a_wel_013", category: "welfare", speaker: "재무장관", icon: "💰",
    title: "세금이 남아돕니다",
    text: "{title}님, 경기 호황으로 세금이 예상보다 30조 더 걷혔습니다. 벌써 모든 부처가 이 돈을 노리고 있습니다.",
    when: { economy: ">75" }, weight: 2,
    choices: [
      { label: "전 국민 보너스를 준다", effects: { approval: 10, economy: -4 }, gdp: 0.5,
        result: "1인당 60만 원이 지급됐습니다. 백화점 매출이 사상 최고를 찍었습니다." },
      { label: "나랏빚부터 갚는다", effects: { economy: 5, diplomacy: 3, approval: -5 },
        result: "국가 신용등급이 올랐습니다. 국민들은 '내 몫은 어디 갔냐'고 묻습니다." },
      { label: "국방비에 쓴다", effects: { security: 10, approval: -4, diplomacy: -4 },
        result: "최신 전투기 20대를 주문했습니다. 이웃 나라가 '군비 경쟁'이라며 날을 세웠습니다." }
    ]
  },

  // ===================== 환경 (environment) =====================
  {
    id: "a_env_001", category: "environment", speaker: "에너지부 장관", icon: "⚛️",
    title: "원전을 새로 지을까요",
    text: "{title}님, 전기 수요가 폭증하는데 화력발전은 공기를 더럽힙니다. 신규 원전 4기를 짓자는 안이 올라왔고, 후보지 주민들은 촛불을 들었습니다.",
    maxTurn: 45,
    choices: [
      { label: "원전 4기를 짓는다", effects: { economy: 10, environment: 5, approval: -10 }, gdp: 1.0,
        setFlags: ["a_nuclear"],
        result: "원전 부지가 확정됐습니다. 후보지 주민들은 '우리 마을은 안 된다'며 농성에 들어갔습니다." },
      { label: "태양광·풍력에 투자한다", effects: { environment: 8, economy: -4 }, gdp: -0.5,
        result: "산비탈마다 태양광 패널이 깔립니다. 전기요금 고지서는 조금씩 무거워집니다." },
      { label: "석탄 발전을 늘린다", effects: { economy: 7, environment: -12, diplomacy: -3 }, gdp: 0.8,
        result: "전기는 넉넉해졌습니다. 하늘은 조금씩 누레지고 있습니다." }
    ]
  },
  {
    id: "a_env_002", category: "environment", speaker: "원자력안전위원장", icon: "☢️",
    title: "원전 냉각수 누출 경보",
    text: "{title}님, 신규 원전 2호기에서 냉각수 누출 경보가 울렸습니다. 방사능 유출은 없다지만 SNS에는 '돌연변이 물고기' 사진이 돌고 있습니다.",
    requires: ["a_nuclear"], minTurn: 20, weight: 2,
    choices: [
      { label: "전 원전을 멈추고 점검한다", effects: { approval: 6, environment: 3, economy: -4 }, gdp: -0.8,
        result: "모든 원전이 멈췄습니다. 여름 전력 예비율이 위험 수준으로 떨어졌습니다." },
      { label: "투명하게 공개하고 돌린다", effects: { economy: 4, approval: -5, diplomacy: -3 },
        result: "점검 결과가 실시간 공개됐습니다. 이웃 나라는 수산물 수입을 잠시 멈췄습니다." },
      { label: "물고기 사진을 고발한다", effects: { security: 3, approval: -8 },
        result: "사진 속 물고기는 원래 그렇게 생긴 심해어로 밝혀졌습니다. 그래도 불신은 남았습니다." }
    ]
  },
  {
    id: "a_env_003", category: "environment", speaker: "산업부 장관", icon: "💡",
    title: "전기가 싸졌습니다",
    text: "{title}님, 원전이 돌아가며 전기요금이 30% 내렸습니다. 데이터센터 기업들이 줄지어 {country}에 오겠다고 합니다.",
    requires: ["a_nuclear"], minTurn: 15,
    choices: [
      { label: "데이터센터를 대거 유치한다", effects: { economy: 10, environment: -6, approval: -2 }, gdp: 1.5,
        result: "거대한 서버 건물이 줄지어 섰습니다. 냉각수 때문에 근처 하천 수온이 올랐습니다." },
      { label: "요금을 더 내려 국민에게", effects: { approval: 7, environment: -4 },
        result: "한여름에도 에어컨을 마음껏 켭니다. 전력 소비량은 사상 최고입니다." },
      { label: "남는 전기를 이웃 나라에 판다", effects: { diplomacy: 7, economy: 4, security: -4 }, gdp: 0.8,
        result: "송전선이 국경을 넘었습니다. 군은 '전력망이 약점이 될 수 있다'고 보고했습니다." }
    ]
  },
  {
    id: "a_env_004", category: "environment", speaker: "환경부 장관", icon: "🌍",
    title: "탄소세를 도입하자",
    text: "{title}님, 국제사회가 탄소 감축 약속을 지키라고 압박합니다. 탄소 1톤당 세금을 매기면 제조업은 비명을 지를 겁니다.",
    choices: [
      { label: "강력한 탄소세를 도입한다", effects: { environment: 10, diplomacy: 5, economy: -5 }, gdp: -1.2,
        result: "국제회의에서 {country}가 모범 사례로 소개됐습니다. 철강 공장 두 곳이 감산에 들어갔습니다." },
      { label: "단계적으로 도입한다", effects: { environment: 4, diplomacy: 2, economy: -3 }, gdp: -0.3,
        result: "10년에 걸쳐 세율을 올리기로 했습니다. 양쪽 모두 '미지근하다'고 합니다." },
      { label: "국내 산업이 먼저다", effects: { economy: 5, diplomacy: -7, environment: -4 }, gdp: 0.5,
        result: "공장은 그대로 돌아갑니다. 주요 교역국이 '탄소 국경세'를 예고했습니다." }
    ]
  },
  {
    id: "a_env_005", category: "environment", speaker: "환경부 차관", icon: "🥤",
    title: "일회용 컵 퇴출",
    text: "{title}님, {capital} 하천에서 건진 쓰레기의 절반이 일회용 컵입니다. 카페 사장님들은 '설거지는 누가 하냐'고 반발합니다.",
    choices: [
      { label: "일회용 컵을 전면 금지한다", effects: { environment: 8, approval: -5, economy: -2 },
        result: "카페마다 머그컵이 쌓였습니다. 아르바이트생들의 손이 퉁퉁 불었습니다." },
      { label: "컵 보증금 제도를 만든다", effects: { environment: 4, economy: -3 },
        result: "컵 하나에 300원씩 보증금이 붙었습니다. 컵 줍는 부업이 생겼습니다." },
      { label: "종이 빨대로 타협한다", effects: { environment: 2, approval: -4 },
        result: "'종이 빨대가 눅눅해진다'는 민원이 3만 건 접수됐습니다." }
    ]
  },
  {
    id: "a_env_006", category: "environment", speaker: "환경부 장관", icon: "😷",
    title: "숨 막히는 하늘",
    text: "{title}님, 미세먼지가 3주째 '매우 나쁨'입니다. 학교는 휴교했고 마스크가 품절됐습니다. 이대로면 국토가 회색이 됩니다.",
    when: { environment: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "공장·발전소를 강제로 멈춘다", effects: { environment: 15, economy: -6 }, gdp: -2.0,
        result: "굴뚝 연기가 멈추자 일주일 만에 파란 하늘이 돌아왔습니다. 산업계는 비상입니다." },
      { label: "차량 2부제를 시행한다", effects: { environment: 7, approval: -6 },
        result: "홀짝 번호판 단속이 시작됐습니다. 출근길 버스가 콩나물시루가 됐습니다." },
      { label: "인공강우를 띄운다", effects: { environment: 5, diplomacy: -4, economy: -2 },
        result: "비가 내려 공기가 씻겼습니다. 이웃 나라는 '우리 구름을 훔쳐 갔다'고 항의했습니다." }
    ]
  },
  {
    id: "a_env_007", category: "environment", speaker: "농업부 장관", icon: "🌾",
    title: "석 달째 가뭄",
    text: "{title}님, 석 달째 비가 오지 않습니다. 저수지가 바닥을 드러냈고, 농민들은 공장에 가는 물을 돌려달라고 합니다.",
    tags: ["agriculture"],
    choices: [
      { label: "공업용수를 농업용으로 돌린다", effects: { approval: 6, economy: -6 }, gdp: -0.6,
        result: "논에 물이 들어갔습니다. 공단 몇 곳은 생산 라인을 멈췄습니다." },
      { label: "지하수를 대량으로 판다", effects: { economy: 3, approval: 4, environment: -8 },
        result: "올해 농사는 살렸습니다. 지반 침하 경고가 몇몇 마을에서 나왔습니다." },
      { label: "해외 곡물을 긴급 수입한다", effects: { diplomacy: 4, economy: -5, approval: -2 },
        result: "밥상 물가는 잡았습니다. 농민들은 '우리를 버렸다'며 서운해합니다." }
    ]
  },
  {
    id: "a_env_008", category: "environment", speaker: "홍보수석", icon: "🕊️",
    title: "셀럽 비둘기 '구구'",
    text: "{title}님, 광장의 비둘기 '구구'가 SNS 팔로워 300만을 넘었습니다. 구구가 앉는 가게마다 줄이 서는데, 구청은 비둘기 먹이 금지를 추진 중입니다.",
    choices: [
      { label: "구구를 홍보대사로 임명한다", effects: { approval: 7, diplomacy: 3, environment: -4 },
        result: "구구 굿즈가 10분 만에 매진됐습니다. 광장 비둘기는 세 배로 늘었습니다." },
      { label: "먹이 금지를 강행한다", effects: { environment: 4, approval: -6 },
        result: "'구구를 굶기지 마라' 해시태그가 하루 종일 1위였습니다." },
      { label: "구구의 짝을 찾아준다", effects: { approval: 4, economy: -3 },
        result: "구구 커플의 '결혼식' 생중계가 시청률 31%를 기록했습니다. 예산 출처를 묻는 질의서가 날아왔습니다." }
    ]
  },
  {
    id: "a_env_009", category: "environment", speaker: "교통부 장관", icon: "🚗",
    title: "전기차 보조금이 바닥",
    text: "{title}님, 전기차 보조금 예산이 석 달 만에 바닥났습니다. 주유소 사장님과 엔진 정비공들은 생계를 걱정합니다.",
    choices: [
      { label: "보조금을 두 배로 늘린다", effects: { environment: 8, economy: -4 }, gdp: -0.4,
        result: "전기차 판매가 두 배가 됐습니다. 재정 당국의 한숨도 두 배입니다." },
      { label: "보조금 대신 충전소만 짓는다", effects: { economy: 3, environment: 2, approval: -5 },
        result: "충전소는 늘었는데 차를 살 돈이 없다는 불만이 나옵니다." },
      { label: "내연기관 판매 금지를 선언한다", effects: { environment: 12, diplomacy: 4, economy: -4, approval: -8 }, gdp: -1.0,
        result: "10년 뒤 휘발유차 판매가 금지됩니다. 자동차 노조가 총파업을 예고했습니다." }
    ]
  },
  {
    id: "a_env_010", category: "environment", speaker: "산골 군수", icon: "🚡",
    title: "국립공원에 케이블카",
    text: "{title}님, 한 산골 군이 국립공원에 케이블카와 호텔을 짓게 해달라고 합니다. 이대로면 마을이 사라진다며 군수가 삭발까지 했습니다.",
    choices: [
      { label: "허가한다", effects: { economy: 6, approval: 3, environment: -9 }, gdp: 0.4,
        result: "산 정상까지 10분이면 갑니다. 산양 서식지가 반으로 줄었습니다." },
      { label: "생태관광으로 대신 돕는다", effects: { environment: 3, economy: -3 },
        result: "숲 해설 프로그램이 생겼습니다. 군수는 머리가 자랄 때까지 지켜보겠다고 했습니다." },
      { label: "단호히 불허한다", effects: { environment: 6, approval: -5 },
        result: "산은 지켰습니다. 군청 앞에는 '도시 사람들만 산 보냐'는 현수막이 걸렸습니다." }
    ]
  },
  {
    id: "a_env_011", category: "environment", speaker: "산림청장", icon: "🌳",
    title: "1인 1나무 운동",
    text: "{title}님, 국민 한 사람이 나무 한 그루씩 심는 '1인 1나무' 운동을 제안합니다. 공휴일 하루를 '식목의 날'로 지정하면 됩니다.",
    minTurn: 2, maxTurn: 40,
    choices: [
      { label: "전 국민 식목일을 선포한다", effects: { environment: 9, approval: 3, economy: -5 }, gdp: -0.3,
        setFlags: ["a_tree_campaign"],
        result: "하루 만에 묘목 5천만 그루가 심어졌습니다. 삽 판매량이 역대 최고입니다." },
      { label: "기업에 나무 심기를 의무화한다", effects: { environment: 6, economy: -5 },
        setFlags: ["a_tree_campaign"],
        result: "회사마다 '탄소 숲'을 하나씩 맡았습니다. 신입사원 첫 업무는 삽질입니다." },
      { label: "나무보다 주차장이 급하다", effects: { approval: 3, environment: -4 },
        result: "공원 일부가 주차장이 됐습니다. '콘크리트 대통령'이라는 별명이 붙었습니다." }
    ]
  },
  {
    id: "a_env_012", category: "environment", speaker: "야생동물 관리관", icon: "🐗",
    title: "멧돼지가 백화점에",
    text: "{title}님, 숲이 너무 잘 자라서 멧돼지가 늘었습니다. 어젯밤엔 멧돼지 가족이 {capital} 백화점 식품관에서 고구마를 먹다 붙잡혔습니다.",
    requires: ["a_tree_campaign"], minTurn: 20, weight: 2,
    choices: [
      { label: "포획단을 투입한다", effects: { security: 4, approval: 2, environment: -4 },
        result: "포획단이 도심 순찰을 시작했습니다. 동물단체는 '숲을 키워놓고 잡느냐'고 묻습니다." },
      { label: "생태통로와 울타리를 만든다", effects: { environment: 5, economy: -5 },
        result: "도시 외곽에 긴 울타리가 생겼습니다. 멧돼지들은 일단 숲으로 돌아갔습니다." },
      { label: "멧돼지를 관광 상품으로", effects: { economy: 4, approval: 2, security: -5 }, gdp: 0.2,
        result: "'멧돼지 사파리'가 대박 났습니다. 어제 관광객 한 명이 엉덩이를 들이받혔습니다." }
    ]
  },
  {
    id: "a_env_013", category: "environment", speaker: "기상청장", icon: "🌡️",
    title: "폭염이 일상이 됐습니다",
    text: "{title}님, 올여름 40도를 넘은 날이 25일입니다. 야외 노동자들이 쓰러지고 전력 예비율은 바닥입니다.",
    minTurn: 45,
    choices: [
      { label: "폭염 때 야외 노동을 금지한다", effects: { approval: 6, economy: -6 }, gdp: -0.5,
        result: "한낮 공사장이 멈췄습니다. 건설 공기는 석 달씩 늘어났습니다." },
      { label: "도시 전체에 그늘숲을 만든다", effects: { environment: 8, economy: -4 }, gdp: -0.4,
        result: "도로 위에 나무 터널이 생겼습니다. 도심 기온이 3도 내려갔습니다." },
      { label: "에어컨 전기료를 깎아준다", effects: { approval: 7, environment: -6, economy: -3 },
        result: "집집마다 에어컨이 돌아갑니다. 실외기 열기로 골목은 더 뜨거워졌습니다." }
    ]
  },

  // ===================== 사회 (society) =====================
  {
    id: "a_soc_001", category: "society", speaker: "노동부 장관", icon: "🧠",
    title: "AI가 일자리를 뺏어요",
    text: "{title}님, 콜센터·번역·회계 일자리가 AI로 빠르게 대체되고 있습니다. '사람 쓰는 회사에 혜택을 달라'는 서명이 50만 명입니다.",
    minTurn: 15,
    choices: [
      { label: "AI 도입 속도를 법으로 늦춘다", effects: { approval: 6, economy: -4 }, gdp: -0.8,
        result: "AI 도입 전 '사람 영향 평가'가 의무화됐습니다. 스타트업들은 이웃 나라로 떠납니다." },
      { label: "AI 강국으로 전력 질주한다", effects: { economy: 8, security: 3, approval: -8 }, gdp: 1.5,
        result: "{country}가 AI 특허 순위 상위권에 올랐습니다. 실직자 상담 창구는 북새통입니다." },
      { label: "전 국민 AI 교육을 한다", effects: { approval: 4, economy: -3 },
        result: "70대 할머니가 AI로 웹툰을 그려 화제가 됐습니다. 교육 예산은 빠듯합니다." }
    ]
  },
  {
    id: "a_soc_002", category: "society", speaker: "교육부 장관", icon: "📱",
    title: "교실 휴대폰 금지",
    text: "{title}님, 수업 중 휴대폰 때문에 교실이 무너졌다는 교사들의 호소가 쏟아집니다. 학생들은 '인권 침해'라며 등교 거부를 예고했습니다.",
    choices: [
      { label: "교실에 '폰 감옥'을 둔다", effects: { approval: 5, economy: -3 },
        result: "자물쇠 달린 휴대폰 보관함이 전국 교실에 설치됐습니다. 학생들은 '탈옥' 영상을 찍어 올립니다." },
      { label: "학생 자율에 맡긴다", effects: { economy: 2, approval: -4 },
        result: "학생들은 환호했습니다. 교사 커뮤니티에는 사직서 인증 글이 올라옵니다." }
    ]
  },
  {
    id: "a_soc_003", category: "society", speaker: "정무수석", icon: "✍️",
    title: "퇴진 서명 100만 명",
    text: "{title}님, {title} 퇴진 서명이 100만 명을 넘었습니다. 지지율은 역대 최저이고, 측근들도 눈치를 봅니다.",
    when: { approval: "<25" }, weight: 2,
    choices: [
      { label: "내각을 전원 교체한다", effects: { approval: 10, security: -4, economy: -4 },
        result: "장관 18명이 한꺼번에 바뀌었습니다. 새 장관들은 업무 파악에 정신이 없습니다." },
      { label: "인기 정책 3개를 즉시 발표한다", effects: { approval: 12, economy: -6 }, gdp: -1.0,
        result: "통신비 반값, 대중교통 무료, 공휴일 추가가 발표됐습니다. 재무부는 침묵합니다." },
      { label: "언론 탓을 한다", effects: { security: 3, approval: -5, diplomacy: -4 },
        result: "기자회견은 10분 만에 끝났습니다. 해외 언론은 '언론 자유 후퇴'를 우려했습니다." }
    ]
  },
  {
    id: "a_soc_004", category: "society", speaker: "동물복지 담당관", icon: "🐶",
    title: "반려동물 보유세",
    text: "{title}님, 유기동물이 매년 늘자 반려동물 보유세를 걷자는 안이 나왔습니다. 고양이 집사들의 반발이 특히 거셉니다.",
    choices: [
      { label: "보유세를 도입한다", effects: { economy: 4, approval: -7 },
        result: "세금 고지서가 발송됐습니다. 고양이 사진 피켓이 {capital} 광장을 덮었습니다." },
      { label: "입양 장려금을 준다", effects: { approval: 6, economy: -5 },
        result: "보호소의 개와 고양이가 새 가족을 찾아 떠났습니다. 보호소 직원들이 울었습니다." },
      { label: "반려동물부를 신설한다", effects: { approval: 8, economy: -4, diplomacy: -3 },
        result: "초대 장관이 임명됐습니다. 첫 업무는 장관실 고양이 이름 짓기였습니다. 외신이 크게 웃었습니다." }
    ]
  },
  {
    id: "a_soc_005", category: "society", speaker: "균형발전위원장", icon: "🏛️",
    title: "행정수도를 옮기자",
    text: "{title}님, 인구의 절반이 {capital} 주변에 몰렸고 지방 소도시는 사라지고 있습니다. 행정수도를 지방으로 옮기자는 안이 나왔습니다.",
    minTurn: 4, maxTurn: 40,
    choices: [
      { label: "수도 이전을 결단한다", effects: { approval: 6, economy: -5, environment: -4 }, gdp: -1.0,
        setFlags: ["a_capital_move"],
        result: "{capital} 집값이 휘청였고, 지방에서는 환호성이 터졌습니다." },
      { label: "공공기관만 지방으로 보낸다", effects: { approval: 3, economy: -3 },
        result: "공기업 본사 20곳이 짐을 쌌습니다. 직원들은 주말부부가 됐습니다." },
      { label: "수도권을 더 키운다", effects: { economy: 7, approval: -6, environment: -3 }, gdp: 0.8,
        result: "수도권에 새 산업단지가 들어섭니다. 지방 군수들은 단체로 상경 시위에 나섰습니다." }
    ]
  },
  {
    id: "a_soc_006", category: "society", speaker: "국토부 장관", icon: "🏗️",
    title: "새 행정수도 첫 삽",
    text: "{title}님, 새 행정수도 공사가 시작됐습니다. 그런데 공무원 70%가 '{capital}에서 출퇴근하겠다'며 이사를 거부하고 있습니다.",
    requires: ["a_capital_move"], minTurn: 18, weight: 2,
    choices: [
      { label: "이주 수당을 두둑이 준다", effects: { approval: 4, economy: -6 },
        result: "이삿짐 트럭 행렬이 고속도로를 메웠습니다. 수당 액수를 본 민간인들은 배가 아픕니다." },
      { label: "안 오면 승진을 막는다", effects: { economy: 4, approval: -5 },
        result: "공무원 노조가 반발했지만, 새 수도 아파트는 금세 다 찼습니다." },
      { label: "두 도시를 고속철로 잇는다", effects: { approval: 6, economy: -4, environment: -4 }, gdp: 0.5,
        result: "40분 만에 오가는 고속철이 놓였습니다. 이제 아무도 이사하지 않습니다." }
    ]
  },
  {
    id: "a_soc_007", category: "society", speaker: "국립천문대장", icon: "🛸",
    title: "수상한 우주 신호",
    text: "{title}님, 천문대가 17초마다 반복되는 수상한 신호를 포착했습니다. 다만... 연구실 전자레인지일 가능성이 80%입니다.",
    choices: [
      { label: "외계문명 대응위원회를 만든다", effects: { approval: 5, economy: -3, diplomacy: -3 },
        result: "신호는 전자레인지로 판명됐습니다. 위원회는 '전자레인지 안전위원회'로 이름을 바꿨습니다." },
      { label: "천문대 예산을 깎는다", effects: { economy: 3, approval: -3 },
        result: "신호가 멈췄습니다. 천문대 직원들의 점심이 차가워졌습니다." },
      { label: "세계에 공동 연구를 제안한다", effects: { diplomacy: 6, approval: -4 },
        result: "각국 학자들이 몰려와 다 같이 전자레인지를 확인했습니다. 국민들은 조금 창피해합니다." }
    ]
  },
  {
    id: "a_soc_008", category: "society", speaker: "가족부 장관", icon: "👪",
    title: "청소년 SNS 금지법",
    text: "{title}님, 16세 미만 SNS 사용을 금지하자는 법안이 올라왔습니다. 부모들은 환영하지만, 청소년들은 '우린 투표권도 없는데'라며 분노합니다.",
    choices: [
      { label: "16세 미만 SNS를 금지한다", effects: { approval: 5, economy: -3, diplomacy: -3 },
        result: "해외 플랫폼들이 '과도한 규제'라며 반발했습니다. 놀이터에 아이들이 돌아왔습니다." },
      { label: "하루 2시간만 허용한다", effects: { approval: 3, economy: -2 },
        result: "밤 10시면 청소년 계정이 잠깁니다. 부모 계정으로 몰래 접속하는 꼼수가 유행합니다." },
      { label: "표현의 자유를 지킨다", effects: { diplomacy: 3, approval: -5 },
        result: "국제 인권단체가 환영했습니다. 학부모 단체는 '아이들을 방치했다'고 비판합니다." }
    ]
  },
  {
    id: "a_soc_009", category: "society", speaker: "법무부 장관", icon: "🛂",
    title: "외국인 노동자 50만 명",
    text: "{title}님, 공장과 농촌에 일손이 모자랍니다. 외국인 노동자 50만 명을 받자는 안에 찬반이 크게 갈립니다.",
    choices: [
      { label: "50만 명을 받는다", effects: { economy: 9, diplomacy: 4, approval: -8 }, gdp: 1.2,
        result: "공장 라인이 다시 돌아갑니다. 몇몇 동네에서 '우리 일자리를 뺏는다'는 집회가 열렸습니다." },
      { label: "숙련 인력만 골라 받는다", effects: { economy: 4, approval: -2 }, gdp: 0.4,
        result: "엔지니어와 간호사 위주로 비자가 나갔습니다. 농촌 일손은 여전히 부족합니다." },
      { label: "문을 닫고 자동화로 버틴다", effects: { approval: 4, economy: -6, diplomacy: -3 }, gdp: -0.5,
        result: "로봇 발주가 늘었지만 수확철 과일이 밭에서 썩어갑니다." }
    ]
  },
  {
    id: "a_soc_010", category: "society", speaker: "의회 의장", icon: "🗽",
    title: "동상을 세우자고요?",
    text: "{title}님, 지지율이 하늘을 찌르자 의회에서 {capital} 광장에 {title} 동상을 세우자는 결의안이 나왔습니다. 높이는 30미터입니다.",
    when: { approval: ">75" }, weight: 2,
    choices: [
      { label: "동상을 세운다", effects: { approval: 4, diplomacy: -6, economy: -5 },
        result: "동상이 완성됐습니다. 외신은 '위험한 신호'라고 썼고, 비둘기들은 '최고의 휴식처'라고 여겼습니다." },
      { label: "사양하고 도서관을 짓는다", effects: { approval: 6, economy: -3 },
        result: "'겸손한 지도자'라는 평가가 이어집니다. 동상을 추진한 의원들은 머쓱해졌습니다." },
      { label: "국민 얼굴 모자이크로 바꾼다", effects: { approval: 8, economy: -4, environment: -2 },
        result: "국민 100만 명의 셀카로 만든 벽화가 공개됐습니다. 자기 얼굴 찾기가 국민 놀이가 됐습니다." }
    ]
  },
  {
    id: "a_soc_011", category: "society", speaker: "문화부 장관", icon: "🦝",
    title: "국가 마스코트 투표",
    text: "{title}님, 국가 마스코트 국민 투표 1위가 '배 나온 너구리'입니다. 아무래도 {title}님을 닮았다는 말이 돕니다.",
    choices: [
      { label: "결과를 쿨하게 받아들인다", effects: { approval: 8, diplomacy: -3 },
        result: "너구리 인형이 불티나게 팔립니다. 정상회담에서 상대 정상이 웃음을 참지 못했습니다." },
      { label: "2위 '용맹한 호랑이'로 바꾼다", effects: { security: 3, approval: -6 },
        result: "'투표 조작'이라는 해시태그가 하루 종일 1위였습니다. 군 홍보물은 멋져졌습니다." }
    ]
  },
  {
    id: "a_soc_012", category: "society", speaker: "민원 비서관", icon: "🔊",
    title: "층간소음 전쟁",
    text: "{title}님, 층간소음 민원이 하루 3천 건입니다. 어제는 우퍼 스피커로 윗집에 복수하려던 시민이 엉뚱하게 옆집을 공격해 일이 커졌습니다.",
    choices: [
      { label: "바닥 두께 기준을 강화한다", effects: { approval: 5, economy: -4 }, gdp: -0.2,
        result: "새 아파트 바닥이 두꺼워집니다. 분양가도 같이 두꺼워졌습니다." },
      { label: "층간소음 중재단을 만든다", effects: { approval: 3, security: 2, economy: -3 },
        result: "중재단이 출동해 윗집과 아랫집을 화해시켰습니다. 중재단 연락처가 부적처럼 팔립니다." },
      { label: "국민 슬리퍼를 배포한다", effects: { approval: 4, economy: -3, environment: -2 },
        result: "전 국민에게 '국민 슬리퍼'가 배달됐습니다. 너무 못생겨서 오히려 유행이 됐습니다." }
    ]
  },
  {
    id: "a_soc_013", category: "society", speaker: "비서실장", icon: "📚",
    title: "무엇을 남기시겠습니까",
    text: "{title}님, 임기도 막바지입니다. 참모진이 '{title} 기념관' 건립을 제안했습니다. 역사에 무엇을 남기시겠습니까?",
    minTurn: 75,
    choices: [
      { label: "기념관 대신 도서관 100곳", effects: { approval: 7, economy: -6 },
        result: "전국 작은 마을마다 도서관이 생겼습니다. 기념관 설계도는 서랍 속으로 들어갔습니다." },
      { label: "인기 없는 개혁을 몰아 한다", effects: { economy: 6, diplomacy: 3, approval: -9 }, gdp: 0.8,
        result: "미뤄둔 개혁 법안 5개가 통과됐습니다. 후임자는 고마워할 겁니다. 지금 국민은 아닙니다." },
      { label: "조용히 회고록을 쓴다", effects: { approval: 3, economy: -3 },
        result: "회고록 원고가 출판사 7곳에 팔렸습니다. 그사이 국정 회의 몇 개가 취소됐습니다." }
    ]
  },

  // ===================== 2차 추가분 (전부 공통 사건) =====================

  // ---- 경제 ----
  {
    id: "a_eco_017", category: "economy", speaker: "사이버안보 수석", icon: "💻",
    title: "해커가 은행을 털었습니다",
    text: "{title}님, 해커 조직이 시중은행 전산망을 뚫고 고객 예금 300억 원을 빼냈습니다. 시민들이 ATM 앞에 줄을 서고 있습니다.",
    choices: [
      { label: "사이버 방어청을 신설한다", effects: { security: 8, economy: -3 },
        result: "사이버 방어청이 문을 열었습니다. 첫해 예산이 전투기 두 대 값입니다." },
      { label: "잡힌 해커를 스카우트한다", effects: { security: 5, economy: 4, approval: -6 }, gdp: 0.3,
        result: "체포된 해커가 국가 보안 고문이 됐습니다. 피해자들은 어이가 없다는 반응입니다." },
      { label: "은행에 전액 배상시킨다", effects: { approval: 6, security: -4 },
        result: "예금은 돌아왔습니다. 정작 해커 조직은 아직 잡히지 않았습니다." }
    ]
  },
  {
    id: "a_eco_018", category: "economy", speaker: "해양부 장관", icon: "⚓",
    title: "항구를 무인화하자",
    text: "{title}님, 무인 크레인과 자율주행 트럭으로 항구를 전면 자동화하자는 계획입니다. 물동량은 두 배, 항만 노동자는 절반이 됩니다.",
    minTurn: 30,
    choices: [
      { label: "전면 자동화한다", effects: { economy: 9, approval: -7, security: -2 }, gdp: 1.2,
        result: "항구가 24시간 쉬지 않고 돌아갑니다. 노조는 파업 중이고, 보안팀은 해킹을 걱정합니다." },
      { label: "노동자 재배치와 함께 간다", effects: { economy: 4, approval: -2 }, gdp: 0.5,
        result: "크레인 기사들이 관제실 요원으로 옮겨 갔습니다. 속도는 느려도 잡음은 적습니다." },
      { label: "지금 방식을 지킨다", effects: { approval: 4, economy: -3 },
        result: "항만 노동자들이 환호했습니다. 화물선들은 이웃 나라 항구로 뱃머리를 돌립니다." }
    ]
  },
  {
    id: "a_eco_019", category: "economy", speaker: "과학기술부 장관", icon: "🚀",
    title: "우주 발사장을 유치할까요",
    text: "{title}님, 민간 우주 기업들이 {country} 남쪽 해안에 로켓 발사장을 짓고 싶어 합니다. 군은 이참에 정찰위성을 먼저 쏘자고 합니다.",
    minTurn: 40,
    choices: [
      { label: "민간 발사장을 허가한다", effects: { economy: 8, environment: -5, approval: -2 }, gdp: 1.0,
        result: "로켓이 매달 하늘로 솟습니다. 인근 해변의 거북이 산란지가 사라졌습니다." },
      { label: "군사 위성부터 쏜다", effects: { security: 8, diplomacy: -5, economy: -2 },
        result: "정찰위성이 궤도에 올랐습니다. 이웃 나라가 '군사적 도발'이라며 대사를 불러들였습니다." },
      { label: "우리 해안은 안 된다", effects: { environment: 4, economy: -3 },
        result: "해안은 지켰습니다. 발사장은 이웃 나라 섬에 들어서기로 했습니다." }
    ]
  },
  {
    id: "a_eco_020", category: "economy", speaker: "관세청장", icon: "📦",
    title: "가짜 명품이 쏟아집니다",
    text: "{title}님, 항구로 밀수품과 가짜 명품이 쏟아져 들어옵니다. 단속하면 세수는 늘지만 시장 상인들의 반발이 큽니다.",
    choices: [
      { label: "세관 단속을 대폭 강화한다", effects: { economy: 5, security: 4, approval: -4 }, gdp: 0.4,
        result: "가짜 명품 30만 점이 압수됐습니다. 상인들은 '먹고살 길을 막는다'며 항의합니다." },
      { label: "적당히 눈감아준다", effects: { approval: 4, economy: -2, security: -4 },
        result: "시장은 활기를 찾았습니다. 밀수 조직은 무기까지 들여오기 시작했다는 첩보입니다." },
      { label: "압수품으로 박람회를 연다", effects: { economy: 4, diplomacy: -5 }, gdp: 0.2,
        result: "'세계 가짜 명품 박람회'에 관광객이 몰렸습니다. 해외 브랜드들이 일제히 항의 서한을 보냈습니다." }
    ]
  },
  {
    id: "a_eco_021", category: "economy", speaker: "지역 축제 위원장", icon: "🎃",
    title: "거대 호박 대회 초청",
    text: "{title}님, 올해 '거대 호박 대회' 우승 호박이 800kg입니다. {title}님이 직접 시상해 주시면 지역 경제가 산다고 합니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "직접 내려가 시상한다", effects: { approval: 3, economy: 2, security: -2 },
        result: "호박 위에서 찍은 기념사진이 화제입니다. 경호팀은 호박 뒤에 숨느라 고생했습니다." },
      { label: "축하 영상만 보낸다", effects: { economy: 2, approval: -2 },
        result: "축제는 무사히 끝났습니다. 주민들은 '호박만도 못한 대접'이라며 서운해합니다." }
    ]
  },
  {
    id: "a_eco_022", category: "economy", speaker: "경제부총리", icon: "📈",
    title: "규제 300개를 풀자",
    text: "{title}님, 임기 후반 경제 성적표가 나왔습니다. 성장률은 괜찮지만 규제가 너무 많다는 평가입니다. 규제 300개를 한꺼번에 풀자는 안이 올라왔습니다.",
    minTurn: 60,
    choices: [
      { label: "300개를 한 번에 푼다", effects: { economy: 10, environment: -6, security: -3 }, gdp: 1.5,
        result: "투자가 쏟아졌습니다. 안전 점검과 환경 영향 평가 규정도 함께 사라졌습니다." },
      { label: "신산업 규제만 푼다", effects: { economy: 5, approval: -3 }, gdp: 0.6,
        result: "드론 배달과 원격 의료가 풀렸습니다. 기존 업계는 '형평성'을 따집니다." },
      { label: "규제는 국민 안전이다", effects: { security: 4, economy: -3 },
        result: "규제는 그대로입니다. 경제 단체는 '기업하기 힘든 나라'라는 보고서를 냈습니다." }
    ]
  },

  // ---- 복지 ----
  {
    id: "a_wel_014", category: "welfare", speaker: "복지부 장관", icon: "🦾",
    title: "돌봄 로봇 보급",
    text: "{title}님, 혼자 사는 어르신 댁에 돌봄 로봇을 보급하자는 안입니다. 로봇 회사들은 수출 기회라며 들떠 있습니다.",
    minTurn: 40,
    choices: [
      { label: "전국에 보급한다", effects: { economy: 6, approval: 3, security: -4 }, gdp: 0.6,
        result: "로봇이 약 드실 시간을 알려드립니다. 어제는 해커가 로봇 스피커로 트로트를 틀어 소동이 났습니다." },
      { label: "요양보호사를 늘린다", effects: { approval: 5, economy: -3 },
        result: "사람 손이 닿는 돌봄이 늘었습니다. 인건비 예산은 빠듯해졌습니다." },
      { label: "시범 지역만 한다", effects: { economy: 3, approval: -2 }, gdp: 0.2,
        result: "시범 지역 어르신들이 로봇에게 이름을 붙여주기 시작했습니다." }
    ]
  },
  {
    id: "a_wel_015", category: "welfare", speaker: "고용부 차관", icon: "🏖️",
    title: "실업급여로 해외여행?",
    text: "{title}님, 실업급여를 받으며 해외 휴양지 사진을 SNS에 올린 사람들이 적발됐습니다. 제도를 손보자는 목소리가 큽니다.",
    choices: [
      { label: "부정수급을 전수 조사한다", effects: { economy: 5, approval: -3 },
        result: "부정수급 1만 2천 건이 적발됐습니다. 진짜 실직자들도 서류 지옥에 빠졌습니다." },
      { label: "구직 활동 의무를 강화한다", effects: { economy: 4, approval: -5 }, gdp: 0.3,
        result: "매주 면접 인증이 의무가 됐습니다. 고용센터 대기 줄이 건물 밖까지 이어집니다." },
      { label: "재난 대비 일자리로 잇는다", effects: { security: 4, environment: 2, economy: -3 },
        result: "실업자들이 산불 감시원과 제방 보수 요원으로 투입됐습니다." }
    ]
  },
  {
    id: "a_wel_016", category: "welfare", speaker: "동네 부모 모임 대표", icon: "🛝",
    title: "놀이터 미끄럼틀이 녹슬었어요",
    text: "{title}님, 동네 놀이터 미끄럼틀이 녹슬어 아이가 다칠 뻔했습니다. 비슷한 민원이 전국에서 들어옵니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "전국 놀이터를 점검한다", effects: { security: 3, approval: 2, economy: -3 },
        result: "낡은 놀이기구 2천 개가 교체됐습니다. 아이들은 새 그네를 차지하려 줄을 섭니다." },
      { label: "놀이터 부지를 상가로 바꾼다", effects: { economy: 4, approval: -4 }, gdp: 0.1,
        result: "놀이터 자리에 카페가 들어섰습니다. 아이들은 주차장에서 술래잡기를 합니다." }
    ]
  },
  {
    id: "a_wel_017", category: "welfare", speaker: "도시 시장 협의회", icon: "🏚️",
    title: "역 앞 노숙인 문제",
    text: "{title}님, 대도시 역 앞에 노숙인이 늘면서 상인들의 민원과 안전 사고가 잇따릅니다. 시장들이 정부 대책을 요구합니다.",
    choices: [
      { label: "자립 주택을 제공한다", effects: { approval: 4, security: 3, economy: -4 },
        result: "노숙인 800명이 작은 원룸에 입주했습니다. 역 앞이 한결 조용해졌습니다." },
      { label: "단속으로 내보낸다", effects: { economy: 3, security: 2, approval: -6 },
        result: "역 앞은 깨끗해졌습니다. 노숙인들은 옆 동네 공원으로 옮겨 갔을 뿐입니다." },
      { label: "역 앞을 재개발한다", effects: { economy: 6, approval: -3, environment: -3 }, gdp: 0.5,
        result: "역 앞에 쇼핑몰 공사가 시작됐습니다. 오래된 골목과 가로수가 함께 사라졌습니다." }
    ]
  },
  {
    id: "a_wel_018", category: "welfare", speaker: "노동부 장관", icon: "🧓",
    title: "정년을 70세로?",
    text: "{title}님, 건강한 60대가 넘쳐납니다. 정년을 70세로 늘리자는 안에 청년들은 '그럼 우리 자리는요?'라고 묻습니다.",
    minTurn: 55,
    choices: [
      { label: "정년을 70세로 늘린다", effects: { economy: 7, approval: -5 }, gdp: 0.6,
        result: "숙련 기술자들이 현장에 남았습니다. 청년 구직자들의 한숨은 깊어졌습니다." },
      { label: "시니어 재난 구조대를 만든다", effects: { security: 4, approval: 3, economy: -2 },
        result: "은퇴한 소방관과 군인들이 재난 구조대로 다시 뭉쳤습니다." },
      { label: "정년은 그대로 둔다", effects: { approval: 3, economy: -4 },
        result: "청년들은 안도했습니다. 기업들은 숙련 인력 공백에 머리를 싸맵니다." }
    ]
  },

  // ---- 환경 ----
  {
    id: "a_env_014", category: "environment", speaker: "소방청장", icon: "🔥",
    title: "대형 산불이 번집니다",
    text: "{title}님, 건조한 바람을 타고 동부 산림에 대형 산불이 번지고 있습니다. 진화 헬기가 턱없이 모자랍니다.",
    choices: [
      { label: "군 헬기까지 총동원한다", effects: { environment: 6, security: -5 },
        result: "산불은 사흘 만에 잡혔습니다. 그사이 국경 경계가 느슨해졌다는 보고가 올라왔습니다." },
      { label: "이웃 나라에 헬기를 빌린다", effects: { environment: 5, diplomacy: 3, economy: -3 },
        result: "이웃 나라 헬기가 날아왔습니다. 임대료 청구서도 함께 날아왔습니다." },
      { label: "마을 방어선만 지킨다", effects: { economy: 2, approval: 2, environment: -8 },
        result: "마을은 모두 지켰습니다. 산 하나가 통째로 잿빛이 됐습니다." }
    ]
  },
  {
    id: "a_env_015", category: "environment", speaker: "산업부 차관", icon: "🔋",
    title: "폐배터리가 돈이 된다",
    text: "{title}님, 버려진 전기차 배터리에서 리튬을 뽑는 재활용 단지를 짓자는 제안입니다. 업계에선 '도시 광산'이라 부릅니다.",
    choices: [
      { label: "대규모 재활용 단지를 짓는다", effects: { economy: 7, environment: 3, approval: -4 }, gdp: 0.8,
        result: "폐배터리가 돈이 됐습니다. 단지 주변 주민들은 화재 위험에 불안해합니다." },
      { label: "폐배터리를 해외에 판다", effects: { economy: 5, diplomacy: -4 }, gdp: 0.4,
        result: "수출 실적은 늘었습니다. '가난한 나라에 쓰레기를 떠넘긴다'는 비판 기사가 났습니다." },
      { label: "안전 기준부터 만든다", effects: { security: 3, economy: -2 },
        result: "배터리 보관·운송 안전 기준이 생겼습니다. 업계는 '일단 기다려 보겠다'고 합니다." }
    ]
  },
  {
    id: "a_env_016", category: "environment", speaker: "주민센터 직원", icon: "🌃",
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
    id: "a_env_017", category: "environment", speaker: "국토부 장관", icon: "🌊",
    title: "바닷물이 밀려옵니다",
    text: "{title}님, 해안 도시 침수가 해마다 잦아집니다. 거대 방파제를 쌓을지, 해안 마을을 옮길지 정해야 합니다.",
    minTurn: 50,
    choices: [
      { label: "거대 방파제를 쌓는다", effects: { security: 6, economy: 3, environment: -7 }, gdp: 0.5,
        result: "높이 12미터 방파제가 해안을 감쌉니다. 바다가 보이던 횟집 거리에서는 이제 벽만 보입니다." },
      { label: "해안 마을을 내륙으로 옮긴다", effects: { environment: 5, security: 3, approval: -7 },
        result: "300년 된 어촌이 짐을 쌌습니다. 노인들은 바다 쪽을 보며 눈물을 훔쳤습니다." },
      { label: "갯벌과 습지를 되살린다", effects: { environment: 8, economy: -4 },
        result: "되살아난 습지가 파도를 먹어줍니다. 효과가 나기까지 10년은 걸립니다." }
    ]
  },
  {
    id: "a_env_018", category: "environment", speaker: "자원부 장관", icon: "⛽",
    title: "땅속에서 가스가 나왔다",
    text: "{title}님, 남부 평야 지하에서 대형 천연가스층이 발견됐습니다. 수압 파쇄로 뽑으면 에너지 자립이 가능하지만, 지하수 오염 우려가 있습니다.",
    minTurn: 25,
    choices: [
      { label: "바로 채굴한다", effects: { economy: 12, security: 3, environment: -12 }, gdp: 2.0,
        result: "에너지 수입이 절반으로 줄었습니다. 몇몇 마을 수도꼭지에서 물 대신 불꽃이 튀었습니다." },
      { label: "엄격한 감시 속에 채굴한다", effects: { economy: 6, environment: -5 }, gdp: 0.8,
        result: "환경 감시관이 시추공마다 붙었습니다. 생산량은 절반이지만 수돗물은 멀쩡합니다." },
      { label: "미래 세대에 남겨둔다", effects: { environment: 4, economy: -3 },
        result: "가스전은 봉인됐습니다. '보물을 두고 굶는다'는 비판이 나옵니다." }
    ]
  },
  {
    id: "a_env_019", category: "environment", speaker: "외교부 장관", icon: "🌐",
    title: "기후 정상회의 의장국",
    text: "{title}님, {country}가 세계 기후 정상회의 의장국으로 뽑혔습니다. 의장국답게 과감한 감축 목표를 내놓으라는 압박이 큽니다.",
    minTurn: 70,
    choices: [
      { label: "탄소중립을 10년 앞당긴다", effects: { environment: 10, diplomacy: 6, economy: -5, approval: -5 }, gdp: -0.6,
        result: "각국 정상이 기립박수를 쳤습니다. 국내 제조업계는 '현실을 모른다'고 반발합니다." },
      { label: "녹색 기술 박람회로 만든다", effects: { economy: 7, diplomacy: 3, environment: -3 }, gdp: 0.8,
        result: "녹색 기술 수출 계약이 쏟아졌습니다. 환경단체는 '기후 회의가 장터가 됐다'고 꼬집었습니다." },
      { label: "행사만 조용히 치른다", effects: { economy: 2, diplomacy: -4 },
        result: "회의는 무난하게 끝났습니다. 외신은 '역대 가장 존재감 없는 의장국'이라고 평했습니다." }
    ]
  },

  // ---- 사회 ----
  {
    id: "a_soc_014", category: "society", speaker: "경찰청장", icon: "🚓",
    title: "밤길이 무섭습니다",
    text: "{title}님, 묻지마 범죄가 잇따르면서 시민들이 밤길을 두려워합니다. 경찰 1만 명 증원을 요청드립니다.",
    choices: [
      { label: "경찰 1만 명을 증원한다", effects: { security: 8, approval: 3, economy: -3 },
        result: "골목마다 순찰차가 늘었습니다. 경찰 인건비가 해마다 불어납니다." },
      { label: "CCTV와 AI 순찰을 깐다", effects: { security: 6, economy: 3, approval: -5 }, gdp: 0.3,
        result: "거리마다 눈이 생겼습니다. 사생활 침해 소송이 줄을 잇습니다." },
      { label: "정신건강 상담을 늘린다", effects: { approval: 5, security: -3 },
        result: "상담센터 예약이 꽉 찼습니다. 당장 순찰이 늘지 않아 불안하다는 목소리도 있습니다." }
    ]
  },
  {
    id: "a_soc_015", category: "society", speaker: "행정안전부 직원", icon: "📮",
    title: "동네 이름을 바꿔주세요",
    text: "{title}님, '똥골마을' 주민들이 동네 이름을 바꿔달라고 청원했습니다. 그런데 관광객들은 바로 그 이름 때문에 찾아온답니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "새 이름을 지어준다", effects: { approval: 3, economy: -2 },
        result: "'햇살마을'로 이름이 바뀌었습니다. 표지판 사진을 찍으러 오던 관광객이 끊겼습니다." },
      { label: "이름을 관광 브랜드로 키운다", effects: { economy: 4, approval: -3 }, gdp: 0.1,
        result: "'똥골 빵'이 불티나게 팔립니다. 주민들은 택배 주소를 쓸 때마다 한숨을 쉽니다." }
    ]
  },
  {
    id: "a_soc_016", category: "society", speaker: "경찰청 수사국장", icon: "☎️",
    title: "보이스피싱 조직 소탕",
    text: "{title}님, 해외 콜센터에 본거지를 둔 보이스피싱 조직이 하루 10억 원씩 털어갑니다. 피해자는 대부분 어르신입니다.",
    minTurn: 10,
    choices: [
      { label: "해외 합동 소탕 작전을 편다", effects: { security: 7, diplomacy: 2, economy: -3 },
        result: "국경을 넘은 작전으로 조직원 200명이 붙잡혔습니다. 작전 비용이 만만치 않았습니다." },
      { label: "범죄 계좌를 몰수한다", effects: { economy: 6, security: 3, diplomacy: -4 }, gdp: 0.2,
        result: "조직 계좌 1,200억 원이 동결됐습니다. 계좌가 있던 이웃 나라는 '주권 침해'라며 항의했습니다." },
      { label: "어르신 금융 교육을 한다", effects: { approval: 3, security: 2, economy: -2 },
        result: "'모르는 번호는 끊는다' 구호가 경로당마다 붙었습니다." }
    ]
  },
  {
    id: "a_soc_017", category: "society", speaker: "문화부 장관", icon: "🎮",
    title: "e스포츠 세계 제패",
    text: "{title}님, {country} 대표팀이 세계 e스포츠 대회에서 우승했습니다. 이참에 게임 산업을 국가 전략 산업으로 키우자는 제안입니다.",
    minTurn: 45,
    choices: [
      { label: "국가 전략 산업으로 지정한다", effects: { economy: 8, approval: -4 }, gdp: 0.8,
        result: "게임 회사에 투자가 몰렸습니다. 학부모 단체는 '공부는 언제 하냐'고 항의합니다." },
      { label: "우승팀 카퍼레이드를 한다", effects: { approval: 5, economy: -2 },
        result: "도심 퍼레이드에 30만 명이 몰렸습니다. 다음 날 출근길은 쓰레기 산이었습니다." },
      { label: "선수들을 사이버 요원으로", effects: { security: 5, approval: -4 },
        result: "프로게이머들이 사이버사령부에 특채됐습니다. 팬들은 '우리 선수를 돌려달라'고 외칩니다." }
    ]
  },
  {
    id: "a_soc_018", category: "society", speaker: "연설비서관", icon: "🎤",
    title: "마지막 국정연설",
    text: "{title}님, 마지막 국정연설이 다가옵니다. 무엇을 가장 강조하시겠습니까? 국민들이 TV 앞에 모일 겁니다.",
    minTurn: 80,
    choices: [
      { label: "경제 성과를 자랑한다", effects: { economy: 4, approval: -3 }, gdp: 0.3,
        result: "투자자들은 고개를 끄덕였고, 서민들은 '내 지갑은 아니다'라며 채널을 돌렸습니다." },
      { label: "재난 대비 10년 계획을 발표한다", effects: { security: 5, environment: 3, economy: -3 },
        result: "제방·대피소·조기경보망을 담은 계획이 발표됐습니다. 후임 정부의 숙제가 됐습니다." },
      { label: "국민에게 감사 인사만 한다", effects: { approval: 5, diplomacy: -3 },
        result: "짧고 진심 어린 연설에 시청자들이 울었습니다. 외교 성과를 기대한 외신은 실망했습니다." }
    ]
  }

]);
