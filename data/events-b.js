// 사건 작가 B — 안보·외교·정치·재난·나라별 사건
// 형식: SPEC.md 5-3. id 접두사 "b_", 체인 플래그 접두사 "b_".
window.EVENTS = (window.EVENTS || []).concat([

  // ===================== 안보 (security) =====================
  {
    id: "b_sec_001", category: "security", speaker: "국방부 장관", icon: "🎖️",
    title: "장갑차 300대 수출 계약",
    text: "{title}님, 내전 중인 먼 나라 정부가 우리 장갑차 300대를 사겠다고 합니다. 방산업계는 단군 이래 최대 계약이라며 들떠 있습니다.",
    choices: [
      { label: "계약서에 서명한다", effects: { economy: 8, diplomacy: -6 }, gdp: 1.2,
        result: "방산 수출 신기록. 인권단체들은 '피 묻은 계약'이라며 반발합니다.", setFlags: ["b_arms_deal"] },
      { label: "인도적 장비만 판다", effects: { economy: 3, diplomacy: 2, approval: -2 },
        result: "구급차와 정찰 드론만 수출. 업계는 '반쪽 계약'이라며 아쉬워합니다." },
      { label: "분쟁국 수출을 거절한다", effects: { diplomacy: 5, security: -2, economy: -2 },
        result: "국제사회는 박수를 보냈지만, 방산업체 주가는 하한가를 쳤습니다." }
    ]
  },
  {
    id: "b_sec_002", category: "security", speaker: "국가정보원장", icon: "🕵️",
    title: "간첩을 잡았습니다",
    text: "{title}님, 국방연구소 연구원으로 위장한 외국 정보요원을 체포했습니다. 어느 나라 소속인지는 짐작이 가지만 증거는 아직 반쯤입니다.",
    choices: [
      { label: "공개 기소한다", effects: { security: 6, approval: 4, diplomacy: -7 },
        result: "'간첩 검거' 속보에 여론은 환호, 상대국은 대사를 불러들였습니다.", setFlags: ["b_spy_caught"] },
      { label: "조용히 추방한다", effects: { diplomacy: 3, security: -3, approval: -2 },
        result: "외교 마찰은 피했지만 '솜방망이 처리'라는 비판이 나옵니다." },
      { label: "이중간첩으로 역이용한다", effects: { security: 8, approval: -2, diplomacy: -3 },
        result: "그는 오늘부터 우리 편입니다. 아마도요.", setFlags: ["b_double_agent"] }
    ]
  },
  {
    id: "b_sec_003", category: "security", speaker: "합참의장", icon: "🪖",
    title: "열병식을 하고 싶습니다",
    text: "{title}님, 국군의 날에 {capital} 도심을 탱크 200대로 가득 채우는 열병식을 열고 싶습니다. 장군들이 이번 행사를 위해 군화를 석 달째 닦고 있습니다.",
    choices: [
      { label: "성대하게 연다", effects: { security: 6, approval: 3, economy: -3, environment: -3 },
        result: "하늘엔 전투기, 땅엔 탱크. 장군들은 감격의 눈물을 흘렸습니다.", setFlags: ["b_parade"] },
      { label: "드론 쇼로 대신한다", effects: { approval: 4, environment: 2, security: -3 },
        result: "드론 1만 대가 밤하늘에 국기를 그렸습니다. 장군들은 시무룩합니다." },
      { label: "예산 낭비라며 취소한다", effects: { economy: 3, security: -5 },
        result: "합참의장이 회의 내내 한마디도 하지 않았다고 합니다." }
    ]
  },
  {
    id: "b_sec_004", category: "security", speaker: "수도 시장", icon: "🏙️",
    title: "탱크가 도로를 부쉈습니다",
    text: "{title}님, 지난 열병식 때 지나간 탱크 때문에 {capital} 중심가 도로가 전부 깨졌습니다. 시민들은 출근길마다 '탱크 자국'을 밟고 다닙니다.",
    requires: ["b_parade"], minTurn: 3, weight: 2,
    choices: [
      { label: "국방 예산으로 보수한다", effects: { approval: 4, security: -4 },
        result: "도로는 매끈해졌고, 전투기 부품 구매는 내년으로 밀렸습니다." },
      { label: "시 예산으로 메우게 한다", effects: { security: 2, approval: -5 },
        result: "시장은 '열병식은 대통령이 하고 청구서는 시민이 받느냐'고 반발했습니다." },
      { label: "장군에게 삽을 들게 한다", effects: { approval: 7, security: -5 },
        result: "합참의장이 직접 아스팔트를 까는 사진이 올해의 짤로 선정됐습니다." }
    ]
  },
  {
    id: "b_sec_005", category: "security", speaker: "사이버안보비서관", icon: "💻",
    title: "전력망이 해킹당했습니다",
    text: "{title}님, 정체불명 해커가 전력 관제 시스템을 장악하고 몸값을 요구합니다. 이대로면 오늘 밤 {capital}가 정전됩니다.",
    choices: [
      { label: "망을 끊고 수동 운영한다", effects: { security: 5, economy: -4 }, gdp: -0.8,
        result: "직원들이 손으로 스위치를 돌리며 버텼습니다. 공장 가동률은 반토막." },
      { label: "몰래 몸값을 낸다", effects: { economy: 3, security: -7, approval: -3 },
        result: "불은 들어왔지만, 해커들 사이에 '잘 내주는 나라'로 소문이 났습니다." },
      { label: "화이트해커를 총동원한다", effects: { security: 4, approval: 2, diplomacy: -3 },
        result: "밤샘 끝에 시스템을 되찾았습니다. 대학생 해커가 일약 국민 영웅이 됐습니다." }
    ]
  },
  {
    id: "b_sec_006", category: "security", speaker: "국방부 장관", icon: "🎖️",
    title: "병역 제도를 바꿀까요",
    text: "{title}님, 입대 인원이 매년 줄고 있습니다. 모병제로 갈지, 복무 기간을 늘릴지 결정해 주셔야 합니다.",
    choices: [
      { label: "모병제로 전환한다", effects: { approval: 8, security: -8 },
        result: "청년층은 환호했지만, 첫해 지원자는 목표의 60%에 그쳤습니다." },
      { label: "복무 기간을 늘린다", effects: { security: 8, approval: -9 },
        result: "병력은 채웠지만 입영 대상자들의 분노가 SNS를 뒤덮었습니다." },
      { label: "현행 유지하고 처우를 높인다", effects: { approval: 3, security: 2, economy: -4 },
        result: "병사 월급이 크게 올랐습니다. 국방 예산표에 빨간 줄이 늘었습니다." }
    ]
  },
  {
    id: "b_sec_007", category: "security", speaker: "국가정보원장", icon: "🕵️",
    title: "이중간첩이 삼중간첩이었습니다",
    text: "{title}님, 우리가 역이용하던 그 요원이 사실 제3국에도 정보를 팔고 있었습니다. 지금 우리 쪽 정보가 어디까지 샜는지 모릅니다.",
    requires: ["b_double_agent"], minTurn: 6, weight: 2,
    choices: [
      { label: "즉시 체포한다", effects: { security: 5, diplomacy: -4 },
        result: "체포 순간 그는 '다들 너무 진지하다'고 말했다고 합니다.", clearFlags: ["b_double_agent"] },
      { label: "사중간첩으로 만든다", effects: { security: 6, approval: -5 },
        result: "국회 청문회에서 의원들이 간첩 관계도를 그리다 화이트보드가 모자랐습니다." },
      { label: "모든 암호를 새로 바꾼다", effects: { security: 3, approval: -3 },
        result: "공무원 50만 명이 비밀번호를 바꿨고, 절반은 벌써 잊어버렸습니다." }
    ]
  },
  {
    id: "b_sec_008", category: "security", speaker: "합참의장", icon: "🪖",
    title: "방어선이 무너지고 있습니다",
    text: "{title}님, 장비는 낡았고 탈영병은 늘었습니다. 북쪽 국경 너머 무장세력이 사흘째 국경을 넘나들고 있습니다. 결단이 필요합니다.",
    when: { security: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "긴급 국방 예산을 푼다", effects: { security: 15, economy: -8 }, gdp: -1,
        result: "추경 편성 사흘 만에 새 장비가 전방에 도착했습니다." },
      { label: "동맹군 주둔을 요청한다", effects: { security: 12, diplomacy: 3, approval: -7 },
        result: "외국군 병력이 도착했습니다. '주권은 어디 갔냐'는 시위가 열렸습니다." },
      { label: "예비군을 총동원한다", effects: { security: 10, approval: -6, economy: -2 }, gdp: -0.6,
        result: "회사원들이 군복을 꺼내 입고 전방으로 향했습니다. 사무실이 텅 비었습니다." }
    ]
  },
  {
    id: "b_sec_009", category: "security", speaker: "경호처장", icon: "🕶️",
    title: "장군들의 수상한 모임",
    text: "{title}님, 요즘 군 수뇌부가 밤마다 따로 모인다는 첩보입니다. 군의 힘이 너무 커졌다는 말이 군 안팎에서 나옵니다. 쿠데타 소문까지 돕니다.",
    when: { security: ">80" }, weight: 2,
    choices: [
      { label: "군 수뇌부를 전격 교체한다", effects: { security: -10, approval: 5, diplomacy: 3 },
        result: "별 12개가 하루 만에 사라졌습니다. 군은 조용해졌지만 사기도 떨어졌습니다." },
      { label: "국방장관을 민간인으로 바꾼다", effects: { security: -6, approval: 6 },
        result: "문민 통제가 강화됐습니다. 장군들은 새 장관의 군사 용어 실수를 세고 있습니다." },
      { label: "모른 척 넘어간다", effects: { security: 4, approval: -8, diplomacy: -3 },
        result: "외신은 {country}를 '장군들이 진짜 주인인 나라'라고 보도했습니다." }
    ]
  },
  {
    id: "b_sec_010", category: "security", speaker: "해양경찰청장", icon: "⚓",
    title: "불법 조업 어선단 출몰",
    text: "{title}님, 외국 어선 수백 척이 우리 바다에서 싹쓸이 조업을 하고 있습니다. 어민들은 해경이 뭐 하냐고 분통을 터뜨립니다.",
    choices: [
      { label: "전부 나포한다", effects: { security: 5, approval: 4, diplomacy: -6 },
        result: "어선 40척을 나포했습니다. 이웃 나라는 '과잉 대응'이라며 항의했습니다." },
      { label: "경고 방송만 한다", effects: { diplomacy: 3, approval: -5 },
        result: "어선들은 경고 방송을 배경음악 삼아 조업을 계속했습니다." },
      { label: "공동 어업 협정을 맺는다", effects: { diplomacy: 5, approval: -4, environment: 2 },
        result: "조업 구역을 나눴습니다. 어민들은 '바다를 반 내줬다'며 불만입니다." }
    ]
  },
  {
    id: "b_sec_011", category: "security", speaker: "경찰청장", icon: "👮",
    title: "AI 감시 카메라 도입",
    text: "{title}님, 얼굴을 자동 인식하는 AI 카메라로 범죄를 30% 줄일 수 있습니다. 다만 국민 한 명 한 명의 동선이 다 기록됩니다.",
    choices: [
      { label: "전국에 설치한다", effects: { security: 7, approval: -7 },
        result: "범죄율은 떨어졌고, 마스크와 선글라스 판매량은 치솟았습니다." },
      { label: "범죄 다발 지역에만 둔다", effects: { security: 3, approval: -2 },
        result: "시범 지역에서 소매치기가 사라졌습니다. 옆 동네로 옮겨갔다는 말도 있습니다." },
      { label: "도입하지 않는다", effects: { approval: 3, security: -3 },
        result: "시민단체는 환영했고, 경찰은 '손발이 묶였다'며 아쉬워했습니다." }
    ]
  },
  {
    id: "b_sec_012", category: "security", speaker: "천문연구원장", icon: "📡",
    title: "외계 신호가 잡혔습니다",
    text: "{title}님, 전파망원경에 규칙적인 신호가 잡혔습니다. 자연 현상으로는 설명이 안 됩니다. 정말로, 누군가 우리를 부르고 있습니다.",
    choices: [
      { label: "국민 공모로 답장을 쓴다", effects: { approval: 8, security: -5 },
        result: "응모작 1위는 '안녕하세요, 맛집 추천해 드릴까요?'였습니다. 그대로 송신했습니다.", setFlags: ["b_alien_reply"] },
      { label: "일급 기밀로 묻어둔다", effects: { security: 4, approval: -4 },
        result: "기밀은 지켰지만, 인터넷에는 '정부가 외계인을 숨긴다' 음모론이 폭발했습니다." },
      { label: "국제 공동 연구로 넘긴다", effects: { diplomacy: 5, approval: -2 },
        result: "세계 과학자들이 몰려왔습니다. 국민들은 '우리 신호인데'라며 섭섭해합니다." }
    ]
  },

  // ===================== 외교 (diplomacy) =====================
  {
    id: "b_dip_001", category: "diplomacy", speaker: "외교부 장관", icon: "🌐",
    title: "우리 무기가 분쟁 현장에",
    text: "{title}님, 국제 인권단체 보고서에 민간인 피해 현장 사진이 실렸습니다. 사진 속 장갑차에 우리 회사 로고가 선명합니다.",
    requires: ["b_arms_deal"], minTurn: 8, weight: 3,
    choices: [
      { label: "사과하고 수출을 끊는다", effects: { diplomacy: 8, economy: -5 }, gdp: -0.5,
        result: "{country} 정부가 공식 사과했습니다. 방산업계는 위약금 폭탄을 맞았습니다.", clearFlags: ["b_arms_deal"] },
      { label: "계약은 계약이라 버틴다", effects: { economy: 4, diplomacy: -10, approval: -3 },
        result: "국제회의에서 {country} 대표단 자리 옆이 텅 비었습니다." },
      { label: "진상 조사단을 보낸다", effects: { diplomacy: 3, approval: -3 },
        result: "조사단이 출국했습니다. '시간 끌기'라는 비판과 '신중하다'는 평이 엇갈립니다." }
    ]
  },
  {
    id: "b_dip_002", category: "diplomacy", speaker: "국가정보원장", icon: "🕵️",
    title: "포로 교환 제안",
    text: "{title}님, 지난번 잡은 간첩의 나라에서 연락이 왔습니다. 자기들이 억류 중인 우리 기자 두 명과 그 간첩을 맞바꾸자고 합니다.",
    requires: ["b_spy_caught"], minTurn: 5, weight: 3,
    choices: [
      { label: "교환에 응한다", effects: { approval: 7, diplomacy: 4, security: -5 },
        result: "국경 다리 위에서 교환이 이뤄졌습니다. 기자들은 무사히 가족 품에 안겼습니다.", clearFlags: ["b_spy_caught"] },
      { label: "간첩은 못 내준다", effects: { security: 4, approval: -6 },
        result: "원칙은 지켰지만, 기자들의 가족이 대통령 관저 앞에서 1인 시위를 시작했습니다." }
    ]
  },
  {
    id: "b_dip_003", category: "diplomacy", speaker: "외교부 의전장", icon: "🐼",
    title: "판다를 빌려준답니다",
    text: "{title}님, 강대국 A가 우호의 상징으로 판다 한 쌍을 빌려주겠답니다. 귀엽긴 한데, 대여료와 대나무 값이 만만치 않습니다.",
    choices: [
      { label: "감사히 받는다", effects: { diplomacy: 6, approval: 5, economy: -3, environment: -2 },
        result: "판다 입국 생중계 시청률 40%. 동물원 앞 줄이 2km입니다.", setFlags: ["b_panda"] },
      { label: "정중히 사양한다", effects: { economy: 2, diplomacy: -5 },
        result: "강대국 A 외교부는 '매우 유감'이라는 짧은 논평을 냈습니다." }
    ]
  },
  {
    id: "b_dip_004", category: "diplomacy", speaker: "동물원장", icon: "🐼",
    title: "판다가 외교 사고를 쳤습니다",
    text: "{title}님, 큰일입니다. 기념 촬영 중에 판다가 강대국 A 대사의 바지를 물어뜯었습니다. 그것도 생중계로요.",
    requires: ["b_panda"], minTurn: 4, weight: 3,
    choices: [
      { label: "판다 대신 공식 사과한다", effects: { diplomacy: 3, approval: -4 },
        result: "사과문이 나가자 '판다는 잘못 없다' 서명운동에 30만 명이 몰렸습니다." },
      { label: "그 장면으로 굿즈를 판다", effects: { economy: 5, approval: 3, diplomacy: -5 },
        result: "'바지 문 판다' 인형이 품절됐습니다. 대사는 아직 화가 덜 풀렸습니다." },
      { label: "대사에게 새 바지를 선물한다", effects: { diplomacy: 4, approval: -3 },
        result: "명품 바지 영수증이 공개돼 '바지 외교'라는 말이 유행합니다." }
    ]
  },
  {
    id: "b_dip_005", category: "diplomacy", speaker: "외교부 장관", icon: "🌐",
    title: "두 강대국의 줄 세우기",
    text: "{title}님, 강대국 A와 강대국 B가 각자 만든 경제 블록에 가입하라고 동시에 압박합니다. 한쪽을 고르면 다른 쪽이 등을 돌릴 겁니다.",
    choices: [
      { label: "강대국 A 블록에 들어간다", effects: { economy: 6, security: 3, diplomacy: -5 }, gdp: 0.8,
        result: "A와의 교역은 늘었고, B는 우리 농산물 수입을 갑자기 '검역' 중입니다." },
      { label: "강대국 B 블록에 들어간다", effects: { economy: 5, diplomacy: 2, security: -6 }, gdp: 0.6,
        result: "B의 투자가 쏟아졌습니다. A의 군사 협력은 '재검토'에 들어갔습니다." },
      { label: "줄타기 외교를 계속한다", effects: { diplomacy: 4, economy: -3, security: -2 },
        result: "양쪽 모두에게 미움도 사랑도 못 받는 상태가 이어집니다." }
    ]
  },
  {
    id: "b_dip_006", category: "diplomacy", speaker: "외교부 장관", icon: "🌐",
    title: "국제 사회에서 고립됐습니다",
    text: "{title}님, 각국이 대사를 불러들이고 있고 제재 결의안이 표결을 앞두고 있습니다. 이대로면 {country}는 섬이 됩니다.",
    when: { diplomacy: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "특사단을 총파견한다", effects: { diplomacy: 12, economy: -4, approval: -3 },
        result: "특사단이 20개국을 돌며 고개를 숙였습니다. 결의안 표결이 연기됐습니다." },
      { label: "국제 요구를 모두 받아들인다", effects: { diplomacy: 15, approval: -10, security: -3 },
        result: "제재는 피했지만 '굴욕 외교' 현수막이 {capital} 광장을 덮었습니다." },
      { label: "국제 원조를 크게 늘린다", effects: { diplomacy: 10, economy: -6 }, gdp: -0.8,
        result: "{country}의 백신과 쌀이 세계 곳곳에 도착했습니다. 분위기가 조금 풀렸습니다." }
    ]
  },
  {
    id: "b_dip_007", category: "diplomacy", speaker: "국제기구 특사", icon: "🕊️",
    title: "평화 회담을 중재해 주세요",
    text: "{title}님, {country}의 외교력이 세계 최고 수준이라는 평가입니다. 10년째 싸우는 두 나라가 {capital}에서라면 만나겠다고 합니다.",
    when: { diplomacy: ">80" }, minTurn: 6, weight: 2,
    choices: [
      { label: "우리 수도에서 회담을 연다", effects: { diplomacy: 7, approval: 4, economy: 2, security: -5, environment: -2 },
        result: "세계 언론이 {capital}로 몰려들었습니다. 경호 인력은 사흘째 퇴근을 못 했습니다.", setFlags: ["b_peace_summit"] },
      { label: "정중히 사양한다", effects: { economy: 2, diplomacy: -5 },
        result: "회담은 다른 나라로 갔습니다. '평화의 도시' 타이틀도 함께." }
    ]
  },
  {
    id: "b_dip_008", category: "diplomacy", speaker: "외교부 장관", icon: "🌐",
    title: "회담이 의자 때문에 멈췄습니다",
    text: "{title}님, 평화 회담이 사흘째 열리지 못하고 있습니다. 양측 대표가 상대방 의자가 3cm 더 높다며 입장을 거부하고 있습니다.",
    requires: ["b_peace_summit"], minTurn: 10, weight: 3,
    choices: [
      { label: "똑같은 의자를 새로 맞춘다", effects: { diplomacy: 6, economy: -2 },
        result: "장인이 밤새 만든 쌍둥이 의자 덕에 회담이 재개됐습니다. 의자는 박물관에 갑니다.", clearFlags: ["b_peace_summit"] },
      { label: "둘 다 바닥에 앉힌다", effects: { diplomacy: 8, approval: -3 },
        result: "방석 회담이 성사됐습니다. '대통령이 가구점 사장이냐'는 야유도 나왔습니다.", clearFlags: ["b_peace_summit"] },
      { label: "결렬을 선언한다", effects: { diplomacy: -8, economy: 2 },
        result: "두 대표는 각자 높은 의자를 들고 귀국했습니다.", clearFlags: ["b_peace_summit"] }
    ]
  },
  {
    id: "b_dip_009", category: "diplomacy", speaker: "외교부 장관", icon: "🌐",
    title: "먼 나라의 대지진",
    text: "{title}님, 지구 반대편 나라에 대지진이 났습니다. 사망자가 수만 명이고, 그 나라가 {country}에 구호를 요청했습니다.",
    choices: [
      { label: "대규모 구호대를 보낸다", effects: { diplomacy: 8, economy: -3, security: -2 },
        result: "{country} 구조견 '복실이'가 생존자 12명을 찾아내 세계적 스타가 됐습니다." },
      { label: "성금만 보낸다", effects: { diplomacy: 2, economy: -1, approval: -3 },
        result: "'통장 외교'라는 비아냥과 '현실적'이라는 평가가 갈립니다." },
      { label: "국내 사정상 거절한다", effects: { economy: 3, diplomacy: -6 },
        result: "피해국 언론은 {country}를 '도움이 필요할 때 사라진 친구'라 불렀습니다." }
    ]
  },
  {
    id: "b_dip_010", category: "diplomacy", speaker: "천문연구원장", icon: "📡",
    title: "외계에서 답장이 왔습니다",
    text: "{title}님, 놀라지 마십시오. 외계에서 답장이 왔습니다. 우리가 보낸 메시지를 맞춤법만 빨간 줄로 고쳐서 그대로 돌려보냈습니다.",
    requires: ["b_alien_reply"], minTurn: 15, weight: 3,
    choices: [
      { label: "전 세계에 공개한다", effects: { approval: 6, diplomacy: 4, security: -5 },
        result: "인류 최초의 외계 교신은 '첨삭'이었습니다. 세계가 웃고, 국방부는 긴장합니다." },
      { label: "국어 교육 예산을 늘린다", effects: { approval: 4, economy: -3 },
        result: "'외계인에게 부끄럽지 않은 맞춤법' 캠페인이 전국 학교에서 시작됐습니다." },
      { label: "답장의 답장을 보낸다", effects: { approval: 5, economy: 3, security: -7 },
        result: "우주 관광 굿즈가 불티나게 팔립니다. 천문대 앞에 텐트촌이 생겼습니다." }
    ]
  },
  {
    id: "b_dip_011", category: "diplomacy", speaker: "영사국장", icon: "🛂",
    title: "자국민이 해외에서 억류",
    text: "{title}님, 이웃 나라 공항에서 {country} 관광객 5명이 '반입 금지 기념품' 소지로 붙잡혔습니다. 기념품은 말린 오징어였습니다.",
    choices: [
      { label: "정부 전용기를 보낸다", effects: { approval: 6, diplomacy: -6 },
        result: "관광객들이 전용기로 귀국했습니다. 이웃 나라는 '내정 간섭'이라며 불쾌해합니다." },
      { label: "조용한 외교로 푼다", effects: { diplomacy: 4, approval: -4 },
        result: "2주 만에 석방됐습니다. 오징어는 끝내 돌려받지 못했습니다." }
    ]
  },
  {
    id: "b_dip_012", category: "diplomacy", speaker: "의전비서관", icon: "🍽️",
    title: "정상회의 의장국이 됐습니다",
    text: "{title}님, 내년 세계 정상회의가 {capital}에서 열립니다. 30개국 정상을 어떻게 대접할지 정해 주십시오.",
    minTurn: 10, maxTurn: 80,
    choices: [
      { label: "최고급으로 대접한다", effects: { diplomacy: 8, economy: -3, environment: -4 },
        result: "만찬 메뉴가 각국 1면에 실렸습니다. 청구서는 아직 아무도 안 봤습니다." },
      { label: "검소한 친환경 회의로 연다", effects: { diplomacy: 4, environment: 4, approval: -3 },
        result: "재활용 종이 명패와 채식 만찬. '초라하다'와 '세련됐다'는 평이 반반입니다." },
      { label: "온라인으로 진행한다", effects: { economy: 3, diplomacy: -6 },
        result: "한 정상이 음소거를 못 풀어 10분간 혼자 연설했습니다." }
    ]
  },

  // ===================== 정치 (politics) =====================
  {
    id: "b_pol_001", category: "politics", speaker: "비서실장", icon: "📋",
    title: "장관 자녀 입시 비리",
    text: "{title}님, 교육부 장관 자녀가 가짜 봉사활동 서류로 명문대에 들어갔다는 의혹이 터졌습니다. 하필 장관이 '공정 입시'를 내건 사람입니다.",
    choices: [
      { label: "즉시 경질한다", effects: { approval: 6, economy: -2 },
        result: "장관이 하루 만에 물러났습니다. 교육 개혁안은 원점으로 돌아갔습니다." },
      { label: "끝까지 감싼다", effects: { approval: -9, economy: 2 },
        result: "개혁은 이어지지만, 지지율 그래프가 절벽처럼 꺾였습니다." },
      { label: "독립 특검에 맡긴다", effects: { approval: 3, economy: -2 },
        result: "특검이 출범했습니다. 결과는 석 달 뒤, 그때까지 매일 뉴스가 나옵니다." }
    ]
  },
  {
    id: "b_pol_002", category: "politics", speaker: "홍보수석", icon: "📰",
    title: "가짜뉴스 처벌법",
    text: "{title}님, 정부를 겨냥한 가짜뉴스가 넘쳐납니다. 여당이 허위 보도에 최대 5배 배상을 물리는 법안을 냈는데, 언론계는 '입틀막 법'이라 부릅니다.",
    choices: [
      { label: "법안을 통과시킨다", effects: { security: 4, approval: -3, diplomacy: -5 },
        result: "가짜뉴스는 줄었습니다. 진짜 뉴스도 같이 줄었습니다.", setFlags: ["b_press_law"] },
      { label: "거부권을 행사한다", effects: { diplomacy: 4, approval: 3, security: -3 },
        result: "언론단체가 감사 성명을 냈습니다. 여당 의원들은 표정이 굳었습니다." },
      { label: "팩트체크 기관만 지원한다", effects: { approval: 2, economy: -2 },
        result: "독립 팩트체크 센터가 문을 열었습니다. 첫 검증 대상은 정부 발표였습니다." }
    ]
  },
  {
    id: "b_pol_003", category: "politics", speaker: "외교부 장관", icon: "🌐",
    title: "언론자유지수 최하위권",
    text: "{title}님, 국제 언론자유지수가 발표됐는데 {country}가 지난해보다 40계단 떨어졌습니다. 외신 기자단은 지국 철수를 검토 중입니다.",
    requires: ["b_press_law"], minTurn: 8, weight: 3,
    choices: [
      { label: "그 법을 폐지한다", effects: { diplomacy: 7, approval: 3, security: -4 },
        result: "법 폐지 후 외신 지국들이 짐을 다시 풀었습니다.", clearFlags: ["b_press_law"] },
      { label: "순위가 엉터리라 반박한다", effects: { security: 2, diplomacy: -8 },
        result: "정부 반박문 자체가 해외 토픽 기사가 됐습니다." }
    ]
  },
  {
    id: "b_pol_004", category: "politics", speaker: "여당 원내대표", icon: "🏛️",
    title: "임기 연장 개헌안",
    text: "{title}님, 여당이 대통령 임기를 5년에서 8년으로 늘리는 개헌안을 준비했습니다. '{title}님 같은 분은 오래 하셔야 한다'는 게 명분입니다.",
    minTurn: 35, maxTurn: 75,
    choices: [
      { label: "개헌을 밀어붙인다", effects: { security: 5, approval: -12, diplomacy: -6 },
        result: "개헌안이 국회를 통과했습니다. 그날 밤 {capital} 광장에 사람들이 모이기 시작했습니다.", setFlags: ["b_term_amend"] },
      { label: "국민투표에 부친다", effects: { approval: 4, economy: -3 },
        result: "국민투표 결과 반대 68%. 개헌은 무산됐지만 절차는 지켰다는 평가입니다." },
      { label: "단칼에 거절한다", effects: { approval: 8, security: -4 },
        result: "'권력을 내려놓은 지도자'라는 헤드라인. 측근들은 섭섭한 눈치입니다." }
    ]
  },
  {
    id: "b_pol_005", category: "politics", speaker: "경찰청장", icon: "👮",
    title: "광장을 채운 100만 촛불",
    text: "{title}님, 개헌 반대 시위대가 100만 명을 넘었습니다. {capital} 도심이 완전히 멈췄고, 일부는 대통령 관저로 행진하고 있습니다.",
    requires: ["b_term_amend"], minTurn: 38, weight: 3,
    choices: [
      { label: "개헌을 철회한다", effects: { approval: 10, security: -6 },
        result: "철회 발표 순간 광장에서 환호성이 터졌습니다. 여당은 패닉입니다.", clearFlags: ["b_term_amend"] },
      { label: "강경 진압한다", effects: { security: 8, approval: -15, diplomacy: -8 },
        result: "광장은 비었지만, 그 장면은 세계 모든 뉴스의 첫 화면이 됐습니다." },
      { label: "사과하고 대화를 제안한다", effects: { approval: 5, security: -4 },
        result: "시민 대표단과의 생중계 대화가 새벽 4시까지 이어졌습니다." }
    ]
  },
  {
    id: "b_pol_006", category: "politics", speaker: "정무수석", icon: "🎙️",
    title: "야당 대표 단식 12일째",
    text: "{title}님, 야당 대표가 국회 앞 텐트에서 12일째 단식 중입니다. 요구는 예산안 전면 재검토. 텐트 옆에 응원 컵라면이 쌓이는 중입니다.",
    choices: [
      { label: "직접 찾아가 대화한다", effects: { approval: 5, economy: -3 },
        result: "두 사람이 텐트 안에서 1시간 대화했습니다. 예산 일부가 조정됐습니다." },
      { label: "무시한다", effects: { economy: 2, approval: -6 },
        result: "단식이 20일을 넘기자 여론이 야당 쪽으로 기울기 시작했습니다." },
      { label: "옆에 텐트 치고 같이 굶는다", effects: { approval: 7, economy: -2, security: -3 },
        result: "사상 초유의 '맞단식'. 사흘 만에 둘 다 쓰러져 같은 병실에서 합의문을 썼습니다." }
    ]
  },
  {
    id: "b_pol_007", category: "politics", speaker: "문화체육부 장관", icon: "🏅",
    title: "올림픽 유치에 도전할까요",
    text: "{title}님, 올림픽 유치 신청 마감이 다음 달입니다. {capital}가 유력 후보로 꼽힙니다. 다만 경기장만 짓는 데 수십조가 듭니다.",
    maxTurn: 55,
    choices: [
      { label: "유치에 올인한다", effects: { approval: 6, diplomacy: 5, economy: -3, environment: -4 }, gdp: 0.8,
        result: "{capital} 올림픽 유치 확정! 거리마다 축제가 벌어졌습니다.", setFlags: ["b_olympics"] },
      { label: "깔끔하게 포기한다", effects: { economy: 3, approval: -4 },
        result: "체육계는 실망했고, 재정 당국은 조용히 안도했습니다." }
    ]
  },
  {
    id: "b_pol_008", category: "politics", speaker: "재정부 장관", icon: "💸",
    title: "올림픽 청구서가 도착했습니다",
    text: "{title}님, 축제는 끝났고 청구서가 왔습니다. 경기장 12곳 유지비만 매년 수천억, 빚은 그대로입니다. 봅슬레이장은 지금 고라니 쉼터입니다.",
    requires: ["b_olympics"], minTurn: 15, weight: 3,
    choices: [
      { label: "공공 체육시설로 바꾼다", effects: { approval: 3, economy: -5 }, gdp: -0.5,
        result: "시민들은 올림픽 수영장에서 아쿠아로빅을 합니다. 적자는 계속됩니다.", clearFlags: ["b_olympics"] },
      { label: "세금을 올려 갚는다", effects: { economy: 4, approval: -9 },
        result: "'올림픽세'가 신설됐습니다. 금메달의 감동이 빠르게 식고 있습니다.", clearFlags: ["b_olympics"] },
      { label: "경기장을 팔아치운다", effects: { economy: 6, approval: -4, environment: -4 },
        result: "주경기장이 초대형 쇼핑몰로 변신합니다. 성화대는 주차장 표지판이 됩니다.", clearFlags: ["b_olympics"] }
    ]
  },
  {
    id: "b_pol_009", category: "politics", speaker: "정책실장", icon: "📑",
    title: "선거 공약을 지키라는 압박",
    text: "{title}님, 선거 때 내건 '전 국민 월 10만 원 지원' 공약을 언제 지키냐는 질문이 쏟아집니다. 재정부는 돈이 없다고 합니다.",
    minTurn: 3, maxTurn: 25,
    choices: [
      { label: "공약대로 지급한다", effects: { approval: 9, economy: -8 }, gdp: -0.6,
        result: "첫 지급일, 전통시장이 북적였습니다. 국가 부채 시계도 빨라졌습니다." },
      { label: "단계적으로 지급한다", effects: { approval: 2, economy: -3 },
        result: "올해는 어르신과 청년부터. 나머지는 '형편 봐서'입니다." },
      { label: "공약 폐기를 선언한다", effects: { economy: 4, approval: -10 },
        result: "'공약(空約)'이라는 조롱이 1주일 내내 실검 1위였습니다." }
    ]
  },
  {
    id: "b_pol_010", category: "politics", speaker: "감사원장", icon: "🔍",
    title: "측근의 비자금 장부",
    text: "{title}님, 국책사업 하청 과정에서 비자금 장부가 나왔습니다. 장부 맨 앞에 {title}님의 오랜 측근 이름이 적혀 있습니다.",
    minTurn: 40,
    choices: [
      { label: "측근을 수사에 넘긴다", effects: { approval: 7, security: -4 },
        result: "'성역 없는 수사' 헤드라인. 측근 세력이 하나둘 등을 돌립니다." },
      { label: "조용히 덮는다", effects: { security: 3, approval: -10 },
        result: "장부는 사라졌지만, 사진이 이미 기자들 손에 있었습니다." },
      { label: "반부패 기구를 새로 만든다", effects: { approval: 4, economy: -3 },
        result: "새 반부패청이 출범했습니다. 첫 사건은 그 측근입니다." }
    ]
  },
  {
    id: "b_pol_011", category: "politics", speaker: "선거대책위원장", icon: "📺",
    title: "마지막 TV 토론",
    text: "{title}님, 선거 전 마지막 TV 토론입니다. 지지율은 박빙. 오늘 밤 한 방이 필요합니다.",
    minTurn: 24, maxTurn: 29,
    choices: [
      { label: "선심성 공약을 쏟아낸다", effects: { approval: 8, economy: -7 }, gdp: -0.4,
        result: "토론 90분 동안 공약 47개. 재정부 장관은 시청 중 두통약을 먹었습니다." },
      { label: "정책 토론에 집중한다", effects: { economy: 3, approval: -2 },
        result: "전문가들은 '가장 알찬 토론'이라 평했고, 시청자들은 '졸렸다'고 했습니다." },
      { label: "깜짝 댄스를 선보인다", effects: { approval: 6, diplomacy: -4 },
        result: "춤 영상 조회수 5천만. 외신은 '{country} 선거는 오디션인가'라고 썼습니다." }
    ]
  },
  {
    id: "b_pol_012", category: "politics", speaker: "디지털소통비서관", icon: "📱",
    title: "공식 계정에 고양이 사진이",
    text: "{title}님, 죄송합니다. 제 실수로 {title}님 공식 계정에 제 고양이 사진이 올라갔습니다. 그런데 '좋아요'가 300만 개입니다.",
    choices: [
      { label: "사과하고 삭제한다", effects: { diplomacy: 2, approval: -3 },
        result: "삭제 후 '고양이를 돌려달라' 해시태그가 세계 트렌드에 올랐습니다." },
      { label: "고양이를 대변인으로 임명한다", effects: { approval: 9, diplomacy: -4, security: -2 },
        result: "고양이 대변인 '나비'의 첫 브리핑은 하품이었습니다. 시청률은 최고였습니다." },
      { label: "매주 반려동물을 올린다", effects: { approval: 5, diplomacy: -2 },
        result: "'금요일의 반려동물' 코너가 생겼습니다. 정책 홍보 영상 조회수는 여전히 바닥입니다." }
    ]
  },

  // ===================== 재난 (disaster) =====================
  {
    id: "b_dis_001", category: "disaster", speaker: "행정안전부 장관", icon: "🏚️",
    title: "규모 7.0 대지진",
    text: "{title}님, 남부 도시에 규모 7.0 지진이 발생했습니다. 건물 수백 채가 무너졌고 지금도 잔해 속에 사람들이 있습니다.",
    choices: [
      { label: "군을 투입해 총력 구조한다", effects: { approval: 6, security: -5, economy: -3 }, gdp: -1,
        result: "군 병력 3만 명이 투입됐습니다. 구조 영상에 국민들이 울었습니다." },
      { label: "국제 구조대를 요청한다", effects: { diplomacy: 5, approval: -4 },
        result: "15개국 구조대가 도착했습니다. '우리 힘으론 안 되냐'는 목소리도 나옵니다." },
      { label: "내진 재건에 예산을 쏟는다", effects: { approval: 4, economy: -6, environment: -3 }, gdp: -1,
        result: "모든 학교와 병원을 내진 설계로 다시 짓습니다. 국가 부채가 크게 늘었습니다." }
    ]
  },
  {
    id: "b_dis_002", category: "disaster", speaker: "기상청장", icon: "🌀",
    title: "초대형 태풍 북상",
    text: "{title}님, 관측 사상 가장 강한 태풍이 이틀 뒤 상륙합니다. 해안 주민 50만 명을 대피시킬지 결정해야 합니다.",
    choices: [
      { label: "해안 주민 강제 대피", effects: { approval: 5, economy: -5 }, gdp: -0.4,
        result: "대피는 성공했고 인명 피해는 거의 없었습니다. 항구와 공장은 사흘 멈췄습니다." },
      { label: "대피는 권고만 한다", effects: { economy: 2, approval: -8 },
        result: "공장은 돌았지만, 해안 마을 피해가 커지며 '정부는 어디 있었나' 비판이 쏟아집니다." }
    ]
  },
  {
    id: "b_dis_003", category: "disaster", speaker: "질병관리청장", icon: "🦠",
    title: "신종 감염병 확산",
    text: "{title}님, 정체를 알 수 없는 호흡기 감염병이 퍼지고 있습니다. 확진자가 하루 두 배씩 늘어납니다.",
    minTurn: 10,
    choices: [
      { label: "전면 봉쇄한다", effects: { environment: 4, approval: -4, economy: -10 }, gdp: -2.5,
        result: "거리가 텅 비었습니다. 확산은 멈췄고, 하늘은 맑아졌고, 가게들은 문을 닫았습니다." },
      { label: "자율 방역에 맡긴다", effects: { economy: 3, approval: -8, diplomacy: -3 },
        result: "경제는 돌아가지만, 여러 나라가 {country} 입국을 막기 시작했습니다." },
      { label: "백신을 선구매한다", effects: { approval: 6, economy: -5, diplomacy: -3 },
        result: "전 국민 분량 백신을 확보했습니다. '백신 사재기'라는 국제 비판도 받았습니다." }
    ]
  },
  {
    id: "b_dis_004", category: "disaster", speaker: "산림청장", icon: "🔥",
    title: "대형 산불이 번집니다",
    text: "{title}님, 강풍을 탄 산불이 사흘째 꺼지지 않고 있습니다. 불길이 마을 쪽으로 향하고 있습니다.",
    choices: [
      { label: "공군 헬기까지 동원한다", effects: { environment: 5, security: -5 },
        result: "군 헬기 80대가 하늘을 덮었습니다. 불길은 잡혔고, 전투 대비 태세는 잠시 비었습니다." },
      { label: "소방 인력만으로 막는다", effects: { economy: 2, environment: -8 },
        result: "불은 일주일 만에 꺼졌습니다. 축구장 3만 개 넓이의 숲이 사라졌습니다." },
      { label: "마을을 비우고 방화선을 친다", effects: { environment: 5, approval: -8 },
        result: "숲은 대부분 지켰지만, 고향을 잃은 주민들이 정부를 원망합니다." }
    ]
  },
  {
    id: "b_dis_005", category: "disaster", speaker: "수자원공사 사장", icon: "🏜️",
    title: "100년 만의 가뭄",
    text: "{title}님, 저수율이 10% 아래로 떨어졌습니다. 이대로면 다음 달부터 {capital} 수돗물이 끊깁니다.",
    choices: [
      { label: "제한 급수를 시행한다", effects: { environment: 5, approval: -6 },
        result: "격일 급수가 시작됐습니다. 동네 목욕탕 앞에 긴 줄이 섰습니다." },
      { label: "해수 담수화 공장을 짓는다", effects: { approval: 5, economy: -5, environment: -4 },
        result: "공장이 석 달 만에 완공됐습니다. 전기요금 고지서가 무서워졌습니다." },
      { label: "인공강우를 시도한다", effects: { approval: 3, economy: -2, diplomacy: -3 },
        result: "비가 조금 왔습니다. 이웃 나라는 '우리 구름을 훔쳐갔다'고 항의했습니다." }
    ]
  },
  {
    id: "b_dis_006", category: "disaster", speaker: "수도 시장", icon: "🌧️",
    title: "기록적 폭우로 도심 침수",
    text: "{title}님, 시간당 140mm 폭우로 {capital} 지하철역 30곳이 잠겼습니다. 반지하 주택 피해가 특히 큽니다.",
    choices: [
      { label: "대심도 배수터널을 짓는다", effects: { approval: 5, environment: 2, economy: -6 }, gdp: -0.5,
        result: "10년짜리 공사가 시작됐습니다. 다음 장마 전에는 못 끝납니다." },
      { label: "피해 보상금만 준다", effects: { approval: 3, economy: -3, environment: -2 },
        result: "보상금은 빨리 나갔습니다. 같은 동네가 내년에도 잠길 거라는 전망입니다." }
    ]
  },
  {
    id: "b_dis_007", category: "disaster", speaker: "농림부 장관", icon: "🦗",
    title: "메뚜기 떼가 몰려옵니다",
    text: "{title}님, 국경 너머에서 수십억 마리 메뚜기 떼가 날아오고 있습니다. 지나간 자리엔 풀 한 포기 남지 않습니다.",
    choices: [
      { label: "살충제를 공중 살포한다", effects: { economy: 3, environment: -8 },
        result: "메뚜기는 사라졌습니다. 꿀벌과 새들도 같이 사라졌습니다." },
      { label: "메뚜기 요리 축제를 연다", effects: { approval: 5, economy: -3 },
        result: "'메뚜기 튀김 먹고 나라 지키자' 축제에 50만 명이 왔습니다. 밭은 이미 털렸습니다." },
      { label: "천적 새를 들여온다", effects: { environment: 3, economy: -2, approval: -2 },
        result: "이웃 나라에서 찌르레기 10만 마리를 빌려왔습니다. 빨래에 새똥 민원이 폭주합니다." }
    ]
  },
  {
    id: "b_dis_008", category: "disaster", speaker: "원자력안전위원장", icon: "☢️",
    title: "원전 냉각 장치 이상",
    text: "{title}님, 동부 원전 냉각 장치에서 이상 신호가 감지됐습니다. 아직 누출은 없지만, 가동을 멈추면 전력이 15% 부족해집니다.",
    choices: [
      { label: "즉시 가동을 중단한다", effects: { environment: 4, economy: -6 }, gdp: -0.5,
        result: "원전이 멈췄습니다. 여름 내내 공공기관 에어컨이 26도로 고정됐습니다." },
      { label: "점검하며 계속 돌린다", effects: { economy: 3, environment: -5, approval: -4 },
        result: "전력은 지켰지만 인근 주민들이 생수와 마스크를 사재기하고 있습니다." },
      { label: "전국 원전을 공개 점검한다", effects: { approval: 5, economy: -4, diplomacy: 3 },
        result: "점검 과정을 실시간 공개했습니다. 국제기구가 투명성을 높이 평가했습니다." }
    ]
  },

  // ===================== 나라별 (tags) =====================
  {
    id: "b_cty_001", category: "diplomacy", speaker: "통상교섭본부장", icon: "📦",
    title: "최대 수출국의 관세 폭탄",
    text: "{title}님, 우리 물건을 가장 많이 사주던 강대국 A가 {country} 제품에 25% 관세를 매기겠다고 발표했습니다. 수출 기업들 주가가 폭락 중입니다.",
    tags: ["export"],
    choices: [
      { label: "보복 관세로 맞선다", effects: { approval: 5, economy: -5, diplomacy: -6 }, gdp: -1,
        result: "'자존심 관세'에 여론은 환호했지만, 무역 전쟁이 시작됐습니다." },
      { label: "협상 테이블에 앉는다", effects: { diplomacy: 4, economy: -2, approval: -4 },
        result: "관세율을 10%로 낮췄습니다. 대신 상대국 농산물 시장을 열어줬습니다." },
      { label: "새 시장을 개척한다", effects: { diplomacy: 5, economy: -2 }, gdp: -0.3,
        result: "통상 사절단이 20개국을 돌았습니다. 효과가 나려면 몇 년은 걸립니다." }
    ]
  },
  {
    id: "b_cty_002", category: "diplomacy", speaker: "통일부 장관", icon: "🕊️",
    title: "국경 너머의 정상회담 제안",
    text: "{title}님, 북쪽 국경 너머에서 깜짝 정상회담을 제안해 왔습니다. 70년 대립의 판이 바뀔 수도, 또 한 번 속을 수도 있습니다.",
    tags: ["divided"],
    choices: [
      { label: "회담에 응한다", effects: { diplomacy: 8, approval: 4, security: -5 },
        result: "두 정상이 국경선 위에서 악수했습니다. 전 세계 생중계였습니다.", setFlags: ["b_reunion_talks"] },
      { label: "비핵화부터 요구한다", effects: { security: 3, diplomacy: -3 },
        result: "상대는 '조건부 대화는 대화가 아니다'라며 문을 닫았습니다." },
      { label: "단호히 거절한다", effects: { security: 5, diplomacy: -7, approval: -3 },
        result: "국경 경계 태세가 강화됐습니다. 이산가족들은 또 한 번 눈물을 삼켰습니다." }
    ]
  },
  {
    id: "b_cty_003", category: "security", speaker: "통일부 장관", icon: "🚂",
    title: "국경 철도를 다시 잇자",
    text: "{title}님, 정상회담 후속 협상에서 끊어진 국경 철도를 다시 잇자는 안이 나왔습니다. 대륙까지 기차로 수출길이 열립니다. 군은 걱정이 많습니다.",
    tags: ["divided"], requires: ["b_reunion_talks"], minTurn: 12, weight: 3,
    choices: [
      { label: "철도를 연결한다", effects: { economy: 6, diplomacy: 5, security: -7 }, gdp: 0.8,
        result: "70년 만에 국경을 넘는 첫 기차가 출발했습니다. 기관사가 경적을 길게 울렸습니다.", clearFlags: ["b_reunion_talks"] },
      { label: "속도를 조절한다", effects: { security: 3, approval: -4 },
        result: "'단계적 접근'에 합의했습니다. 실향민들은 '또 언제냐'고 묻습니다." }
    ]
  },
  {
    id: "b_cty_004", category: "politics", speaker: "보건복지부 장관", icon: "👴",
    title: "노인 인구 30% 돌파",
    text: "{title}님, 65세 이상이 인구의 30%를 넘었습니다. 연금 기금이 15년 뒤 바닥난다는 계산이 나왔습니다.",
    tags: ["aging"],
    choices: [
      { label: "정년을 70세로 늦춘다", effects: { economy: 4, approval: -5 },
        result: "어르신들은 일자리를 지켰고, 청년들은 '자리가 안 빈다'며 한숨입니다." },
      { label: "연금 보험료를 올린다", effects: { economy: 6, approval: -7 },
        result: "기금 고갈 시점이 20년 늦춰졌습니다. 월급 명세서가 얇아졌습니다." },
      { label: "돌봄 로봇을 보급한다", effects: { approval: 5, economy: -4 },
        result: "로봇 '효돌이'가 어르신들에게 트로트를 불러드립니다. 예산이 꽤 들었습니다." }
    ]
  },
  {
    id: "b_cty_005", category: "diplomacy", speaker: "과학기술부 장관", icon: "🔬",
    title: "첨단 칩 수출 통제 동참 요구",
    text: "{title}님, 강대국 A가 강대국 B에 최첨단 반도체를 팔지 말라고 요구합니다. 그런데 B는 {country} 칩의 최대 고객입니다.",
    tags: ["tech"],
    choices: [
      { label: "수출 통제에 동참한다", effects: { diplomacy: 6, security: 2, economy: -6 }, gdp: -0.8,
        result: "A는 '믿음직한 동맹'이라 칭찬했고, B 시장 매출은 반토막 났습니다." },
      { label: "거부하고 계속 판다", effects: { economy: 4, diplomacy: -8, security: -3 },
        result: "칩 공장은 풀가동입니다. A는 우리 기업 몇 곳을 제재 명단에 올렸습니다." },
      { label: "핵심 기술만 국가가 지킨다", effects: { security: 4, economy: -2, diplomacy: -2 },
        result: "최첨단 공정은 국내에만 두기로 했습니다. 양쪽 다 반쯤 만족, 반쯤 불만입니다." }
    ]
  },
  {
    id: "b_cty_006", category: "security", speaker: "국방부 장관", icon: "🎖️",
    title: "세계 경찰 노릇을 해달랍니다",
    text: "{title}님, 지구 반대편 해협에서 무력 충돌이 벌어졌습니다. 동맹국들이 {country} 항모 전단이 가서 정리해 주길 바랍니다. 늘 그랬듯이요.",
    tags: ["superpower"],
    choices: [
      { label: "항모 전단을 보낸다", effects: { diplomacy: 8, economy: -5, approval: -4, environment: -2 }, gdp: -0.5,
        result: "함대가 출항했습니다. 국내에서는 '왜 남의 전쟁에 우리 세금이냐'는 시위가 열렸습니다." },
      { label: "거절하고 내치에 집중", effects: { economy: 5, approval: 3, diplomacy: -10 },
        result: "동맹국들은 '{country}가 세계를 버렸다'며 각자도생에 나섰습니다." },
      { label: "동맹국에 비용을 청구한다", effects: { economy: 3, security: 2, diplomacy: -5 },
        result: "'청구서 외교'에 동맹국들이 마지못해 지갑을 열었습니다." }
    ]
  },
  {
    id: "b_cty_007", category: "disaster", speaker: "해양수산부 장관", icon: "🏝️",
    title: "해저 케이블이 끊겼습니다",
    text: "{title}님, 바깥 세상과 연결된 해저 인터넷 케이블이 끊겼습니다. 섬 전체 인터넷의 80%가 마비됐고, 은행 결제도 멈췄습니다.",
    tags: ["island"],
    choices: [
      { label: "위성 인터넷을 급히 계약한다", effects: { approval: 4, economy: -3, security: -4 },
        result: "이틀 만에 복구됐습니다. 국가 통신이 외국 위성 회사 손에 넘어갔다는 우려도 큽니다." },
      { label: "케이블 이중화 사업을 한다", effects: { security: 6, economy: -6, approval: -3 }, gdp: -0.4,
        result: "예비 케이블 2개를 새로 깝니다. 복구까지 3주, 국민들은 그동안 답답했습니다." },
      { label: "'인터넷 없는 주간'을 연다", effects: { environment: 4, approval: -5, economy: -3 },
        result: "사람들이 오랜만에 이웃과 대화했습니다. 대부분은 와이파이 얘기였습니다." }
    ]
  },
  {
    id: "b_cty_008", category: "economy", speaker: "에너지부 장관", icon: "🛢️",
    title: "유가 대폭락",
    text: "{title}님, 국제 유가가 배럴당 30달러 아래로 떨어졌습니다. 나라 수입의 70%가 기름인데 말입니다. 산유국 카르텔이 감산 할당량을 받으라고 합니다.",
    tags: ["oil"],
    choices: [
      { label: "카르텔 감산에 동참한다", effects: { economy: 5, diplomacy: 3, approval: -5 },
        result: "유가가 조금씩 회복됩니다. 유전 노동자 수천 명이 일감을 잃었습니다." },
      { label: "증산으로 점유율 전쟁", effects: { economy: 3, diplomacy: -8, environment: -5 }, gdp: 0.5,
        result: "기름을 쏟아냈습니다. 카르텔 회의장에서 {country} 대표 명패가 치워졌습니다." },
      { label: "국부펀드로 버틴다", effects: { approval: 4, economy: -4 }, gdp: -0.8,
        result: "복지는 유지했지만, 미래 세대 몫으로 모아둔 돈이 빠르게 줄고 있습니다." }
    ]
  },
  {
    id: "b_cty_009", category: "economy", speaker: "개발부 장관", icon: "🏗️",
    title: "거대 댐 차관 제안",
    text: "{title}님, 국제 금융기구가 대형 댐 건설 차관을 주겠답니다. 조건은 전력 공기업 민영화입니다. 강대국 A도 무이자 차관을 내밀었는데, 항만 운영권이 담보랍니다.",
    tags: ["developing"],
    choices: [
      { label: "국제기구 차관을 받는다", effects: { economy: 8, approval: -6, environment: -5 }, gdp: 1.5,
        result: "댐 공사가 시작됐습니다. 전기요금 인상과 수몰 마을 이주 문제가 남았습니다." },
      { label: "강대국 A 차관을 받는다", effects: { economy: 6, diplomacy: 2, security: -6 }, gdp: 1.2,
        result: "항만에 A의 깃발이 걸렸습니다. 공사 속도는 놀라울 만큼 빠릅니다." },
      { label: "둘 다 거절한다", effects: { approval: 3, economy: -3, environment: 2 },
        result: "'자립 개발' 노선을 택했습니다. 정전은 당분간 계속됩니다." }
    ]
  },
  {
    id: "b_cty_010", category: "politics", speaker: "농림부 장관", icon: "🌾",
    title: "트랙터가 수도로 몰려옵니다",
    text: "{title}님, 쌀값이 30% 폭락하자 농민들이 트랙터 2천 대를 몰고 {capital}로 오고 있습니다. 고속도로가 이미 마비됐습니다.",
    tags: ["agriculture"],
    choices: [
      { label: "정부가 쌀을 사들인다", effects: { approval: 6, economy: -5 },
        result: "트랙터들이 회군했습니다. 정부 창고에 쌀이 산처럼 쌓였습니다." },
      { label: "시장에 맡긴다", effects: { economy: 3, approval: -8 },
        result: "트랙터 행렬이 {capital} 광장에 도착해 일주일째 경적을 울리고 있습니다." },
      { label: "스마트팜 전환을 돕는다", effects: { environment: 4, economy: -3, approval: -2 },
        result: "장기 대책은 좋다는 평입니다. 당장 올해 빚을 걱정하는 농민들은 시큰둥합니다." }
    ]
  },
  {
    id: "b_cty_011", category: "environment", speaker: "관광청장", icon: "🏖️",
    title: "관광객이 너무 많습니다",
    text: "{title}님, 작년 관광객이 인구의 다섯 배였습니다. 주민들은 집 앞 골목에서 셀카봉을 피해 다니고, 해변엔 쓰레기가 쌓였습니다.",
    tags: ["tourism"],
    choices: [
      { label: "관광세를 도입한다", effects: { environment: 5, approval: 3, economy: -4 },
        result: "1인당 하루 10달러. 관광객은 조금 줄고, 해변은 조금 깨끗해졌습니다." },
      { label: "더 많이 받는다", effects: { economy: 7, environment: -7, approval: -4 }, gdp: 0.6,
        result: "관광 수입 신기록. 주민들은 '우리 동네가 테마파크가 됐다'고 한탄합니다." },
      { label: "셀카 금지 구역을 만든다", effects: { approval: 4, economy: -2, diplomacy: -3 },
        result: "구시가지에 셀카 금지 표지판이 붙었습니다. 그 표지판이 최고 셀카 명소가 됐습니다." }
    ]
  },
  {
    id: "b_cty_012", category: "diplomacy", speaker: "금융위원장", icon: "🏦",
    title: "탈세 감시 명단에 오를 위기",
    text: "{title}님, 국제 금융감시기구가 {country} 은행의 비밀 계좌 정보를 공개하라고 요구합니다. 거부하면 '조세 회피처' 명단에 오릅니다.",
    tags: ["finance"],
    choices: [
      { label: "계좌 정보를 공개한다", effects: { diplomacy: 8, economy: -6 }, gdp: -1,
        result: "외국 자금 수천억 달러가 하룻밤 새 빠져나갔습니다. 국제 평판은 크게 올랐습니다." },
      { label: "금융 비밀주의를 고수", effects: { economy: 4, diplomacy: -9 },
        result: "명단에 올랐습니다. 그래도 은행 로비는 오늘도 선글라스 낀 손님들로 붐빕니다." },
      { label: "단계적으로 공개한다", effects: { diplomacy: 3, economy: -3 },
        result: "5년 계획으로 투명성을 높이기로 했습니다. 양쪽 다 '미지근하다'고 합니다." }
    ]
  },
  {
    id: "b_cty_013", category: "disaster", speaker: "재난안전본부장", icon: "📣",
    title: "새벽 3시의 대지진 오경보",
    text: "{title}님, 새벽 3시에 전 국민 휴대폰으로 '대지진 발생, 즉시 대피' 경보가 울렸습니다. 지진은 없었습니다. 수백만 명이 잠옷 차림으로 거리에 나왔습니다.",
    tags: ["disaster"],
    choices: [
      { label: "담당자를 문책한다", effects: { approval: 3, security: -3 },
        result: "담당자가 징계를 받았습니다. 재난 부서 직원들의 사기는 땅에 떨어졌습니다." },
      { label: "경보 시스템을 전면 교체", effects: { approval: 4, security: 3, economy: -4 },
        result: "새 시스템은 두 번 검증합니다. 대신 경보가 4초 늦어집니다." },
      { label: "실전 훈련이었다고 우긴다", effects: { security: 4, approval: -7 },
        result: "'역대 최대 규모 대피 훈련 성공'이라는 발표에 아무도 웃지 않았습니다." }
    ]
  },
  {
    id: "b_cty_014", category: "politics", speaker: "청년부 장관", icon: "🎧",
    title: "청년 실업률 25%",
    text: "{title}님, 청년 넷 중 하나가 일자리가 없습니다. 인구의 절반이 서른 살 아래인 {country}에서 이건 시한폭탄입니다. 거리 시위도 시작됐습니다.",
    tags: ["young"],
    choices: [
      { label: "공공 일자리 50만 개를 만든다", effects: { approval: 8, economy: -7 }, gdp: -0.4,
        result: "청년들이 공원 관리와 행정 보조 일을 시작했습니다. 재정 적자가 커졌습니다." },
      { label: "창업 펀드를 만든다", effects: { economy: 2, approval: 3, environment: -2 }, gdp: 0.5,
        result: "창업 붐이 일었습니다. 열에 아홉은 배달 앱입니다." },
      { label: "군 입대를 장려한다", effects: { security: 5, approval: -7 },
        result: "입대 지원자는 늘었지만, '일자리 대신 군복이냐'는 반발이 거셉니다." }
    ]
  },
  {
    id: "b_cty_015", category: "diplomacy", speaker: "외교부 장관", icon: "🌐",
    title: "군사동맹에 가입하라는 압박",
    text: "{title}님, 이웃 지역 긴장이 높아지자 군사동맹이 {country}의 가입을 강하게 요청합니다. 200년 중립 전통을 깰지 결정해 주십시오.",
    tags: ["neutral"],
    choices: [
      { label: "동맹에 가입한다", effects: { security: 12, approval: -8, diplomacy: -4 },
        result: "200년 중립이 끝났습니다. 국경 수비대에 최신 장비가 들어옵니다." },
      { label: "중립을 고수한다", effects: { diplomacy: 5, security: -6 },
        result: "'영원한 중립국' 선언을 재확인했습니다. 국방 걱정은 고스란히 남았습니다." },
      { label: "중재 외교 허브를 선언한다", effects: { diplomacy: 8, economy: 2, security: -5 },
        result: "{capital}에 국제 협상 센터가 문을 엽니다. 갈등 당사국들이 하나둘 찾아옵니다." }
    ]
  },
  {
    id: "b_cty_016", category: "environment", speaker: "기후위기 대응 장관", icon: "🌊",
    title: "수도를 옮겨야 합니다",
    text: "{title}님, 해수면 상승 속도가 예측보다 빠릅니다. 30년 안에 {capital}의 절반이 바다에 잠깁니다. 이제는 결단해야 합니다.",
    tags: ["sea_level"], minTurn: 15,
    choices: [
      { label: "내륙으로 수도를 옮긴다", effects: { environment: 5, economy: -10, approval: -4 }, gdp: -1.5,
        result: "새 수도 건설이 시작됐습니다. 공무원들은 벌써 이사 걱정입니다." },
      { label: "초대형 방조제를 쌓는다", effects: { approval: 5, economy: -6, environment: -7 }, gdp: -0.8,
        result: "길이 40km 방조제 공사가 시작됐습니다. 갯벌과 산호초가 사라집니다." },
      { label: "국제사회에 지원을 호소한다", effects: { diplomacy: 6, approval: -6 },
        result: "기후 정상회의 연설이 세계를 울렸습니다. 국내에선 '나라를 포기하냐'는 반발이 나옵니다." }
    ]
  },
  {
    id: "b_cty_017", category: "economy", speaker: "연합 담당 장관", icon: "🏛️",
    title: "연합 재정 규칙 위반 경고",
    text: "{title}님, 유럽 연합 집행위원회가 {country}의 재정 적자가 기준을 넘었다며 벌금을 경고했습니다. 긴축하든지, 맞서든지 해야 합니다.",
    tags: ["eu"],
    choices: [
      { label: "긴축 예산을 짠다", effects: { economy: 5, diplomacy: 3, approval: -8 },
        result: "벌금은 피했습니다. 공공요금이 오르자 노조가 총파업을 예고했습니다." },
      { label: "규칙을 바꾸자고 맞선다", effects: { approval: 5, diplomacy: -7 },
        result: "몇몇 회원국이 동조했습니다. 집행위원회는 '매우 우려한다'고 했습니다." },
      { label: "탈퇴 국민투표를 꺼낸다", effects: { approval: 6, diplomacy: -12, economy: -6 }, gdp: -1.5,
        result: "'탈퇴' 단어 한마디에 환율이 출렁이고, 연합 본부는 비상회의에 들어갔습니다." }
    ]
  },
  // ===================== 2차 추가분 (공통 사건) =====================
  // ---- 안보 ----
  {
    id: "b_sec_013", category: "security", speaker: "국방부 장관", icon: "🎖️",
    title: "외국군 기지 임대 제안",
    text: "{title}님, 강대국 A가 남쪽 섬에 해군 기지를 빌려 쓰고 싶답니다. 임대료가 국방 예산의 3분의 1입니다. 섬 주민들은 산호초가 걱정이라고 합니다.",
    choices: [
      { label: "기지를 빌려준다", effects: { economy: 8, security: 4, environment: -6, approval: -6 }, gdp: 0.6,
        result: "임대료가 국고로 들어왔습니다. 섬 앞바다에 군함과 준설선이 들어섰습니다." },
      { label: "환경 조건을 달아 빌려준다", effects: { economy: 5, environment: -2, approval: -3 },
        result: "산호초 보호 구역을 피해 기지를 짓기로 했습니다. 임대료는 조금 깎였습니다." },
      { label: "단호히 거절한다", effects: { approval: 4, diplomacy: -5 },
        result: "'우리 땅은 우리가 지킨다' 여론이 높습니다. 강대국 A는 서운한 기색입니다." }
    ]
  },
  {
    id: "b_sec_014", category: "security", speaker: "방위사업청장", icon: "🏭",
    title: "국산 전투기 첫 수출",
    text: "{title}님, 20년 걸려 만든 국산 전투기를 사겠다는 나라가 나타났습니다. 다만 값을 크게 깎아 달라고 합니다.",
    minTurn: 30,
    choices: [
      { label: "할인해서 판다", effects: { economy: 5, diplomacy: 4, security: -4 },
        result: "첫 수출 계약 성사! 핵심 기술 일부가 함께 넘어갔다는 지적도 나옵니다." },
      { label: "제값을 받는다", effects: { economy: 8, diplomacy: -4 }, gdp: 0.8,
        result: "끈질긴 협상 끝에 정가로 팔았습니다. 상대국은 다음 거래는 없다고 투덜댑니다." },
      { label: "우리 공군에 먼저 배치한다", effects: { security: 6, economy: -3 },
        result: "최신 전투기가 우리 하늘을 지킵니다. 수출은 다음 기회로 미뤘습니다." }
    ]
  },
  {
    id: "b_sec_015", category: "security", speaker: "환경부 장관", icon: "🎯",
    title: "사격장 땅이 오염됐습니다",
    text: "{title}님, 50년 된 군 사격장 주변 흙에서 기준치 30배의 중금속이 나왔습니다. 근처 마을 주민들이 사격장을 옮기라고 요구합니다.",
    choices: [
      { label: "사격장을 옮기고 정화한다", effects: { environment: 6, approval: 4, economy: -4, security: -3 },
        result: "정화 작업이 시작됐습니다. 새 사격장 후보지 주민들도 반대 현수막을 걸었습니다." },
      { label: "부지를 팔아 신도시로", effects: { economy: 7, environment: -3, security: -4 }, gdp: 0.5,
        result: "사격장 터에 아파트 3만 가구가 들어섭니다. 정화는 건설사가 '알아서' 하기로 했습니다." },
      { label: "그대로 운영한다", effects: { security: 4, environment: -6, approval: -3 },
        result: "훈련은 계속됩니다. 마을 우물에는 '식수 사용 금지' 표지판이 붙었습니다." }
    ]
  },
  {
    id: "b_sec_016", category: "security", speaker: "합참의장", icon: "🤖",
    title: "AI 전투 로봇을 배치할까요",
    text: "{title}님, 스스로 판단해 움직이는 무인 전투 로봇이 완성됐습니다. 국경 경비 병력을 절반으로 줄일 수 있습니다. 문제는 누가 방아쇠를 당기느냐입니다.",
    minTurn: 45,
    choices: [
      { label: "국경에 배치한다", effects: { security: 9, approval: -4, diplomacy: -5 },
        result: "로봇 경비대가 국경에 섰습니다. 첫날 고라니 세 마리에게 경고 방송을 했습니다." },
      { label: "국제 금지 조약을 제안한다", effects: { diplomacy: 7, security: -4 },
        result: "{country}가 'AI 무기 금지 조약'을 주도합니다. 군은 아쉬워합니다." },
      { label: "기술을 민간에 판다", effects: { economy: 7, security: -3, approval: -2 }, gdp: 0.6,
        result: "전투 로봇 기술로 만든 물류 로봇이 대박 났습니다. 원래 용도를 아는 사람은 찜찜합니다." }
    ]
  },
  {
    id: "b_sec_017", category: "security", speaker: "국방부 대변인", icon: "✈️",
    title: "훈련 소음 민원이 또 왔습니다",
    text: "{title}님, 공군 기지 주변 주민들이 야간 비행 훈련 소음 때문에 잠을 못 잔다고 합니다. 이번 달만 민원이 800건입니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "야간 훈련을 줄인다", effects: { approval: 3, environment: 2, security: -3 },
        result: "밤이 조용해졌습니다. 조종사들의 야간 비행 시간은 줄었습니다." },
      { label: "장병 외출을 늘려 상권을 살린다", effects: { economy: 3, approval: 2, security: -2 },
        result: "기지 앞 치킨집 매출이 두 배가 됐습니다. 민원 절반이 사라졌습니다." },
      { label: "훈련은 그대로 한다", effects: { security: 3, approval: -3 },
        result: "전투력은 유지됩니다. 주민들은 귀마개를 단체 주문했습니다." }
    ]
  },
  {
    id: "b_sec_018", category: "security", speaker: "관세청장", icon: "🚨",
    title: "국경 밀수 조직 적발",
    text: "{title}님, 무기와 마약을 국경 너머로 나르던 대형 밀수 조직을 찾아냈습니다. 창고에서 압수한 명품 시계만 1만 개입니다.",
    choices: [
      { label: "국경 장벽을 세운다", effects: { security: 7, environment: -5, economy: -3 },
        result: "국경 200km에 장벽이 섭니다. 야생동물 이동 통로가 끊겼다는 비판도 나옵니다." },
      { label: "압수품을 경매에 부친다", effects: { economy: 5, security: 2, approval: -3 },
        result: "'밀수품 경매'에 사람들이 몰렸습니다. 국가가 장물 장사하냐는 비아냥도 들립니다." },
      { label: "이웃 나라와 합동 단속", effects: { security: 4, diplomacy: 4, approval: -2 },
        result: "합동 수사로 조직 두목을 잡았습니다. 외국 경찰이 우리 땅을 누빈다는 불만도 있습니다." }
    ]
  },
  {
    id: "b_sec_019", category: "security", speaker: "해군참모총장", icon: "⚓",
    title: "훈련 중 보물선을 발견했습니다",
    text: "{title}님, 잠수함 훈련 중에 300년 전 침몰한 보물선을 찾았습니다. 금화가 가득합니다. 그런데 이웃 나라가 자기 조상 배라며 소유권을 주장합니다.",
    minTurn: 40,
    choices: [
      { label: "인양해 박물관에 둔다", effects: { economy: 6, approval: 5, diplomacy: -6 }, gdp: 0.4,
        result: "보물선 박물관에 관람객이 몰립니다. 이웃 나라는 반환 소송을 냈습니다." },
      { label: "이웃 나라와 공동 인양", effects: { diplomacy: 6, economy: 3, approval: -3 },
        result: "금화를 반씩 나눴습니다. '왜 우리가 찾은 걸 나누냐'는 목소리도 있습니다." },
      { label: "다이빙 관광지로 만든다", effects: { economy: 4, environment: -4, diplomacy: -2 },
        result: "난파선 다이빙 투어가 인기입니다. 주변 바다에 관광 보트가 가득합니다." }
    ]
  },

  // ---- 외교 ----
  {
    id: "b_dip_013", category: "diplomacy", speaker: "통상교섭본부장", icon: "🤝",
    title: "자유무역협정 타결 직전",
    text: "{title}님, 15개국 자유무역협정이 서명만 남겨두고 있습니다. 수출길은 활짝 열리지만, 농민과 환경단체는 반대합니다.",
    choices: [
      { label: "바로 서명한다", effects: { economy: 8, approval: -5, environment: -3 }, gdp: 1,
        result: "협정 발효 첫 달 수출이 12% 늘었습니다. 농민들은 트랙터를 몰고 상경했습니다." },
      { label: "환경 조항을 넣고 서명", effects: { economy: 4, environment: 3, diplomacy: -3 },
        result: "협상이 석 달 늦어졌지만 '가장 친환경적인 무역협정'이라는 평을 받았습니다." },
      { label: "서명을 미룬다", effects: { approval: 3, economy: -3 },
        result: "농촌은 안도했습니다. 다른 나라들은 {country}를 빼고 먼저 출발했습니다." }
    ]
  },
  {
    id: "b_dip_014", category: "diplomacy", speaker: "기후환경대사", icon: "🌍",
    title: "기후 정상회의 감축 목표",
    text: "{title}님, 세계 기후 정상회의에서 각국이 탄소 감축 목표를 발표합니다. 우리 차례가 다가옵니다. 숫자 하나에 공장 수백 곳의 운명이 걸려 있습니다.",
    minTurn: 20,
    choices: [
      { label: "야심 찬 목표를 발표한다", effects: { environment: 9, diplomacy: 6, economy: -6 }, gdp: -0.5,
        result: "기립박수를 받았습니다. 귀국하자 재계 단체가 면담을 요청했습니다." },
      { label: "현실적인 목표를 낸다", effects: { environment: 3, economy: 2, diplomacy: -2 },
        result: "'무난하다'는 평가입니다. 환경단체는 '무난한 게 문제'라고 합니다." },
      { label: "성장이 먼저라고 거부한다", effects: { economy: 7, environment: -6, diplomacy: -6 }, gdp: 0.5,
        result: "공장은 쌩쌩 돌아갑니다. 회의장에서 {country} 대표는 '올해의 화석상'을 받았습니다." }
    ]
  },
  {
    id: "b_dip_015", category: "diplomacy", speaker: "외교부 장관", icon: "⛺",
    title: "전쟁 난민 10만 명",
    text: "{title}님, 이웃 나라 내전으로 난민 10만 명이 국경에 몰려왔습니다. 국제사회는 {country}의 결정을 지켜보고 있습니다.",
    minTurn: 30,
    choices: [
      { label: "난민을 받아들인다", effects: { diplomacy: 8, economy: 2, approval: -6, environment: -3 },
        result: "일손이 부족하던 공장과 농장이 숨통을 텄습니다. 일부 지역에선 반대 시위가 열렸습니다." },
      { label: "국제 지원으로 캠프를 짓는다", effects: { diplomacy: 4, economy: 3, environment: -4, approval: -2 },
        result: "국제기구 자금으로 국경 캠프가 섰습니다. 캠프 주변 숲이 땔감으로 사라지고 있습니다." },
      { label: "국경을 닫는다", effects: { security: 5, approval: 3, diplomacy: -9 },
        result: "국경 철조망 앞의 난민 사진이 세계 신문 1면을 장식했습니다." }
    ]
  },
  {
    id: "b_dip_016", category: "diplomacy", speaker: "의전비서관", icon: "🎁",
    title: "외국 정상의 황당한 선물",
    text: "{title}님, 순방 온 외국 정상이 선물을 두고 갔습니다. 이번엔 살아 있는 낙타 두 마리와 순금 체스판입니다. 답례를 어떻게 할까요?",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "성대한 답례 선물을 보낸다", effects: { diplomacy: 4, economy: -2 },
        result: "답례로 보낸 전통 공예품이 상대국 국립박물관에 전시됐습니다." },
      { label: "선물을 경매해 기부한다", effects: { economy: 3, approval: 3, diplomacy: -3 },
        result: "체스판은 비싸게 팔렸습니다. 상대국은 '선물을 팔다니' 하고 서운해합니다." }
    ]
  },
  {
    id: "b_dip_017", category: "diplomacy", speaker: "수자원 대사", icon: "🏞️",
    title: "국경 강에 댐이 섭니다",
    text: "{title}님, 상류의 이웃 나라가 국경 강에 거대한 댐을 지었습니다. 우리 쪽 강물이 40% 줄어 하류 습지가 마르고 있습니다.",
    minTurn: 50,
    choices: [
      { label: "공동 수자원 협정을 맺는다", effects: { diplomacy: 6, environment: 3, economy: -2 },
        result: "방류량을 함께 정하기로 했습니다. 협정 비용 일부는 우리가 부담합니다." },
      { label: "댐 전력을 싸게 사며 눈감는다", effects: { economy: 5, environment: -5, approval: -3 },
        result: "전기요금은 내려갔습니다. 하류 습지의 철새는 올해 돌아오지 않았습니다." },
      { label: "국제재판소에 제소한다", effects: { approval: 4, environment: 2, diplomacy: -5 },
        result: "재판이 시작됐습니다. 판결까지는 몇 년이 걸리고, 이웃 나라와는 냉랭해졌습니다." }
    ]
  },
  {
    id: "b_dip_018", category: "diplomacy", speaker: "관광공사 사장", icon: "🛫",
    title: "관광 비자 면제 협정",
    text: "{title}님, 인구 대국인 강대국 B가 관광 비자를 서로 면제하자고 제안했습니다. 관광객이 연 500만 명 늘어날 거랍니다.",
    choices: [
      { label: "무비자를 허용한다", effects: { economy: 7, security: -3, environment: -3 }, gdp: 0.5,
        result: "관광버스가 끝없이 들어옵니다. 명소마다 쓰레기통이 넘칩니다." },
      { label: "단체 관광만 허용한다", effects: { economy: 3, approval: -2 },
        result: "관광객은 조금 늘었습니다. 개별 여행객은 '왜 우리만 안 되냐'고 항의합니다." },
      { label: "상호주의부터 요구한다", effects: { approval: 3, diplomacy: -3 },
        result: "협상이 길어지고 있습니다. 강대국 B 언론은 {country}를 '까다로운 나라'라 부릅니다." }
    ]
  },
  {
    id: "b_dip_019", category: "diplomacy", speaker: "외교부 장관", icon: "🌐",
    title: "우리 모델을 배우겠답니다",
    text: "{title}님, 그동안의 국정 운영이 해외에서 화제입니다. 30개국이 '{country} 모델'을 배우러 대표단을 보내겠다고 합니다.",
    minTurn: 60,
    choices: [
      { label: "국가 컨설팅을 수출한다", effects: { economy: 6, diplomacy: 4, approval: -3 },
        result: "정책 노하우가 수출 품목이 됐습니다. 공무원들이 출장 가느라 민원 처리가 늦어집니다." },
      { label: "무료로 공유한다", effects: { diplomacy: 7, economy: -2 },
        result: "{capital}에 국제 연수원이 문을 열었습니다. 개도국 공무원 수천 명이 다녀갑니다." },
      { label: "국가 기밀로 지킨다", effects: { security: 3, diplomacy: -4 },
        result: "'비결은 비밀'이라는 발표에 외신들은 고개를 갸웃했습니다." }
    ]
  },

  // ---- 정치 ----
  {
    id: "b_pol_013", category: "politics", speaker: "비서실장", icon: "📋",
    title: "국정 쇄신 개각 요구",
    text: "{title}님, 두 번째 임기가 시작됐는데 내각 얼굴이 그대로라는 지적이 많습니다. 여당도 '새 피'를 원합니다.",
    minTurn: 32, maxTurn: 45,
    choices: [
      { label: "전면 개각을 단행한다", effects: { approval: 6, security: -3, diplomacy: -2 },
        result: "장관 절반이 바뀌었습니다. 새 국방장관과 외교장관은 아직 업무 파악 중입니다." },
      { label: "경제통을 대거 기용한다", effects: { economy: 6, approval: -3, environment: -2 },
        result: "'성장 내각'이 출범했습니다. 환경부 장관 자리도 기업인 출신이 맡았습니다." },
      { label: "현 내각을 유지한다", effects: { economy: 2, approval: -5 },
        result: "정책은 안정적으로 이어집니다. 여론은 '불통'이라고 합니다." }
    ]
  },
  {
    id: "b_pol_014", category: "politics", speaker: "여당 원내대표", icon: "🏛️",
    title: "후계자를 정해 주십시오",
    text: "{title}님, 당에서 차기 지도자를 미리 정해 달라고 합니다. 측근, 경선, 아니면 깜짝 인물. 정권의 다음 10년이 걸린 문제입니다.",
    minTurn: 50, maxTurn: 85,
    choices: [
      { label: "최측근을 지명한다", effects: { security: 4, approval: -6 },
        result: "권력 승계는 안정적입니다. '상왕 정치'라는 비판이 쏟아졌습니다." },
      { label: "공개 경선에 맡긴다", effects: { approval: 5, security: -3 },
        result: "당내 경선이 뜨겁습니다. 후보들끼리 서로의 약점을 폭로하기 시작했습니다." },
      { label: "젊은 환경운동가를 발탁", effects: { environment: 5, approval: 3, economy: -3 },
        result: "29세 후계자 발표에 정치권이 발칵 뒤집혔습니다. 재계는 긴장하고 있습니다." }
    ]
  },
  {
    id: "b_pol_015", category: "politics", speaker: "민원비서관", icon: "📮",
    title: "이번 주의 황당 민원",
    text: "{title}님, 이번 주 국민 신문고 1위 민원입니다. '옆집 닭이 새벽 4시에 웁니다. 국가가 해결해 주십시오.' 공감이 2만 개 달렸습니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "생활 민원 전담팀을 만든다", effects: { approval: 3, economy: -2 },
        result: "전담팀이 출동해 닭에게 방음 닭장을 선물했습니다." },
      { label: "농촌 체험 관광으로 홍보한다", effects: { economy: 3, approval: -2, environment: -2 },
        result: "'새벽 닭 울음 체험' 민박이 대박 났습니다. 민원인은 이사를 갔습니다." }
    ]
  },
  {
    id: "b_pol_016", category: "politics", speaker: "정무수석", icon: "🎙️",
    title: "국회의원 특권 내려놓기",
    text: "{title}님, 국회의원 월급을 절반으로 깎고 특권 180가지를 없애자는 국민청원이 100만 명을 넘었습니다. 의원들은 당연히 싫어합니다.",
    choices: [
      { label: "법안을 밀어붙인다", effects: { approval: 7, economy: 2, security: -4 },
        result: "세비가 절반이 됐습니다. 보복하듯 국회가 국방 예산 심사를 미루고 있습니다." },
      { label: "흐지부지 넘긴다", effects: { security: 2, approval: -5 },
        result: "국회와의 관계는 원만합니다. 국민들은 '역시나'라고 합니다." }
    ]
  },
  {
    id: "b_pol_017", category: "politics", speaker: "비서실장", icon: "🗿",
    title: "동상을 세우자는 지지자들",
    text: "{title}님, 지지자 모임이 {capital} 광장에 30m짜리 금빛 동상을 세우겠다고 성금을 모았습니다. 이미 디자인 시안까지 왔습니다. 윙크하는 버전입니다.",
    minTurn: 75,
    choices: [
      { label: "감사히 세운다", effects: { security: 3, approval: -6, economy: -2 },
        result: "동상이 섰습니다. 다음 날 아침 누군가 동상에 우비를 입혀 놓았습니다." },
      { label: "동상 대신 숲을 만든다", effects: { approval: 5, environment: 4, economy: -2 },
        result: "광장에 '시민의 숲'이 생겼습니다. 동상 시안은 기념품 가게에서 팝니다." },
      { label: "대통령 테마파크로 키운다", effects: { economy: 5, approval: -3, environment: -3 },
        result: "'대통령 랜드' 개장 첫날 매진. 윙크 동상 앞에서 셀카 줄이 깁니다." }
    ]
  },

  // ---- 재난 ----
  {
    id: "b_dis_009", category: "disaster", speaker: "기상청장", icon: "☀️",
    title: "역대급 폭염 예보",
    text: "{title}님, 올여름 낮 기온이 45도까지 오른다는 예보입니다. 어르신과 야외 노동자가 특히 위험합니다.",
    choices: [
      { label: "쉼터를 전국에 연다", effects: { approval: 4, economy: -3, environment: 2 },
        result: "에어컨 쉼터 2만 곳이 문을 열었습니다. 온열 질환자가 절반으로 줄었습니다." },
      { label: "도심에 숲을 심는다", effects: { environment: 7, economy: -4, approval: -2 },
        result: "나무 100만 그루를 심었습니다. 그늘이 생기려면 5년은 걸립니다." },
      { label: "에어컨 보조금을 준다", effects: { approval: 5, economy: 3, environment: -6 },
        result: "에어컨이 불티나게 팔렸습니다. 전력 사용량과 실외기 열기도 기록을 세웠습니다." }
    ]
  },
  {
    id: "b_dis_010", category: "disaster", speaker: "소방청장", icon: "🚒",
    title: "정기 재난 대비 훈련",
    text: "{title}님, 분기별 재난 대비 훈련 날입니다. 전 국민이 20분간 대피하는 실전 훈련을 할지, 앱 알림으로 간단히 할지 정해 주십시오.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "실전처럼 훈련한다", effects: { security: 3, economy: -2 },
        result: "도시 전체가 20분 멈췄습니다. 실제 대피 시간이 30초 줄었습니다." },
      { label: "앱 알림으로 대신한다", effects: { economy: 2, security: -2 },
        result: "공장은 쉬지 않았습니다. 알림을 끝까지 읽은 사람은 12%였습니다." }
    ]
  },
  {
    id: "b_dis_011", category: "disaster", speaker: "화산연구소장", icon: "🌋",
    title: "잠자던 화산이 깨어납니다",
    text: "{title}님, 500년 동안 잠잠하던 화산 주변에서 하루 수백 번 지진이 일어납니다. 언제 터질지는 아무도 모릅니다.",
    minTurn: 40,
    choices: [
      { label: "주변 도시를 대피시킨다", effects: { approval: 4, economy: -5 },
        result: "주민 20만 명이 피난했습니다. 화산은 아직 조용합니다." },
      { label: "관측을 늘리고 지켜본다", effects: { economy: 4, approval: -3, environment: -2 },
        result: "공장과 농장은 정상 운영됩니다. 주민들은 밤마다 산을 쳐다봅니다." },
      { label: "화산 관광 상품을 판다", effects: { economy: 6, approval: -5, security: -2 },
        result: "'분화 직전 화산 투어'가 해외에서 화제입니다. 안전 요원이 턱없이 부족합니다." }
    ]
  }


]);
