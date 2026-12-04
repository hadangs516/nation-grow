// 결정 작가 B — 안보·외교·위기·세계 사건 결정 (SPEC.md 5-5)
// id 접두사 "db_", 플래그 접두사 "db_". v1 data/events-b.js(83개)를 v2 결정 형식으로 옮기고 새 결정을 더했다.
// notTags: 이 태그 중 하나라도 가진 나라에는 뜨지 않음 (예: 해군 사건 → landlocked 제외). 엔진에서 지원해야 한다.
window.DECISIONS = (window.DECISIONS || []).concat([

  // ===================== 안보 (v1 b_sec 변환) =====================
  {
    id: "db_sec_001", category: "security", speaker: "국방장관", icon: "🎖️",
    title: "장갑차 300대 수출 계약",
    text: "{title}님, 내전 중인 먼 나라 정부가 우리 장갑차 300대를 사겠다고 합니다. 방산업계는 건국 이래 최대 계약이라며 들떠 있습니다.",
    tags: ["tech", "superpower", "nuclear"],
    choices: [
      { label: "계약서에 서명한다", effects: { economy: 8, diplomacy: -6 }, gdp: 1.2,
        result: "방산 수출 신기록을 세웠습니다. 인권단체들은 '피 묻은 계약'이라며 반발했습니다.", setFlags: ["db_arms_deal"],
        ongoing: { months: 12, effects: { economy: 0.2 } } },
      { label: "인도적 장비만 판다", effects: { economy: 3, diplomacy: 2, approval: -2 },
        result: "구급차와 정찰 드론만 수출했습니다. 업계는 '반쪽 계약'이라며 아쉬워했습니다." },
      { label: "분쟁국 수출을 거절한다", effects: { diplomacy: 5, security: -2, economy: -2 },
        result: "국제사회는 박수를 보냈지만, 방산업체 주가는 크게 떨어졌습니다.",
        followups: [{ after: 6, text: "분쟁국 수출을 거절한 뒤 방산업체 두 곳이 감원을 발표했습니다.", tone: "bad", effects: { economy: -1 } }] }
    ]
  },
  {
    id: "db_sec_002", category: "security", speaker: "정보기관장", icon: "🕵️",
    title: "간첩을 잡았습니다",
    text: "{title}님, 국방연구소 연구원으로 위장한 외국 정보요원을 체포했습니다. {rival} 정보기관 소속으로 보이지만, 증거는 아직 반쯤입니다.",
    choices: [
      { label: "공개 기소한다", effects: { security: 6, approval: 4, diplomacy: -7 },
        result: "'간첩 검거' 속보에 여론은 환호했고, {rival:은} 우리 대사를 불러 항의했습니다.", setFlags: ["db_spy_caught"],
        followups: [{ after: 3, text: "{rival:이} 보복으로 우리 외교관 두 명을 추방했습니다.", tone: "bad", effects: { diplomacy: -2 } }] },
      { label: "조용히 추방한다", effects: { diplomacy: 3, security: -3, approval: -2 },
        result: "외교 마찰은 피했지만 '솜방망이 처리'라는 비판이 나왔습니다." },
      { label: "이중간첩으로 역이용한다", effects: { security: 8, approval: -2, diplomacy: -3 },
        result: "그를 우리 편으로 돌려세웠습니다. 적어도 지금은 그렇게 보였습니다.", setFlags: ["db_double_agent"] }
    ]
  },
  {
    id: "db_sec_003", category: "security", speaker: "합참의장", icon: "🪖",
    title: "열병식을 하고 싶습니다",
    text: "{title}님, 건군 기념일에 {capital} 도심을 탱크 200대로 가득 채우는 열병식을 열고 싶습니다. 장군들이 이번 행사를 위해 군화를 석 달째 닦고 있습니다.",
    choices: [
      { label: "성대하게 연다", effects: { security: 6, approval: 3, economy: -3, environment: -3 }, debt: 0.5,
        result: "하늘엔 전투기, 땅엔 탱크가 가득했습니다. 장군들은 감격의 눈물을 흘렸습니다.", setFlags: ["db_parade"] },
      { label: "드론 쇼로 대신한다", effects: { approval: 4, environment: 2, security: -3 },
        result: "드론 1만 대가 밤하늘에 국기를 그렸습니다. 장군들은 시무룩했습니다." },
      { label: "예산 낭비라며 취소한다", effects: { economy: 3, security: -5 },
        result: "합참의장은 회의 내내 한마디도 하지 않았습니다.",
        followups: [{ after: 4, text: "열병식 취소 뒤 군 내부에서 사기 저하를 걱정하는 목소리가 나왔습니다.", tone: "bad", effects: { security: -1 } }] }
    ]
  },
  {
    id: "db_sec_004", category: "security", speaker: "수도 시장", icon: "🏙️",
    title: "탱크가 도로를 부쉈습니다",
    text: "{title}님, 지난 열병식 때 지나간 탱크 때문에 {capital} 중심가 도로가 전부 깨졌습니다. 시민들은 출근길마다 '탱크 자국'을 밟고 다닙니다.",
    requires: ["db_parade"], minMonth: 6, weight: 2,
    choices: [
      { label: "국방 예산으로 보수한다", effects: { approval: 4, security: -4 },
        result: "도로는 매끈해졌고, 전투기 부품 구매는 내년으로 밀렸습니다." },
      { label: "시 예산으로 메우게 한다", effects: { security: 2, approval: -5 },
        result: "시장은 '열병식은 정부가 하고 청구서는 시민이 받느냐'며 반발했습니다." },
      { label: "장군들에게 삽을 들게 한다", effects: { approval: 7, security: -5 },
        result: "합참의장이 직접 아스팔트를 까는 사진이 올해 최고의 화제가 됐습니다." }
    ]
  },
  {
    id: "db_sec_005", category: "security", speaker: "사이버안보비서관", icon: "💻",
    title: "전력망이 해킹당했습니다",
    text: "{title}님, 정체불명의 해커가 전력 관제 시스템을 장악하고 몸값을 요구합니다. 이대로면 오늘 밤 {capital} 전체가 정전됩니다.",
    choices: [
      { label: "망을 끊고 수동 운영한다", effects: { security: 5, economy: -4 }, gdp: -0.8,
        result: "직원들이 손으로 스위치를 돌리며 버텼습니다. 공장 가동률은 반토막 났습니다." },
      { label: "몰래 몸값을 낸다", effects: { economy: 3, security: -7, approval: -3 },
        result: "불은 들어왔지만, 해커들 사이에 '잘 내주는 나라'로 소문이 났습니다.",
        followups: [{ after: 8, text: "같은 해커 조직이 이번에는 병원 전산망을 노렸다는 보고가 들어왔습니다.", tone: "bad", effects: { security: -3 } }] },
      { label: "화이트해커를 총동원한다", effects: { security: 4, approval: 2, diplomacy: -3 },
        result: "밤샘 끝에 시스템을 되찾았습니다. 대학생 해커 한 명이 일약 국민 영웅이 됐습니다.",
        ongoing: { months: 12, effects: { security: 0.2 } } }
    ]
  },
  {
    id: "db_sec_006", category: "security", speaker: "국방장관", icon: "🎖️",
    title: "병역 제도를 바꿀까요",
    text: "{title}님, 입대 인원이 매년 줄고 있습니다. 직업군인 중심으로 갈지, 의무 복무를 늘릴지 결정해 주셔야 합니다.",
    choices: [
      { label: "직업군인 중심으로 바꾼다", effects: { approval: 8, security: -8 }, debt: 1,
        result: "청년층은 환호했지만, 첫해 지원자는 목표의 60%에 그쳤습니다.",
        ongoing: { months: 24, effects: { security: 0.2 } } },
      { label: "의무 복무 기간을 늘린다", effects: { security: 8, approval: -9 },
        result: "병력은 채웠지만 입영 대상자들의 분노가 SNS를 뒤덮었습니다.",
        ongoing: { months: 12, growth: -0.2 } },
      { label: "현행을 유지하고 처우를 높인다", effects: { approval: 3, security: 2, economy: -4 }, debt: 1.5,
        result: "병사 월급이 크게 올랐습니다. 국방 예산표에 빨간 줄이 늘었습니다." }
    ]
  },
  {
    id: "db_sec_007", category: "security", speaker: "정보기관장", icon: "🕵️",
    title: "이중간첩이 삼중간첩이었습니다",
    text: "{title}님, 우리가 역이용하던 그 요원이 사실 제3국에도 정보를 팔고 있었습니다. 우리 쪽 정보가 어디까지 샜는지 아직 모릅니다.",
    requires: ["db_double_agent"], minMonth: 12, weight: 2,
    choices: [
      { label: "즉시 체포한다", effects: { security: 5, diplomacy: -4 },
        result: "체포 순간 그는 '다들 너무 진지하다'고 말했다고 전해졌습니다.", clearFlags: ["db_double_agent"] },
      { label: "사중간첩으로 만든다", effects: { security: 6, approval: -5 },
        result: "의회 청문회에서 의원들이 간첩 관계도를 그리다 화이트보드가 모자랐습니다.",
        followups: [{ after: 10, text: "사중간첩 작전이 언론에 새어 나가 정보기관장이 청문회에 불려 나갔습니다.", tone: "bad", effects: { approval: -2 } }] },
      { label: "모든 암호를 새로 바꾼다", effects: { security: 3, approval: -3 },
        result: "공무원 수십만 명이 비밀번호를 바꿨고, 절반은 벌써 잊어버렸습니다.", clearFlags: ["db_double_agent"] }
    ]
  },
  {
    id: "db_sec_008", category: "security", speaker: "합참의장", icon: "🪖",
    title: "방어선이 무너지고 있습니다",
    text: "{title}님, 장비는 낡았고 탈영병은 늘었습니다. 국경 너머 무장세력이 사흘째 경계선을 넘나들고 있습니다. 결단이 필요합니다.",
    when: { security: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "긴급 국방 예산을 푼다", effects: { security: 15, economy: -8 }, gdp: -1, debt: 3,
        result: "추가 예산 편성 사흘 만에 새 장비가 전방에 도착했습니다." },
      { label: "{ally}에 병력 파견을 요청한다", effects: { security: 12, diplomacy: 3, approval: -7 },
        result: "{ally} 병력이 도착했습니다. '주권은 어디 갔냐'는 시위가 열렸습니다.",
        ongoing: { months: 12, effects: { security: 0.3, approval: -0.2 } } },
      { label: "예비군을 총동원한다", effects: { security: 10, approval: -6, economy: -2 }, gdp: -0.6,
        result: "회사원들이 군복을 꺼내 입고 전방으로 향했습니다. 사무실이 텅 비었습니다." }
    ]
  },
  {
    id: "db_sec_009", category: "security", speaker: "경호실장", icon: "🕶️",
    title: "장군들의 수상한 모임",
    text: "{title}님, 요즘 군 수뇌부가 밤마다 따로 모인다는 첩보입니다. 군의 힘이 너무 커졌다는 말이 군 안팎에서 나오고, 쿠데타 소문까지 돕니다.",
    when: { security: ">80" }, weight: 2,
    choices: [
      { label: "군 수뇌부를 전격 교체한다", effects: { security: -10, approval: 5, diplomacy: 3 },
        result: "장성 여러 명이 하루 만에 물러났습니다. 군은 조용해졌지만 사기도 떨어졌습니다." },
      { label: "국방장관을 민간인으로 바꾼다", effects: { security: -6, approval: 6 },
        result: "문민 통제가 강화됐습니다. 장군들은 새 장관의 군사 용어 실수를 하나하나 세기 시작했습니다." },
      { label: "모른 척 넘어간다", effects: { security: 4, approval: -8, diplomacy: -3 },
        result: "외신은 {country:을} '장군들이 진짜 주인인 나라'라고 보도했습니다.",
        followups: [{ after: 6, text: "군 수뇌부가 국방 예산 배분에 공개적으로 이의를 제기했습니다.", tone: "bad", effects: { approval: -2 } }] }
    ]
  },
  {
    id: "db_sec_010", category: "security", speaker: "해양경찰청장", icon: "⚓",
    title: "불법 조업 어선단 출몰",
    text: "{title}님, {power} 국적 원양 어선 수백 척이 우리 바다에서 싹쓸이 조업을 하고 있습니다. 어민들은 해경이 뭘 하느냐고 분통을 터뜨립니다.",
    notTags: ["landlocked"],
    choices: [
      { label: "전부 나포한다", effects: { security: 5, approval: 4, diplomacy: -6 },
        result: "어선 40척을 나포했습니다. {power} 정부는 '과잉 대응'이라며 항의했습니다." },
      { label: "경고 방송만 한다", effects: { diplomacy: 3, approval: -5 },
        result: "어선들은 경고 방송을 배경음악 삼아 조업을 계속했습니다.",
        ongoing: { months: 12, effects: { environment: -0.2 } } },
      { label: "공동 어업 협정을 맺는다", effects: { diplomacy: 5, approval: -4, environment: 2 },
        result: "조업 구역을 나눴습니다. 어민들은 '바다를 반 내줬다'며 불만을 터뜨렸습니다." }
    ]
  },
  {
    id: "db_sec_011", category: "security", speaker: "경찰청장", icon: "👮",
    title: "AI 감시 카메라 도입",
    text: "{title}님, 얼굴을 자동으로 인식하는 AI 카메라로 범죄를 30% 줄일 수 있습니다. 다만 국민 한 명 한 명의 동선이 모두 기록됩니다.",
    choices: [
      { label: "전국에 설치한다", effects: { security: 7, approval: -7 }, debt: 0.5,
        result: "범죄율은 떨어졌고, 마스크와 선글라스 판매량은 치솟았습니다.",
        ongoing: { months: 24, effects: { security: 0.2, approval: -0.1 } } },
      { label: "범죄 다발 지역에만 둔다", effects: { security: 3, approval: -2 },
        result: "시범 지역에서 소매치기가 사라졌습니다. 옆 동네로 옮겨 갔다는 말도 나왔습니다." },
      { label: "도입하지 않는다", effects: { approval: 3, security: -3 },
        result: "시민단체는 환영했고, 경찰은 '손발이 묶였다'며 아쉬워했습니다." }
    ]
  },
  {
    id: "db_sec_012", category: "security", speaker: "천문연구원장", icon: "📡",
    title: "외계 신호가 잡혔습니다",
    text: "{title}님, 전파망원경에 규칙적인 신호가 잡혔습니다. 자연 현상으로는 설명이 안 됩니다. 정말로 누군가 우리를 부르고 있는 것 같습니다.",
    choices: [
      { label: "국민 공모로 답장을 쓴다", effects: { approval: 8, security: -5 },
        result: "응모작 1위는 '안녕하세요, 맛집 추천해 드릴까요?'였고, 그대로 송신했습니다.", setFlags: ["db_alien_reply"] },
      { label: "일급 기밀로 묻어 둔다", effects: { security: 4, approval: -4 },
        result: "기밀은 지켰지만, 인터넷에는 '정부가 외계인을 숨긴다'는 음모론이 폭발했습니다." },
      { label: "국제 공동 연구로 넘긴다", effects: { diplomacy: 5, approval: -2 },
        result: "세계 과학자들이 몰려왔습니다. 국민들은 '우리 신호인데'라며 섭섭해했습니다.",
        followups: [{ after: 12, text: "국제 공동 연구팀이 신호 분석 논문을 냈습니다. {country} 천문대가 세계 과학계의 주목을 받았습니다.", tone: "good", effects: { diplomacy: 2 } }] }
    ]
  },
  {
    id: "db_sec_013", category: "security", speaker: "국방장관", icon: "🎖️",
    title: "외국군 기지 임대 제안",
    text: "{title}님, {power:이} 남쪽 해안의 섬에 해군 기지를 빌려 쓰고 싶어 합니다. 임대료가 국방 예산의 3분의 1입니다. 주민들은 산호초와 어장이 걱정이라고 합니다.",
    notTags: ["landlocked", "superpower"],
    choices: [
      { label: "기지를 빌려준다", effects: { economy: 8, security: 4, environment: -6, approval: -6 }, gdp: 0.6,
        result: "임대료가 국고로 들어왔습니다. 섬 앞바다에 {power} 군함과 준설선이 들어섰습니다.",
        ongoing: { months: 36, effects: { economy: 0.2 } },
        followups: [{ after: 12, text: "기지 주변에서 외국 병사와 주민 사이의 다툼이 처음 보도됐습니다.", tone: "bad", effects: { approval: -2 } }] },
      { label: "환경 조건을 달아 빌려준다", effects: { economy: 5, environment: -2, approval: -3 },
        result: "산호초 보호 구역을 피해 기지를 짓기로 했습니다. 임대료는 조금 깎였습니다.",
        ongoing: { months: 36, effects: { economy: 0.1 } } },
      { label: "단호히 거절한다", effects: { approval: 4, diplomacy: -5 },
        result: "'우리 땅은 우리가 지킨다'는 여론이 높았습니다. {power:은} 서운한 기색을 감추지 않았습니다." }
    ]
  },
  {
    id: "db_sec_014", category: "security", speaker: "방위사업청장", icon: "🏭",
    title: "국산 전투기 첫 수출",
    text: "{title}님, 20년 걸려 만든 국산 전투기를 사겠다는 나라가 나타났습니다. {partner:이} 첫 구매 후보인데, 값을 크게 깎아 달라고 합니다.",
    tags: ["tech", "superpower", "nuclear"], minMonth: 60,
    choices: [
      { label: "할인해서 판다", effects: { economy: 5, diplomacy: 4, security: -4 },
        result: "첫 수출 계약이 성사됐습니다. 핵심 기술 일부가 함께 넘어갔다는 지적도 나왔습니다.",
        ongoing: { months: 24, effects: { economy: 0.15 } } },
      { label: "제값을 고집한다", effects: { economy: 8, diplomacy: -4 }, gdp: 0.8,
        result: "끈질긴 협상 끝에 정가로 팔았습니다. 상대국은 다음 거래는 없다며 투덜댔습니다." },
      { label: "우리 공군에 먼저 배치한다", effects: { security: 6, economy: -3 }, debt: 1,
        result: "최신 전투기가 우리 하늘을 지키게 됐습니다. 수출은 다음 기회로 미뤘습니다." }
    ]
  },
  {
    id: "db_sec_015", category: "security", speaker: "환경장관", icon: "🎯",
    title: "사격장 땅이 오염됐습니다",
    text: "{title}님, 50년 된 군 사격장 주변 흙에서 기준치 30배의 중금속이 나왔습니다. 근처 마을 주민들이 사격장을 옮기라고 요구합니다.",
    choices: [
      { label: "사격장을 옮기고 정화한다", effects: { environment: 6, approval: 4, economy: -4, security: -3 }, debt: 1,
        result: "정화 작업이 시작됐습니다. 새 사격장 후보지 주민들도 반대 현수막을 걸었습니다.",
        ongoing: { months: 24, effects: { environment: 0.2 } } },
      { label: "부지를 팔아 신도시로 개발한다", effects: { economy: 7, environment: -3, security: -4 }, gdp: 0.5,
        result: "사격장 터에 아파트 3만 가구가 들어서게 됐습니다. 정화는 건설사가 '알아서' 하기로 했습니다.",
        followups: [{ after: 18, text: "신도시 입주 예정지 흙에서 중금속이 다시 검출돼 입주가 미뤄졌습니다.", tone: "bad", effects: { approval: -3 } }] },
      { label: "그대로 운영한다", effects: { security: 4, environment: -6, approval: -3 },
        result: "훈련은 계속됐습니다. 마을 우물에는 '식수 사용 금지' 표지판이 붙었습니다." }
    ]
  },
  {
    id: "db_sec_016", category: "security", speaker: "합참의장", icon: "🤖",
    title: "AI 전투 로봇을 배치할까요",
    text: "{title}님, 스스로 판단해 움직이는 무인 전투 로봇이 완성됐습니다. 국경 경비 병력을 절반으로 줄일 수 있습니다. 문제는 누가 방아쇠를 당기느냐입니다.",
    tags: ["tech", "superpower"], minMonth: 90,
    choices: [
      { label: "국경에 배치한다", effects: { security: 9, approval: -4, diplomacy: -5 },
        result: "로봇 경비대가 국경에 섰습니다. 첫날 야생 사슴 세 마리에게 경고 방송을 했습니다.",
        followups: [{ after: 8, text: "무인 로봇이 오작동으로 국경 순찰 차량을 막아 세운 일이 알려져 논란이 됐습니다.", tone: "bad", effects: { approval: -2 } }] },
      { label: "국제 금지 조약을 제안한다", effects: { diplomacy: 7, security: -4 },
        result: "{country:이} 'AI 무기 금지 조약'을 주도하게 됐습니다. 군은 아쉬워했습니다." },
      { label: "기술을 민간에 판다", effects: { economy: 7, security: -3, approval: -2 }, gdp: 0.6,
        result: "전투 로봇 기술로 만든 물류 로봇이 크게 성공했습니다. 원래 용도를 아는 사람들은 찜찜해했습니다.",
        ongoing: { months: 24, growth: 0.2 } }
    ]
  },
  {
    id: "db_sec_017", category: "security", speaker: "국방부 대변인", icon: "✈️",
    title: "훈련 소음 민원이 또 왔습니다",
    text: "{title}님, 공군 기지 주변 주민들이 야간 비행 훈련 소음 때문에 잠을 못 잔다고 합니다. 이번 달에만 민원이 800건입니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "야간 훈련을 줄인다", effects: { approval: 3, environment: 2, security: -3 },
        result: "밤이 조용해졌습니다. 조종사들의 야간 비행 시간은 줄었습니다." },
      { label: "장병 외출을 늘려 상권을 살린다", effects: { economy: 3, approval: 2, security: -2 },
        result: "기지 앞 식당 매출이 두 배가 됐고, 민원 절반이 사라졌습니다." },
      { label: "훈련은 그대로 한다", effects: { security: 3, approval: -3 },
        result: "전투력은 유지됐습니다. 주민들은 귀마개를 단체로 주문했습니다." }
    ]
  },
  {
    id: "db_sec_018", category: "security", speaker: "관세청장", icon: "🚨",
    title: "국경 밀수 조직 적발",
    text: "{title}님, 무기와 마약을 {neighbor} 쪽 국경 너머로 나르던 대형 밀수 조직을 찾아냈습니다. 창고에서 압수한 명품 시계만 1만 개입니다.",
    notTags: ["island"],
    choices: [
      { label: "국경 장벽을 세운다", effects: { security: 7, environment: -5, economy: -3 }, debt: 1.5,
        result: "국경 200km에 장벽을 세우기 시작했습니다. 야생동물 이동 통로가 끊겼다는 비판도 나왔습니다.",
        ongoing: { months: 24, effects: { security: 0.15 } } },
      { label: "압수품을 경매에 부친다", effects: { economy: 5, security: 2, approval: -3 },
        result: "'밀수품 경매'에 사람들이 몰렸습니다. 국가가 장물 장사를 하느냐는 비아냥도 들렸습니다." },
      { label: "{neighbor} 경찰과 합동 단속한다", effects: { security: 4, diplomacy: 4, approval: -2 },
        result: "합동 수사로 조직 두목을 잡았습니다. 외국 경찰이 우리 땅을 누빈다는 불만도 나왔습니다." }
    ]
  },
  {
    id: "db_sec_019", category: "security", speaker: "해군참모총장", icon: "⚓",
    title: "훈련 중 보물선을 발견했습니다",
    text: "{title}님, 잠수함 훈련 중에 300년 전 침몰한 보물선을 찾았습니다. 금화가 가득합니다. 그런데 {neighbor:이} 자기 조상의 배라며 소유권을 주장합니다.",
    notTags: ["landlocked"], minMonth: 80,
    choices: [
      { label: "인양해 박물관에 둔다", effects: { economy: 6, approval: 5, diplomacy: -6 }, gdp: 0.4,
        result: "보물선 박물관에 관람객이 몰렸습니다. {neighbor:은} 반환 소송을 냈습니다.",
        followups: [{ after: 12, text: "보물선 박물관 관람객이 100만 명을 넘었습니다.", tone: "good", effects: { economy: 1 } }] },
      { label: "{neighbor:과} 공동 인양한다", effects: { diplomacy: 6, economy: 3, approval: -3 },
        result: "금화를 반씩 나눴습니다. '왜 우리가 찾은 걸 나누느냐'는 목소리도 나왔습니다." },
      { label: "다이빙 관광지로 만든다", effects: { economy: 4, environment: -4, diplomacy: -2 },
        result: "난파선 다이빙 투어가 인기를 끌었습니다. 주변 바다는 관광 보트로 붐볐습니다.",
        ongoing: { months: 24, effects: { economy: 0.1, environment: -0.1 } } }
    ]
  },

  // ===================== 외교 (v1 b_dip 변환) =====================
  {
    id: "db_dip_001", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "우리 무기가 분쟁 현장에",
    text: "{title}님, 국제 인권단체 보고서에 민간인 피해 현장 사진이 실렸습니다. 사진 속 장갑차에 우리 회사 로고가 선명합니다.",
    requires: ["db_arms_deal"], minMonth: 16, weight: 3,
    choices: [
      { label: "사과하고 수출을 끊는다", effects: { diplomacy: 8, economy: -5 }, gdp: -0.5,
        result: "{country} 정부가 공식 사과했습니다. 방산업계는 위약금 폭탄을 맞았습니다.", clearFlags: ["db_arms_deal"] },
      { label: "계약은 계약이라며 버틴다", effects: { economy: 4, diplomacy: -10, approval: -3 },
        result: "국제회의에서 {country} 대표단 옆자리가 텅 비었습니다.",
        followups: [{ after: 6, text: "여러 나라가 {country} 방산 부품 수입을 보류했습니다.", tone: "bad", effects: { economy: -2, diplomacy: -2 } }] },
      { label: "진상 조사단을 보낸다", effects: { diplomacy: 3, approval: -3 },
        result: "조사단이 출국했습니다. '시간 끌기'라는 비판과 '신중하다'는 평가가 엇갈렸습니다." }
    ]
  },
  {
    id: "db_dip_002", category: "diplomacy", speaker: "정보기관장", icon: "🕵️",
    title: "포로 교환 제안",
    text: "{title}님, {rival} 쪽에서 연락이 왔습니다. 자기들이 억류 중인 우리 기자 두 명과 지난번 잡힌 그 요원을 맞바꾸자고 합니다.",
    requires: ["db_spy_caught"], minMonth: 10, weight: 3,
    choices: [
      { label: "교환에 응한다", effects: { approval: 7, diplomacy: 4, security: -5 },
        result: "제3국 공항에서 교환이 이뤄졌습니다. 기자들은 무사히 가족 품에 안겼습니다.", clearFlags: ["db_spy_caught"] },
      { label: "간첩은 못 내준다", effects: { security: 4, approval: -6 },
        result: "원칙은 지켰지만, 기자들의 가족이 {title} 관저 앞에서 1인 시위를 시작했습니다.",
        followups: [{ after: 6, text: "억류된 기자 한 명이 건강 악화로 병원에 옮겨졌다는 소식이 전해졌습니다.", tone: "bad", effects: { approval: -3 } }] }
    ]
  },
  {
    id: "db_dip_003", category: "diplomacy", speaker: "외교부 의전장", icon: "🐾",
    title: "희귀 동물을 빌려준답니다",
    text: "{title}님, {power:이} 우호의 상징으로 자기 나라의 국보급 희귀 동물 한 쌍을 빌려주겠다고 합니다. 귀엽긴 한데, 대여료와 사육비가 만만치 않습니다.",
    choices: [
      { label: "감사히 받는다", effects: { diplomacy: 6, approval: 5, economy: -3, environment: -2 },
        result: "희귀 동물 입국 생중계 시청률이 40%를 찍었습니다. 동물원 앞 줄이 2km나 됐습니다.", setFlags: ["db_panda"],
        ongoing: { months: 12, effects: { approval: 0.15 } } },
      { label: "정중히 사양한다", effects: { economy: 2, diplomacy: -5 },
        result: "{power} 외교부는 '매우 유감'이라는 짧은 논평을 냈습니다." }
    ]
  },
  {
    id: "db_dip_004", category: "diplomacy", speaker: "동물원장", icon: "🐾",
    title: "희귀 동물이 외교 사고를 쳤습니다",
    text: "{title}님, 큰일입니다. 기념 촬영 중에 그 희귀 동물이 대여국 대사의 바지를 물어뜯었습니다. 그것도 생중계로요.",
    requires: ["db_panda"], minMonth: 8, weight: 3,
    choices: [
      { label: "동물 대신 공식 사과한다", effects: { diplomacy: 3, approval: -4 },
        result: "사과문이 나가자 '동물은 잘못 없다' 서명운동에 30만 명이 몰렸습니다." },
      { label: "그 장면으로 기념품을 판다", effects: { economy: 5, approval: 3, diplomacy: -5 },
        result: "'바지 문 동물' 인형이 품절됐습니다. 대사는 아직 화가 덜 풀렸습니다." },
      { label: "대사에게 새 바지를 선물한다", effects: { diplomacy: 4, approval: -3, economy: -2 },
        result: "명품 바지 영수증이 공개돼 '바지 외교'라는 말이 유행했습니다." }
    ]
  },
  {
    id: "db_dip_005", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "경제 블록 줄 세우기",
    text: "{title}님, {power:이} 주도하는 경제 블록에 들어오라는 압박이 거셉니다. 경쟁 진영은 우리가 가입하면 무역 보복을 하겠다고 경고합니다. 한쪽을 고르면 다른 쪽이 등을 돌릴 겁니다.",
    notTags: ["superpower"],
    choices: [
      { label: "{power} 블록에 들어간다", effects: { economy: 6, security: 3, diplomacy: -5 }, gdp: 0.8,
        result: "{power:과}의 교역은 늘었고, 경쟁 진영 국가들은 우리 농산물 통관을 갑자기 '검역'으로 묶었습니다.",
        ongoing: { months: 24, growth: 0.3 } },
      { label: "경쟁 진영과 손잡는다", effects: { economy: 5, diplomacy: 2, security: -6 }, gdp: 0.6,
        result: "경쟁 진영의 투자가 쏟아졌습니다. {power:은} 우리와의 군사 협력을 '재검토'하겠다고 밝혔습니다." },
      { label: "줄타기 외교를 계속한다", effects: { diplomacy: 4, economy: -3, security: -2 },
        result: "양쪽 모두에게 미움도 사랑도 받지 못하는 상태가 이어졌습니다." }
    ]
  },
  {
    id: "db_dip_006", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "국제 사회에서 고립됐습니다",
    text: "{title}님, 각국이 대사를 불러들이고 있고 제재 결의안이 표결을 앞두고 있습니다. 이대로면 {country:은} 국제무대의 외딴섬이 됩니다.",
    when: { diplomacy: "<30" }, weight: 3, repeatable: true,
    choices: [
      { label: "특사단을 총파견한다", effects: { diplomacy: 12, economy: -4, approval: -3 },
        result: "특사단이 20개국을 돌며 고개를 숙였습니다. 제재 결의안 표결이 연기됐습니다." },
      { label: "국제 요구를 모두 받아들인다", effects: { diplomacy: 15, approval: -10, security: -3 },
        result: "제재는 피했지만 '굴욕 외교' 현수막이 {capital} 광장을 덮었습니다." },
      { label: "국제 원조를 크게 늘린다", effects: { diplomacy: 10, economy: -6 }, gdp: -0.8, debt: 2,
        result: "{country}의 의약품과 식량이 세계 곳곳에 도착했습니다. 분위기가 조금 풀렸습니다.",
        ongoing: { months: 12, effects: { diplomacy: 0.2 } } }
    ]
  },
  {
    id: "db_dip_007", category: "diplomacy", speaker: "국제기구 특사", icon: "🕊️",
    title: "평화 회담을 중재해 주세요",
    text: "{title}님, {country}의 외교력이 세계 최고 수준이라는 평가입니다. 먼 대륙에서 10년째 싸우는 두 나라가 {capital}에서라면 만나겠다고 합니다.",
    when: { diplomacy: ">80" }, minMonth: 12, weight: 2,
    choices: [
      { label: "우리 수도에서 회담을 연다", effects: { diplomacy: 7, approval: 4, economy: 2, security: -5, environment: -2 },
        result: "세계 언론이 {capital:로} 몰려들었습니다. 경호 인력은 사흘째 퇴근을 못 했습니다.", setFlags: ["db_peace_summit"] },
      { label: "정중히 사양한다", effects: { economy: 2, diplomacy: -5 },
        result: "회담은 다른 나라로 갔습니다. '평화의 도시'라는 타이틀도 함께 넘어갔습니다." }
    ]
  },
  {
    id: "db_dip_008", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "회담이 의자 때문에 멈췄습니다",
    text: "{title}님, 평화 회담이 사흘째 열리지 못하고 있습니다. 양측 대표가 상대방 의자가 3cm 더 높다며 입장을 거부하고 있습니다.",
    requires: ["db_peace_summit"], minMonth: 20, weight: 3,
    choices: [
      { label: "똑같은 의자를 새로 맞춘다", effects: { diplomacy: 6, economy: -2 },
        result: "장인이 밤새 만든 쌍둥이 의자 덕에 회담이 재개됐습니다. 의자는 박물관에 보내기로 했습니다.", clearFlags: ["db_peace_summit"],
        followups: [{ after: 6, text: "{capital} 회담에서 두 나라가 휴전 합의문에 서명했습니다. {country}의 중재가 세계 언론의 찬사를 받았습니다.", tone: "good", effects: { diplomacy: 4, approval: 2 } }] },
      { label: "둘 다 바닥에 앉힌다", effects: { diplomacy: 8, approval: -3 },
        result: "방석 회담이 성사됐습니다. '{title}님이 가구점 사장이냐'는 야유도 나왔습니다.", clearFlags: ["db_peace_summit"] },
      { label: "결렬을 선언한다", effects: { diplomacy: -8, economy: 2 },
        result: "두 대표는 각자 높은 의자를 들고 귀국했습니다.", clearFlags: ["db_peace_summit"] }
    ]
  },
  {
    id: "db_dip_009", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "대지진 구호 요청",
    text: "{title}님, {partner}에 대지진이 나 사망자가 수만 명에 이릅니다. 그 나라 정부가 우리에게 구호를 요청했습니다.",
    choices: [
      { label: "대규모 구호대를 보낸다", effects: { diplomacy: 8, economy: -3, security: -2 },
        result: "{country} 구조견 한 마리가 생존자 12명을 찾아내 세계적인 스타가 됐습니다.",
        followups: [{ after: 12, text: "지진 피해국이 감사의 뜻으로 우리 기업에 재건 사업 우선권을 줬습니다.", tone: "good", effects: { economy: 2 } }] },
      { label: "성금만 보낸다", effects: { diplomacy: 2, economy: -1, approval: -3 },
        result: "'통장 외교'라는 비아냥과 '현실적'이라는 평가가 갈렸습니다." },
      { label: "국내 사정상 거절한다", effects: { economy: 3, diplomacy: -6 },
        result: "피해국 언론은 {country:을} '도움이 필요할 때 사라진 친구'라고 불렀습니다." }
    ]
  },
  {
    id: "db_dip_010", category: "diplomacy", speaker: "천문연구원장", icon: "📡",
    title: "외계에서 답장이 왔습니다",
    text: "{title}님, 놀라지 마십시오. 외계에서 답장이 왔습니다. 우리가 보낸 메시지의 맞춤법만 빨간 줄로 고쳐서 그대로 돌려보냈습니다.",
    requires: ["db_alien_reply"], minMonth: 30, weight: 3,
    choices: [
      { label: "전 세계에 공개한다", effects: { approval: 6, diplomacy: 4, security: -5 },
        result: "인류 최초의 외계 교신은 '첨삭'이었습니다. 세계는 웃었고, 국방부는 긴장했습니다." },
      { label: "국어 교육 예산을 늘린다", effects: { approval: 4, economy: -3 },
        result: "'외계인에게 부끄럽지 않은 맞춤법' 캠페인이 전국 학교에서 시작됐습니다.",
        ongoing: { months: 12, effects: { approval: 0.1 } } },
      { label: "답장의 답장을 보낸다", effects: { approval: 5, economy: 3, security: -7 },
        result: "우주 관광 기념품이 불티나게 팔렸습니다. 천문대 앞에 텐트촌이 생겼습니다." }
    ]
  },
  {
    id: "db_dip_011", category: "diplomacy", speaker: "영사국장", icon: "🛂",
    title: "자국민이 해외에서 억류됐습니다",
    text: "{title}님, {neighbor} 공항에서 {country} 관광객 5명이 '반입 금지 기념품' 소지로 붙잡혔습니다. 문제의 기념품은 말린 육포였습니다.",
    choices: [
      { label: "정부 전용기를 보낸다", effects: { approval: 6, diplomacy: -6 },
        result: "관광객들이 전용기로 귀국했습니다. {neighbor:은} '내정 간섭'이라며 불쾌해했습니다." },
      { label: "조용한 외교로 푼다", effects: { diplomacy: 4, approval: -4 },
        result: "2주 만에 석방됐습니다. 육포는 끝내 돌려받지 못했습니다." }
    ]
  },
  {
    id: "db_dip_012", category: "diplomacy", speaker: "의전비서관", icon: "🍽️",
    title: "정상회의 의장국이 됐습니다",
    text: "{title}님, 내년 국제 정상회의가 {capital}에서 열립니다. 30개국 정상을 어떻게 대접할지 정해 주십시오.",
    minMonth: 20, maxMonth: 160,
    choices: [
      { label: "최고급으로 대접한다", effects: { diplomacy: 8, economy: -3, environment: -4 }, debt: 0.5,
        result: "만찬 메뉴가 각국 신문 1면에 실렸습니다. 청구서는 아직 아무도 보지 않았습니다.",
        followups: [{ after: 3, text: "정상회의 비용을 정산해 보니 예산을 두 배 넘게 초과한 것으로 드러났습니다.", tone: "bad", effects: { approval: -2 } }] },
      { label: "검소한 친환경 회의로 연다", effects: { diplomacy: 4, environment: 4, approval: -3 },
        result: "재활용 종이 명패와 채식 만찬을 내놨습니다. '초라하다'와 '세련됐다'는 평이 반반이었습니다." },
      { label: "온라인으로 진행한다", effects: { economy: 3, diplomacy: -6 },
        result: "한 정상이 음소거를 못 풀어 10분간 혼자 연설했습니다." }
    ]
  },
  {
    id: "db_dip_013", category: "diplomacy", speaker: "통상교섭본부장", icon: "🤝",
    title: "자유무역협정 타결 직전",
    text: "{title}님, {partner} 등 15개국이 참여하는 자유무역협정이 서명만 남겨 두고 있습니다. 수출길은 활짝 열리지만, 농민과 환경단체는 반대합니다.",
    choices: [
      { label: "바로 서명한다", effects: { economy: 8, approval: -5, environment: -3 }, gdp: 1,
        result: "협정 발효 첫 달 수출이 12% 늘었습니다. 농민들은 트랙터를 몰고 수도로 몰려왔습니다.",
        ongoing: { months: 24, growth: 0.4 } },
      { label: "환경 조항을 넣고 서명한다", effects: { economy: 4, environment: 3, diplomacy: -3 },
        result: "협상이 석 달 늦어졌지만 '가장 친환경적인 무역협정'이라는 평을 받았습니다.",
        ongoing: { months: 24, growth: 0.2 } },
      { label: "서명을 미룬다", effects: { approval: 3, economy: -3 },
        result: "농촌은 안도했습니다. 다른 나라들은 {country:을} 빼고 먼저 출발했습니다." }
    ]
  },
  {
    id: "db_dip_014", category: "diplomacy", speaker: "기후환경대사", icon: "🌍",
    title: "기후 정상회의 감축 목표",
    text: "{title}님, 세계 기후 정상회의에서 각국이 탄소 감축 목표를 발표합니다. 우리 차례가 다가옵니다. 숫자 하나에 공장 수백 곳의 운명이 걸려 있습니다.",
    minMonth: 40,
    choices: [
      { label: "야심 찬 목표를 발표한다", effects: { environment: 9, diplomacy: 6, economy: -6 }, gdp: -0.5,
        result: "기립박수를 받았습니다. 귀국하자 재계 단체들이 줄줄이 면담을 요청했습니다.",
        ongoing: { months: 36, effects: { environment: 0.2 }, growth: -0.2 } },
      { label: "현실적인 목표를 낸다", effects: { environment: 3, economy: 2, diplomacy: -2 },
        result: "'무난하다'는 평가였습니다. 환경단체는 '무난한 게 문제'라고 했습니다." },
      { label: "성장이 먼저라며 거부한다", effects: { economy: 7, environment: -6, diplomacy: -6 }, gdp: 0.5,
        result: "공장은 쌩쌩 돌아갔습니다. 회의장에서 {country} 대표는 '올해의 화석상'을 받았습니다." }
    ]
  },
  {
    id: "db_dip_015", category: "diplomacy", speaker: "외교장관", icon: "⛺",
    title: "국경에 몰려온 난민 10만 명",
    text: "{title}님, {neighbor} 국경 지대의 무력 충돌을 피해 난민 10만 명이 우리 국경에 몰려왔습니다. 국제사회가 {country}의 결정을 지켜보고 있습니다.",
    notTags: ["island"], minMonth: 60,
    choices: [
      { label: "난민을 받아들인다", effects: { diplomacy: 8, economy: 2, approval: -6, environment: -3 },
        result: "일손이 부족하던 공장과 농장이 숨통을 텄습니다. 일부 지역에선 반대 시위가 열렸습니다.",
        ongoing: { months: 24, growth: 0.2 },
        followups: [{ after: 12, text: "정착한 난민 출신 청년들이 첫 창업 박람회를 열었습니다.", tone: "good", effects: { economy: 1 } }] },
      { label: "국제 지원으로 캠프를 짓는다", effects: { diplomacy: 4, economy: 3, environment: -4, approval: -2 },
        result: "국제기구 자금으로 국경 캠프가 섰습니다. 캠프 주변 숲이 땔감으로 사라지기 시작했습니다." },
      { label: "국경을 닫는다", effects: { security: 5, approval: 3, diplomacy: -9 },
        result: "국경 철조망 앞의 난민 사진이 세계 신문 1면을 장식했습니다." }
    ]
  },
  {
    id: "db_dip_016", category: "diplomacy", speaker: "의전비서관", icon: "🎁",
    title: "외국 정상의 황당한 선물",
    text: "{title}님, 순방 온 {partner} 정상이 선물을 두고 갔습니다. 이번엔 살아 있는 낙타 두 마리와 순금 체스판입니다. 답례를 어떻게 할까요?",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "성대한 답례 선물을 보낸다", effects: { diplomacy: 4, economy: -2 },
        result: "답례로 보낸 전통 공예품이 상대국 국립박물관에 전시됐습니다." },
      { label: "선물을 경매해 기부한다", effects: { economy: 3, approval: 3, diplomacy: -3 },
        result: "체스판은 비싸게 팔렸습니다. 상대국은 '선물을 팔다니' 하며 서운해했습니다." }
    ]
  },
  {
    id: "db_dip_017", category: "diplomacy", speaker: "수자원 대사", icon: "🏞️",
    title: "국경 강에 댐이 섭니다",
    text: "{title}님, 상류의 {neighbor:이} 국경 강에 거대한 댐을 지었습니다. 우리 쪽 강물이 40% 줄어 하류 습지가 마르고 있습니다.",
    notTags: ["island"], minMonth: 100,
    choices: [
      { label: "공동 수자원 협정을 맺는다", effects: { diplomacy: 6, environment: 3, economy: -2 },
        result: "방류량을 함께 정하기로 했습니다. 협정 비용 일부는 우리가 부담했습니다." },
      { label: "댐 전력을 싸게 사며 눈감는다", effects: { economy: 5, environment: -5, approval: -3 },
        result: "전기요금은 내려갔습니다. 하류 습지의 철새는 올해 돌아오지 않았습니다.",
        ongoing: { months: 24, effects: { environment: -0.15 } } },
      { label: "국제재판소에 제소한다", effects: { approval: 4, environment: 2, diplomacy: -5 },
        result: "재판이 시작됐습니다. 판결까지 몇 년이 걸리고, {neighbor:과}의 관계는 냉랭해졌습니다.",
        followups: [{ after: 24, text: "국제재판소가 국경 강 분쟁에서 우리 쪽 주장을 일부 받아들였습니다.", tone: "good", effects: { environment: 2, approval: 2 } }] }
    ]
  },
  {
    id: "db_dip_018", category: "diplomacy", speaker: "관광공사 사장", icon: "🛫",
    title: "관광 비자 면제 협정",
    text: "{title}님, {power:이} 관광 비자를 서로 면제하자고 제안했습니다. 관광객이 해마다 수백만 명 늘어날 거라고 합니다.",
    choices: [
      { label: "무비자를 허용한다", effects: { economy: 7, security: -3, environment: -3 }, gdp: 0.5,
        result: "관광버스가 끝없이 들어왔습니다. 명소마다 쓰레기통이 넘쳤습니다.",
        ongoing: { months: 24, effects: { economy: 0.15, environment: -0.1 } } },
      { label: "단체 관광만 허용한다", effects: { economy: 3, approval: -2 },
        result: "관광객은 조금 늘었습니다. 개별 여행객들은 '왜 우리만 안 되냐'며 항의했습니다." },
      { label: "상호주의부터 요구한다", effects: { approval: 3, diplomacy: -3 },
        result: "협상이 길어졌습니다. {power} 언론은 {country:을} '까다로운 나라'라고 불렀습니다." }
    ]
  },
  {
    id: "db_dip_019", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "우리 모델을 배우겠답니다",
    text: "{title}님, 그동안의 국정 운영이 해외에서 화제입니다. 30개국이 '{country} 모델'을 배우러 대표단을 보내겠다고 합니다.",
    minMonth: 120,
    choices: [
      { label: "국가 컨설팅을 수출한다", effects: { economy: 6, diplomacy: 4, approval: -3 },
        result: "정책 노하우가 수출 품목이 됐습니다. 공무원들이 출장을 다니느라 민원 처리가 늦어졌습니다." },
      { label: "무료로 공유한다", effects: { diplomacy: 7, economy: -2 },
        result: "{capital}에 국제 연수원이 문을 열었습니다. 개발도상국 공무원 수천 명이 다녀갔습니다.",
        ongoing: { months: 24, effects: { diplomacy: 0.15 } } },
      { label: "국가 기밀로 지킨다", effects: { security: 3, diplomacy: -4 },
        result: "'비결은 비밀'이라는 발표에 외신들은 고개를 갸웃했습니다." }
    ]
  },

  // ===================== 정치 (v1 b_pol 변환) =====================
  {
    id: "db_pol_001", category: "politics", speaker: "비서실장", icon: "📋",
    title: "장관 자녀 입시 비리",
    text: "{title}님, 교육장관의 자녀가 가짜 봉사활동 서류로 명문대에 들어갔다는 의혹이 터졌습니다. 하필 장관이 '공정 입시'를 내건 사람입니다.",
    choices: [
      { label: "즉시 경질한다", effects: { approval: 6, economy: -2 },
        result: "장관이 하루 만에 물러났습니다. 교육 개혁안은 원점으로 돌아갔습니다." },
      { label: "끝까지 감싼다", effects: { approval: -9, economy: 2 },
        result: "개혁은 이어졌지만, 지지율 그래프가 절벽처럼 꺾였습니다.",
        ongoing: { months: 6, effects: { approval: -0.3 } } },
      { label: "독립 특검에 맡긴다", effects: { approval: 3, economy: -2 },
        result: "특검이 출범했습니다. 결과가 나올 때까지 매일 뉴스가 쏟아졌습니다.",
        followups: [{ after: 3, text: "특검이 장관 자녀의 서류 위조를 확인했습니다. 장관은 결국 물러났습니다.", tone: "neutral", effects: { approval: 2 } }] }
    ]
  },
  {
    id: "db_pol_002", category: "politics", speaker: "홍보수석", icon: "📰",
    title: "가짜뉴스 처벌법",
    text: "{title}님, 정부를 겨냥한 가짜뉴스가 넘쳐납니다. 집권당이 허위 보도에 최대 5배 배상을 물리는 법안을 냈는데, 언론계는 '입틀막 법'이라고 부릅니다.",
    choices: [
      { label: "법안을 통과시킨다", effects: { security: 4, approval: -3, diplomacy: -5 },
        result: "가짜뉴스는 줄었습니다. 진짜 뉴스도 같이 줄었습니다.", setFlags: ["db_press_law"] },
      { label: "법안을 막는다", effects: { diplomacy: 4, approval: 3, security: -3 },
        result: "언론단체가 감사 성명을 냈습니다. 집권당 의원들의 표정은 굳었습니다." },
      { label: "팩트체크 기관만 지원한다", effects: { approval: 2, economy: -2 },
        result: "독립 팩트체크 센터가 문을 열었습니다. 첫 검증 대상은 정부 발표였습니다.",
        ongoing: { months: 12, effects: { approval: 0.1 } } }
    ]
  },
  {
    id: "db_pol_003", category: "politics", speaker: "외교장관", icon: "🌐",
    title: "언론자유지수 최하위권",
    text: "{title}님, 국제 언론자유지수가 발표됐는데 {country:이} 지난해보다 40계단 떨어졌습니다. 외신 기자단은 지국 철수를 검토하고 있습니다.",
    requires: ["db_press_law"], minMonth: 16, weight: 3,
    choices: [
      { label: "그 법을 폐지한다", effects: { diplomacy: 7, approval: 3, security: -4 },
        result: "법을 폐지하자 외신 지국들이 짐을 다시 풀었습니다.", clearFlags: ["db_press_law"] },
      { label: "순위가 엉터리라고 반박한다", effects: { security: 2, diplomacy: -8 },
        result: "정부 반박문 자체가 해외 토픽 기사가 됐습니다.",
        followups: [{ after: 6, text: "외신 지국 두 곳이 {capital}에서 철수했습니다.", tone: "bad", effects: { diplomacy: -2 } }] }
    ]
  },
  {
    id: "db_pol_004", category: "politics", speaker: "집권당 원내대표", icon: "🏛️",
    title: "임기 연장 개헌안",
    text: "{title}님, 집권당이 연임 제한을 한 번 더 늘리는 개헌안을 준비했습니다. '{title}님 같은 분은 더 오래 하셔야 한다'는 게 명분입니다.",
    gov: ["single", "limited"], minMonth: 30, maxMonth: 150,
    choices: [
      { label: "개헌을 밀어붙인다", effects: { security: 5, approval: -12, diplomacy: -6 },
        result: "개헌안이 의회를 통과했습니다. 그날 밤 {capital} 광장에 사람들이 모이기 시작했습니다.", setFlags: ["db_term_amend", "gov_amend"],
        ongoing: { months: 12, effects: { approval: -0.2 } } },
      { label: "국민투표에 부친다", effects: { approval: 4, economy: -3 },
        result: "국민투표 결과 반대가 68%였습니다. 개헌은 무산됐지만 절차는 지켰다는 평가를 받았습니다." },
      { label: "단칼에 거절한다", effects: { approval: 8, security: -4 },
        result: "'권력을 내려놓은 지도자'라는 헤드라인이 실렸습니다. 측근들은 섭섭한 눈치였습니다." }
    ]
  },
  {
    id: "db_pol_005", category: "politics", speaker: "경찰청장", icon: "👮",
    title: "광장을 채운 100만 시민",
    text: "{title}님, 개헌 반대 시위대가 100만 명을 넘었습니다. {capital} 도심이 완전히 멈췄고, 일부는 {title} 관저 쪽으로 행진하고 있습니다.",
    gov: ["single", "limited"], requires: ["db_term_amend"], minMonth: 30, weight: 3,
    choices: [
      { label: "개헌을 철회한다", effects: { approval: 10, security: -6 },
        result: "철회 발표 순간 광장에서 환호성이 터졌습니다. 집권당은 큰 혼란에 빠졌습니다.", clearFlags: ["db_term_amend", "gov_amend"] },
      { label: "강경 진압한다", effects: { security: 8, approval: -15, diplomacy: -8 },
        result: "광장은 비었지만, 그 장면은 세계 모든 뉴스의 첫 화면이 됐습니다.",
        ongoing: { months: 12, effects: { approval: -0.2 } },
        followups: [{ after: 6, text: "강경 진압 책임자 처벌을 요구하는 국제 인권단체 보고서가 나왔습니다.", tone: "bad", effects: { diplomacy: -3 } }] },
      { label: "사과하고 대화를 제안한다", effects: { approval: 5, security: -4 },
        result: "시민 대표단과의 생중계 대화가 새벽 4시까지 이어졌습니다." }
    ]
  },
  {
    id: "db_pol_006", category: "politics", speaker: "정무수석", icon: "🎙️",
    title: "야당 대표 단식 12일째",
    text: "{title}님, 야당 대표가 의회 앞 천막에서 12일째 단식 중입니다. 요구는 예산안 전면 재검토입니다. 천막 옆에는 지지자들이 보낸 생수 상자가 쌓이고 있습니다.",
    gov: ["single", "limited", "parliament", "open"],
    choices: [
      { label: "직접 찾아가 대화한다", effects: { approval: 5, economy: -3 },
        result: "두 사람이 천막 안에서 1시간 대화했습니다. 예산 일부가 조정됐습니다." },
      { label: "무시한다", effects: { economy: 2, approval: -6 },
        result: "단식이 20일을 넘기자 여론이 야당 쪽으로 기울기 시작했습니다.",
        ongoing: { months: 4, effects: { approval: -0.3 } } },
      { label: "옆에 천막을 치고 같이 굶는다", effects: { approval: 7, economy: -2, security: -3 },
        result: "사상 초유의 '맞단식'이었습니다. 사흘 만에 둘 다 쓰러져 같은 병실에서 합의문을 썼습니다." }
    ]
  },
  {
    id: "db_pol_007", category: "politics", speaker: "문화체육장관", icon: "🏅",
    title: "국제 스포츠 대회에 도전할까요",
    text: "{title}님, 국제 종합 스포츠 대회 유치 신청 마감이 다음 달입니다. {capital:이} 유력 후보로 꼽힙니다. 다만 경기장을 짓는 데만 막대한 돈이 듭니다.",
    maxMonth: 110,
    choices: [
      { label: "유치에 올인한다", effects: { approval: 6, diplomacy: 5, economy: -3, environment: -4 }, gdp: 0.8, debt: 4,
        result: "{capital} 대회 유치가 확정됐습니다. 거리마다 축제가 벌어졌습니다.", setFlags: ["db_olympics"],
        ongoing: { months: 24, growth: 0.3 } },
      { label: "깔끔하게 포기한다", effects: { economy: 3, approval: -4 },
        result: "체육계는 실망했고, 재정 당국은 조용히 안도했습니다." }
    ]
  },
  {
    id: "db_pol_008", category: "politics", speaker: "재무장관", icon: "💸",
    title: "대회 청구서가 도착했습니다",
    text: "{title}님, 축제는 끝났고 청구서가 왔습니다. 경기장 12곳의 유지비만 해마다 막대하고, 빚은 그대로입니다. 썰매 경기장은 지금 야생동물 쉼터가 됐습니다.",
    requires: ["db_olympics"], minMonth: 30, weight: 3,
    choices: [
      { label: "공공 체육시설로 바꾼다", effects: { approval: 3, economy: -5 }, gdp: -0.5, debt: 1,
        result: "시민들이 대회 수영장에서 아쿠아로빅을 하게 됐습니다. 적자는 계속됐습니다.", clearFlags: ["db_olympics"] },
      { label: "세금을 올려 갚는다", effects: { economy: 4, approval: -9 }, debt: -2,
        result: "'대회세'가 신설됐습니다. 금메달의 감동이 빠르게 식었습니다.", clearFlags: ["db_olympics"] },
      { label: "경기장을 팔아치운다", effects: { economy: 6, approval: -4, environment: -4 }, debt: -1,
        result: "주경기장이 초대형 쇼핑몰로 바뀌게 됐습니다. 성화대는 주차장 표지판이 됐습니다.", clearFlags: ["db_olympics"] }
    ]
  },
  {
    id: "db_pol_009", category: "politics", speaker: "정책실장", icon: "📑",
    title: "공약을 지키라는 압박",
    text: "{title}님, 취임 때 내건 '전 국민 기본 수당' 공약을 언제 지키느냐는 질문이 쏟아집니다. 재무부는 돈이 없다고 합니다.",
    gov: ["single", "limited", "parliament", "open"], minMonth: 6, maxMonth: 50,
    choices: [
      { label: "공약대로 지급한다", effects: { approval: 9, economy: -8 }, gdp: -0.6, debt: 3,
        result: "첫 지급일, 전통시장이 북적였습니다. 국가 부채 시계도 빨라졌습니다.",
        ongoing: { months: 12, effects: { approval: 0.15 } } },
      { label: "단계적으로 지급한다", effects: { approval: 2, economy: -3 }, debt: 1,
        result: "올해는 노인과 청년부터 지급했습니다. 나머지는 '형편을 봐서'라고 했습니다." },
      { label: "공약 폐기를 선언한다", effects: { economy: 4, approval: -10 },
        result: "'빈 약속'이라는 조롱이 일주일 내내 인터넷을 달궜습니다." }
    ]
  },
  {
    id: "db_pol_010", category: "politics", speaker: "감사원장", icon: "🔍",
    title: "측근의 비자금 장부",
    text: "{title}님, 국책사업 하청 과정에서 비자금 장부가 나왔습니다. 장부 맨 앞에 {title}님의 오랜 측근 이름이 적혀 있습니다.",
    minMonth: 80,
    choices: [
      { label: "측근을 수사에 넘긴다", effects: { approval: 7, security: -4 },
        result: "'성역 없는 수사'라는 헤드라인이 실렸습니다. 측근 세력이 하나둘 등을 돌렸습니다." },
      { label: "조용히 덮는다", effects: { security: 3, approval: -10 },
        result: "장부는 사라졌지만, 사진이 이미 기자들 손에 있었습니다.",
        followups: [{ after: 4, text: "덮었던 비자금 장부 사진이 탐사보도로 공개됐습니다.", tone: "bad", effects: { approval: -4 } }] },
      { label: "반부패 기구를 새로 만든다", effects: { approval: 4, economy: -3 },
        result: "새 반부패청이 출범했습니다. 첫 사건은 바로 그 측근이었습니다.",
        ongoing: { months: 24, effects: { approval: 0.1, economy: 0.05 } } }
    ]
  },
  {
    id: "db_pol_011", category: "politics", speaker: "선거대책위원장", icon: "📺",
    title: "생방송 맞토론",
    text: "{title}님, 야당 대표와의 생방송 맞토론이 오늘 밤입니다. 지지율이 박빙이라 한 방이 필요합니다.",
    gov: ["single", "limited", "parliament", "open"], minMonth: 24,
    choices: [
      { label: "선심성 공약을 쏟아낸다", effects: { approval: 8, economy: -7 }, gdp: -0.4, debt: 1,
        result: "토론 90분 동안 공약 47개가 나왔습니다. 재무장관은 시청 중 두통약을 먹었습니다." },
      { label: "정책 토론에 집중한다", effects: { economy: 3, approval: -2 },
        result: "전문가들은 '가장 알찬 토론'이라 평했고, 시청자들은 '졸렸다'고 했습니다." },
      { label: "깜짝 춤을 선보인다", effects: { approval: 6, diplomacy: -4 },
        result: "춤 영상 조회수가 5천만을 넘었습니다. 외신은 '{country} 정치는 오디션인가'라고 썼습니다." }
    ]
  },
  {
    id: "db_pol_012", category: "politics", speaker: "디지털소통비서관", icon: "📱",
    title: "공식 계정에 고양이 사진이",
    text: "{title}님, 죄송합니다. 제 실수로 {title}님 공식 계정에 제 고양이 사진이 올라갔습니다. 그런데 '좋아요'가 300만 개입니다.",
    choices: [
      { label: "사과하고 삭제한다", effects: { diplomacy: 2, approval: -3 },
        result: "삭제 뒤 '고양이를 돌려달라' 해시태그가 세계 트렌드에 올랐습니다." },
      { label: "고양이를 명예 대변인으로 임명한다", effects: { approval: 9, diplomacy: -4, security: -2 },
        result: "고양이 대변인의 첫 브리핑은 하품이었습니다. 시청률은 최고였습니다." },
      { label: "매주 반려동물을 올린다", effects: { approval: 5, diplomacy: -2 },
        result: "'금요일의 반려동물' 코너가 생겼습니다. 정책 홍보 영상 조회수는 여전히 바닥이었습니다.",
        ongoing: { months: 12, effects: { approval: 0.1 } } }
    ]
  },
  {
    id: "db_pol_013", category: "politics", speaker: "비서실장", icon: "📋",
    title: "국정 쇄신 개각 요구",
    text: "{title}님, 집권 중반을 넘겼는데 내각 얼굴이 그대로라는 지적이 많습니다. 집권 세력 안에서도 '새 피'를 원합니다.",
    minMonth: 64, maxMonth: 90,
    choices: [
      { label: "전면 개각을 단행한다", effects: { approval: 6, security: -3, diplomacy: -2 },
        result: "장관 절반이 바뀌었습니다. 새 국방장관과 외교장관은 아직 업무를 파악하는 중입니다." },
      { label: "경제통을 대거 기용한다", effects: { economy: 6, approval: -3, environment: -2 },
        result: "'성장 내각'이 출범했습니다. 환경장관 자리도 기업인 출신이 맡았습니다.",
        ongoing: { months: 24, effects: { environment: -0.1 }, growth: 0.3 } },
      { label: "현 내각을 유지한다", effects: { economy: 2, approval: -5 },
        result: "정책은 안정적으로 이어졌습니다. 여론은 '불통'이라고 했습니다." }
    ]
  },
  {
    id: "db_pol_014", category: "politics", speaker: "집권당 원내대표", icon: "🏛️",
    title: "후계자를 정해 주십시오",
    text: "{title}님, 집권 세력이 차기 지도자를 미리 정해 달라고 합니다. 측근, 경선, 아니면 깜짝 인물. 정권의 다음 10년이 걸린 문제입니다.",
    minMonth: 100, maxMonth: 170,
    choices: [
      { label: "최측근을 지명한다", effects: { security: 4, approval: -6 },
        result: "권력 승계 구도는 안정됐습니다. '상왕 정치'라는 비판이 쏟아졌습니다." },
      { label: "공개 경선에 맡긴다", effects: { approval: 5, security: -3 },
        result: "당내 경선이 뜨거워졌습니다. 후보들끼리 서로의 약점을 폭로하기 시작했습니다." },
      { label: "젊은 환경운동가를 발탁한다", effects: { environment: 5, approval: 3, economy: -3 },
        result: "29세 후계자 발표에 정치권이 발칵 뒤집혔습니다. 재계는 긴장했습니다." }
    ]
  },
  {
    id: "db_pol_015", category: "politics", speaker: "민원비서관", icon: "📮",
    title: "이번 주의 황당 민원",
    text: "{title}님, 이번 주 정부 민원 게시판 1위 민원입니다. '옆집 닭이 새벽 4시에 웁니다. 국가가 해결해 주십시오.' 공감이 2만 개 달렸습니다.",
    repeatable: true, weight: 0.5,
    choices: [
      { label: "생활 민원 전담팀을 만든다", effects: { approval: 3, economy: -2 },
        result: "전담팀이 출동해 닭에게 방음 닭장을 선물했습니다." },
      { label: "농촌 체험 관광으로 홍보한다", effects: { economy: 3, approval: -2, environment: -2 },
        result: "'새벽 닭 울음 체험' 민박이 대박이 났습니다. 민원인은 이사를 갔습니다." }
    ]
  },
  {
    id: "db_pol_016", category: "politics", speaker: "정무수석", icon: "🎙️",
    title: "의원 특권 내려놓기",
    text: "{title}님, 의원 월급을 절반으로 깎고 특권 180가지를 없애자는 국민청원이 100만 명을 넘었습니다. 의원들은 당연히 싫어합니다.",
    gov: ["single", "limited", "parliament", "open"],
    choices: [
      { label: "법안을 밀어붙인다", effects: { approval: 7, economy: 2, security: -4 },
        result: "세비가 절반이 됐습니다. 보복하듯 의회가 국방 예산 심사를 미뤘습니다." },
      { label: "흐지부지 넘긴다", effects: { security: 2, approval: -5 },
        result: "의회와의 관계는 원만했습니다. 국민들은 '역시나'라고 했습니다." }
    ]
  },
  {
    id: "db_pol_017", category: "politics", speaker: "비서실장", icon: "🗿",
    title: "동상을 세우자는 지지자들",
    text: "{title}님, 지지자 모임이 {capital} 광장에 30m짜리 금빛 동상을 세우겠다며 성금을 모았습니다. 디자인 시안까지 왔습니다. 윙크하는 버전입니다.",
    minMonth: 150,
    choices: [
      { label: "감사히 세운다", effects: { security: 3, approval: -6, economy: -2 },
        result: "동상이 섰습니다. 다음 날 아침 누군가 동상에 우비를 입혀 놓았습니다." },
      { label: "동상 대신 숲을 만든다", effects: { approval: 5, environment: 4, economy: -2 },
        result: "광장에 '시민의 숲'이 생겼습니다. 동상 시안은 기념품 가게에서 팔렸습니다.",
        ongoing: { months: 24, effects: { environment: 0.1 } } },
      { label: "테마파크로 키운다", effects: { economy: 5, approval: -3, environment: -3 },
        result: "'{title} 랜드' 개장 첫날 표가 매진됐습니다. 윙크 동상 앞 셀카 줄이 길었습니다." }
    ]
  },

  // ===================== 위기·재난 (v1 b_dis 변환) =====================
  {
    id: "db_cri_001", category: "crisis", speaker: "행정안전장관", icon: "🏚️",
    title: "규모 7.0 대지진",
    text: "{title}님, {city}에 규모 7.0 지진이 발생했습니다. 건물 수백 채가 무너졌고 지금도 잔해 속에 사람들이 있습니다.",
    tags: ["disaster"],
    choices: [
      { label: "군을 투입해 총력 구조한다", effects: { approval: 6, security: -5, economy: -3 }, gdp: -1,
        result: "군 병력 3만 명이 투입됐습니다. 구조 영상에 국민들이 함께 울었습니다." },
      { label: "국제 구조대를 요청한다", effects: { diplomacy: 5, approval: -4 },
        result: "{partner} 등 15개국 구조대가 도착했습니다. '우리 힘으로는 안 되느냐'는 목소리도 나왔습니다." },
      { label: "내진 재건에 예산을 쏟는다", effects: { approval: 4, economy: -6, environment: -3 }, gdp: -1, debt: 4,
        result: "모든 학교와 병원을 내진 설계로 다시 짓기로 했습니다. 국가 부채가 크게 늘었습니다.",
        ongoing: { months: 24, growth: 0.3 },
        followups: [{ after: 24, text: "내진 보강을 마친 학교들이 여진을 무사히 견뎌 냈습니다.", tone: "good", effects: { approval: 3 } }] }
    ]
  },
  {
    id: "db_cri_002", category: "crisis", speaker: "기상청장", icon: "🌀",
    title: "초대형 태풍 북상",
    text: "{title}님, 관측 사상 가장 강한 태풍이 이틀 뒤 상륙합니다. 해안 주민 50만 명을 대피시킬지 결정해야 합니다.",
    notTags: ["landlocked"],
    choices: [
      { label: "해안 주민을 강제 대피시킨다", effects: { approval: 5, economy: -5 }, gdp: -0.4,
        result: "대피는 성공했고 인명 피해는 거의 없었습니다. 항구와 공장은 사흘 멈췄습니다." },
      { label: "대피는 권고만 한다", effects: { economy: 2, approval: -8 },
        result: "공장은 돌았지만, 해안 마을 피해가 커지며 '정부는 어디 있었나'라는 비판이 쏟아졌습니다.",
        followups: [{ after: 2, text: "태풍 피해 조사에서 대피 권고가 늦었다는 감사 결과가 나왔습니다.", tone: "bad", effects: { approval: -3 } }] }
    ]
  },
  {
    id: "db_cri_003", category: "crisis", speaker: "질병관리청장", icon: "🦠",
    title: "신종 감염병 확산",
    text: "{title}님, 정체를 알 수 없는 호흡기 감염병이 퍼지고 있습니다. 확진자가 하루 두 배씩 늘어납니다.",
    minMonth: 20,
    choices: [
      { label: "전면 봉쇄한다", effects: { environment: 4, approval: -4, economy: -10 }, gdp: -2.5,
        result: "거리가 텅 비었습니다. 확산은 멈췄고, 하늘은 맑아졌고, 가게들은 문을 닫았습니다.",
        followups: [{ after: 4, text: "봉쇄가 풀리자 거리와 가게에 사람들이 돌아왔습니다.", tone: "good", effects: { economy: 3 } }] },
      { label: "자율 방역에 맡긴다", effects: { economy: 3, approval: -8, diplomacy: -3 },
        result: "경제는 돌아갔지만, 여러 나라가 {country} 국민의 입국을 막기 시작했습니다." },
      { label: "백신을 선구매한다", effects: { approval: 6, economy: -5, diplomacy: -3 }, debt: 1.5,
        result: "전 국민 분량의 백신을 확보했습니다. '백신 사재기'라는 국제 비판도 받았습니다." }
    ]
  },
  {
    id: "db_cri_004", category: "crisis", speaker: "산림청장", icon: "🔥",
    title: "대형 산불이 번집니다",
    text: "{title}님, 강풍을 탄 산불이 사흘째 꺼지지 않고 있습니다. 불길이 마을 쪽으로 향하고 있습니다.",
    choices: [
      { label: "공군 헬기까지 동원한다", effects: { environment: 5, security: -5 },
        result: "군 헬기 80대가 하늘을 덮었습니다. 불길은 잡혔고, 전투 대비 태세는 잠시 비었습니다." },
      { label: "소방 인력만으로 막는다", effects: { economy: 2, environment: -8 },
        result: "불은 일주일 만에 꺼졌습니다. 축구장 3만 개 넓이의 숲이 사라졌습니다.",
        ongoing: { months: 12, effects: { environment: -0.15 } } },
      { label: "마을을 비우고 방화선을 친다", effects: { environment: 5, approval: -8 },
        result: "숲은 대부분 지켰지만, 집을 잃은 주민들이 정부를 원망했습니다." }
    ]
  },
  {
    id: "db_cri_005", category: "crisis", speaker: "수자원공사 사장", icon: "🏜️",
    title: "100년 만의 가뭄",
    text: "{title}님, 저수율이 10% 아래로 떨어졌습니다. 이대로면 다음 달부터 {capital}의 수돗물이 끊깁니다.",
    choices: [
      { label: "제한 급수를 시행한다", effects: { environment: 5, approval: -6 },
        result: "격일 급수가 시작됐습니다. 물 배급소 앞에 긴 줄이 섰습니다." },
      { label: "대규모 용수 시설을 짓는다", effects: { approval: 5, economy: -5, environment: -4 }, debt: 2,
        result: "지하수 관정과 정수 시설을 서둘러 지었습니다. 전기요금 고지서가 무서워졌습니다." },
      { label: "인공강우를 시도한다", effects: { approval: 3, economy: -2, diplomacy: -3 },
        result: "비가 조금 내렸습니다. {neighbor:은} '우리 구름을 훔쳐 갔다'며 항의했습니다." }
    ]
  },
  {
    id: "db_cri_006", category: "crisis", speaker: "수도 시장", icon: "🌧️",
    title: "기록적 폭우로 도심 침수",
    text: "{title}님, 시간당 140mm 폭우로 {capital} 도심 저지대와 지하차도 30곳이 잠겼습니다. 저지대 주택가 피해가 특히 큽니다.",
    choices: [
      { label: "대심도 배수터널을 짓는다", effects: { approval: 5, environment: 2, economy: -6 }, gdp: -0.5, debt: 2,
        result: "10년짜리 공사가 시작됐습니다. 다음 우기 전에는 끝나지 않습니다.",
        followups: [{ after: 30, text: "대심도 배수터널 1단계가 완공돼 올해 집중호우를 무사히 넘겼습니다.", tone: "good", effects: { approval: 3 } }] },
      { label: "피해 보상금만 준다", effects: { approval: 3, economy: -3, environment: -2 },
        result: "보상금은 빨리 나갔습니다. 같은 동네가 내년에도 잠길 거라는 전망이 나왔습니다." }
    ]
  },
  {
    id: "db_cri_007", category: "crisis", speaker: "농업장관", icon: "🦗",
    title: "메뚜기 떼가 몰려옵니다",
    text: "{title}님, {neighbor} 쪽에서 수십억 마리 메뚜기 떼가 날아오고 있습니다. 지나간 자리엔 풀 한 포기 남지 않습니다.",
    regions: ["africa", "middle_east", "south_asia", "central_asia"],
    choices: [
      { label: "살충제를 공중 살포한다", effects: { economy: 3, environment: -8 },
        result: "메뚜기는 사라졌습니다. 꿀벌과 새들도 같이 사라졌습니다.",
        ongoing: { months: 12, effects: { environment: -0.1 } } },
      { label: "메뚜기 요리 축제를 연다", effects: { approval: 5, economy: -3 },
        result: "'메뚜기 튀김 먹고 나라 지키자' 축제에 50만 명이 왔습니다. 밭은 이미 털린 뒤였습니다." },
      { label: "천적 새를 들여온다", effects: { environment: 3, economy: -2, approval: -2 },
        result: "찌르레기 10만 마리를 들여왔습니다. 빨래에 새똥이 떨어진다는 민원이 폭주했습니다." }
    ]
  },
  {
    id: "db_cri_008", category: "crisis", speaker: "원자력안전위원장", icon: "☢️",
    title: "원전 냉각 장치 이상",
    text: "{title}님, 동부 원전 냉각 장치에서 이상 신호가 감지됐습니다. 아직 누출은 없지만, 가동을 멈추면 전력이 15% 부족해집니다.",
    tags: ["tech", "superpower", "nuclear", "aging", "eu"],
    choices: [
      { label: "즉시 가동을 중단한다", effects: { environment: 4, economy: -6 }, gdp: -0.5,
        result: "원전이 멈췄습니다. 여름 내내 공공기관 에어컨이 26도로 고정됐습니다." },
      { label: "점검하며 계속 돌린다", effects: { economy: 3, environment: -5, approval: -4 },
        result: "전력은 지켰지만 인근 주민들이 생수와 마스크를 사재기했습니다.",
        followups: [{ after: 6, text: "원전 인근 주민들이 운영 중단을 요구하는 집단 소송을 냈습니다.", tone: "bad", effects: { approval: -2 } }] },
      { label: "전국 원전을 공개 점검한다", effects: { approval: 5, economy: -4, diplomacy: 3 },
        result: "점검 과정을 실시간으로 공개했습니다. 국제기구가 투명성을 높이 평가했습니다." }
    ]
  },
  {
    id: "db_cri_009", category: "crisis", speaker: "기상청장", icon: "☀️",
    title: "역대급 폭염 예보",
    text: "{title}님, 올여름 낮 기온이 45도까지 오른다는 예보입니다. 노인과 야외 노동자가 특히 위험합니다.",
    choices: [
      { label: "쉼터를 전국에 연다", effects: { approval: 4, economy: -3, environment: 2 },
        result: "냉방 쉼터 2만 곳이 문을 열었습니다. 온열 질환자가 절반으로 줄었습니다." },
      { label: "도심에 숲을 심는다", effects: { environment: 7, economy: -4, approval: -2 },
        result: "나무 100만 그루를 심었습니다. 그늘이 생기려면 5년은 걸립니다.",
        ongoing: { months: 36, effects: { environment: 0.1 } } },
      { label: "에어컨 보조금을 준다", effects: { approval: 5, economy: 3, environment: -6 },
        result: "에어컨이 불티나게 팔렸습니다. 전력 사용량도 기록을 세웠습니다." }
    ]
  },
  {
    id: "db_cri_010", category: "crisis", speaker: "소방청장", icon: "🚒",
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
    id: "db_cri_011", category: "crisis", speaker: "화산연구소장", icon: "🌋",
    title: "잠자던 화산이 깨어납니다",
    text: "{title}님, 500년 동안 잠잠하던 화산 주변에서 하루 수백 번 지진이 일어납니다. 언제 터질지는 아무도 모릅니다.",
    tags: ["disaster", "island"], minMonth: 80,
    choices: [
      { label: "주변 도시를 대피시킨다", effects: { approval: 4, economy: -5 },
        result: "주민 20만 명이 피난했습니다. 화산은 아직 조용합니다.",
        followups: [{ after: 5, text: "화산이 작은 분화를 일으켰지만, 미리 대피한 덕분에 인명 피해는 없었습니다.", tone: "good", effects: { approval: 3 } }] },
      { label: "관측을 늘리고 지켜본다", effects: { economy: 4, approval: -3, environment: -2 },
        result: "공장과 농장은 정상 운영됐습니다. 주민들은 밤마다 산을 쳐다봤습니다." },
      { label: "화산 관광 상품을 판다", effects: { economy: 6, approval: -5, security: -2 },
        result: "'분화 직전 화산 투어'가 해외에서 화제가 됐습니다. 안전 요원은 턱없이 부족했습니다." }
    ]
  },

  // ===================== 나라 성격별 (v1 b_cty 변환) =====================
  {
    id: "db_tag_001", category: "diplomacy", speaker: "통상교섭본부장", icon: "📦",
    title: "최대 수출국의 관세 폭탄",
    text: "{title}님, 우리 물건을 가장 많이 사 주던 {partner:이} {country} 제품에 25% 관세를 매기겠다고 발표했습니다. 수출 기업들 주가가 폭락하고 있습니다.",
    tags: ["export"],
    choices: [
      { label: "보복 관세로 맞선다", effects: { approval: 5, economy: -5, diplomacy: -6 }, gdp: -1,
        result: "'자존심 관세'에 여론은 환호했지만, 무역 전쟁이 시작됐습니다.",
        ongoing: { months: 12, growth: -0.4 } },
      { label: "협상 테이블에 앉는다", effects: { diplomacy: 4, economy: -2, approval: -4 },
        result: "관세율을 10%로 낮췄습니다. 대신 상대국 농산물 시장을 열어 줬습니다." },
      { label: "새 시장을 개척한다", effects: { diplomacy: 5, economy: -2 }, gdp: -0.3,
        result: "통상 사절단이 20개국을 돌았습니다. 효과가 나려면 몇 년은 걸립니다.",
        followups: [{ after: 18, text: "새로 뚫은 수출 시장에서 첫 대형 계약이 나왔습니다.", tone: "good", effects: { economy: 3 } }] }
    ]
  },
  {
    id: "db_tag_002", category: "diplomacy", speaker: "통일 담당 장관", icon: "🕊️",
    title: "깜짝 정상회담 제안",
    text: "{title}님, {rival:이} 깜짝 정상회담을 제안해 왔습니다. 수십 년 대립의 판이 바뀔 수도, 또 한 번 속을 수도 있습니다.",
    tags: ["divided"],
    choices: [
      { label: "회담에 응한다", effects: { diplomacy: 8, approval: 4, security: -5 },
        result: "두 정상이 경계선 위에서 악수했습니다. 전 세계에 생중계됐습니다.", setFlags: ["db_reunion_talks"] },
      { label: "군사 긴장 완화부터 요구한다", effects: { security: 3, diplomacy: -3 },
        result: "상대는 '조건부 대화는 대화가 아니다'라며 문을 닫았습니다." },
      { label: "단호히 거절한다", effects: { security: 5, diplomacy: -7, approval: -3 },
        result: "경계 태세가 강화됐습니다. 이산가족들은 또 한 번 눈물을 삼켰습니다." }
    ]
  },
  {
    id: "db_tag_003", category: "security", speaker: "통일 담당 장관", icon: "🚂",
    title: "끊어진 철도를 다시 잇자",
    text: "{title}님, 정상회담 후속 협상에서 끊어진 철도를 다시 잇자는 안이 나왔습니다. {rival} 땅을 지나는 육로 수출길이 열립니다. 군은 걱정이 많습니다.",
    tags: ["divided"], notTags: ["island"], requires: ["db_reunion_talks"], minMonth: 24, weight: 3,
    choices: [
      { label: "철도를 연결한다", effects: { economy: 6, diplomacy: 5, security: -7 }, gdp: 0.8,
        result: "수십 년 만에 경계를 넘는 첫 기차가 출발했습니다. 기관사가 경적을 길게 울렸습니다.", clearFlags: ["db_reunion_talks"],
        ongoing: { months: 24, growth: 0.3 } },
      { label: "속도를 조절한다", effects: { security: 3, approval: -4 },
        result: "'단계적 접근'에 합의했습니다. 실향민들은 '또 언제냐'고 물었습니다." }
    ]
  },
  {
    id: "db_tag_004", category: "politics", speaker: "보건복지장관", icon: "👴",
    title: "노인 인구 30% 돌파",
    text: "{title}님, 65세 이상이 인구의 30%를 넘었습니다. 연금 기금이 15년 뒤 바닥난다는 계산이 나왔습니다.",
    tags: ["aging"],
    choices: [
      { label: "정년을 70세로 늦춘다", effects: { economy: 4, approval: -5 },
        result: "노년층은 일자리를 지켰고, 청년들은 '자리가 안 빈다'며 한숨을 쉬었습니다." },
      { label: "연금 보험료를 올린다", effects: { economy: 6, approval: -7 },
        result: "기금 고갈 시점이 20년 늦춰졌습니다. 월급 명세서는 얇아졌습니다." },
      { label: "돌봄 로봇을 보급한다", effects: { approval: 5, economy: -4 }, debt: 1,
        result: "돌봄 로봇이 노인들에게 옛 노래를 불러 드리기 시작했습니다. 예산은 꽤 들었습니다.",
        ongoing: { months: 24, effects: { approval: 0.1 } } }
    ]
  },
  {
    id: "db_tag_005", category: "diplomacy", speaker: "과학기술장관", icon: "🔬",
    title: "첨단 칩 수출 통제 동참 요구",
    text: "{title}님, {power:이} 경쟁국에 최첨단 반도체를 팔지 말라고 요구합니다. 문제는 그 경쟁국이 {country} 칩의 최대 고객이라는 점입니다.",
    tags: ["tech"],
    choices: [
      { label: "수출 통제에 동참한다", effects: { diplomacy: 6, security: 2, economy: -6 }, gdp: -0.8,
        result: "{power:은} '믿음직한 동반자'라고 칭찬했고, 최대 고객 시장의 매출은 반토막 났습니다.",
        ongoing: { months: 12, growth: -0.3 } },
      { label: "거부하고 계속 판다", effects: { economy: 4, diplomacy: -8, security: -3 },
        result: "칩 공장은 풀가동했습니다. {power:은} 우리 기업 몇 곳을 제재 명단에 올렸습니다." },
      { label: "핵심 기술만 국가가 지킨다", effects: { security: 4, economy: -2, diplomacy: -2 },
        result: "최첨단 공정은 국내에만 두기로 했습니다. 양쪽 다 반쯤 만족하고 반쯤 불만스러워했습니다." }
    ]
  },
  {
    id: "db_tag_006", category: "security", speaker: "국방장관", icon: "🎖️",
    title: "세계 경찰 노릇을 해 달랍니다",
    text: "{title}님, 지구 반대편 해협에서 무력 충돌이 벌어졌습니다. 동맹국들은 {country} 항모 전단이 가서 정리해 주길 바랍니다. 늘 그랬듯이요.",
    tags: ["superpower"],
    choices: [
      { label: "항모 전단을 보낸다", effects: { diplomacy: 8, economy: -5, approval: -4, environment: -2 }, gdp: -0.5, debt: 1,
        result: "함대가 출항했습니다. 국내에서는 '왜 남의 전쟁에 우리 세금이냐'는 시위가 열렸습니다." },
      { label: "거절하고 내치에 집중한다", effects: { economy: 5, approval: 3, diplomacy: -10 },
        result: "동맹국들은 '{country:이} 세계를 버렸다'며 각자도생에 나섰습니다.",
        followups: [{ after: 12, text: "동맹국 몇 곳이 독자적인 군비 증강 계획을 발표했습니다.", tone: "bad", effects: { security: -2 } }] },
      { label: "동맹국에 비용을 청구한다", effects: { economy: 3, security: 2, diplomacy: -5 },
        result: "'청구서 외교'에 동맹국들이 마지못해 지갑을 열었습니다." }
    ]
  },
  {
    id: "db_tag_007", category: "crisis", speaker: "해양수산장관", icon: "🏝️",
    title: "해저 케이블이 끊겼습니다",
    text: "{title}님, 바깥 세상과 연결된 해저 인터넷 케이블이 끊겼습니다. 섬 전체 인터넷의 80%가 마비됐고, 은행 결제도 멈췄습니다.",
    tags: ["island"],
    choices: [
      { label: "위성 인터넷을 급히 계약한다", effects: { approval: 4, economy: -3, security: -4 },
        result: "이틀 만에 복구됐습니다. 국가 통신이 외국 위성 회사 손에 넘어갔다는 우려도 컸습니다." },
      { label: "케이블 이중화 사업을 한다", effects: { security: 6, economy: -6, approval: -3 }, gdp: -0.4, debt: 1.5,
        result: "예비 케이블 2개를 새로 깔기로 했습니다. 복구까지 3주 동안 국민들은 답답해했습니다.",
        ongoing: { months: 36, effects: { security: 0.1 } } },
      { label: "'인터넷 없는 주간'을 연다", effects: { environment: 4, approval: -5, economy: -3 },
        result: "사람들이 오랜만에 이웃과 대화했습니다. 대부분은 와이파이 이야기였습니다." }
    ]
  },
  {
    id: "db_tag_008", category: "economy", speaker: "에너지장관", icon: "🛢️",
    title: "유가 대폭락",
    text: "{title}님, 국제 유가가 배럴당 30달러 아래로 떨어졌습니다. 나라 재정의 상당 부분이 기름에서 나오는데 말입니다. 산유국 협의체는 감산 할당량을 받으라고 합니다.",
    tags: ["oil"],
    choices: [
      { label: "감산에 동참한다", effects: { economy: 5, diplomacy: 3, approval: -5 },
        result: "유가가 조금씩 회복됐습니다. 유전 노동자 수천 명이 일감을 잃었습니다." },
      { label: "증산으로 점유율 전쟁을 벌인다", effects: { economy: 3, diplomacy: -8, environment: -5 }, gdp: 0.5,
        result: "기름을 쏟아냈습니다. 산유국 회의장에서 {country} 대표 명패가 치워졌습니다.",
        ongoing: { months: 12, effects: { diplomacy: -0.2 } } },
      { label: "국부펀드로 버틴다", effects: { approval: 4, economy: -4 }, gdp: -0.8, debt: 2,
        result: "복지는 유지했지만, 미래 세대 몫으로 모아 둔 돈이 빠르게 줄었습니다." }
    ]
  },
  {
    id: "db_tag_009", category: "economy", speaker: "개발장관", icon: "🏗️",
    title: "거대 댐 차관 제안",
    text: "{title}님, 국제 금융기구가 대형 댐 건설 차관을 주겠다고 합니다. 조건은 전력 공기업 민영화입니다. {power}도 무이자 차관을 내밀었는데, 핵심 기반시설 운영권이 담보입니다.",
    tags: ["developing"],
    choices: [
      { label: "국제기구 차관을 받는다", effects: { economy: 8, approval: -6, environment: -5 }, gdp: 1.5, debt: 5,
        result: "댐 공사가 시작됐습니다. 전기요금 인상과 수몰 마을 이주 문제가 남았습니다.",
        ongoing: { months: 36, growth: 0.4 } },
      { label: "{power} 차관을 받는다", effects: { economy: 6, diplomacy: 2, security: -6 }, gdp: 1.2, debt: 4,
        result: "기반시설에 {power} 깃발이 걸렸습니다. 공사 속도는 놀라울 만큼 빨랐습니다.",
        ongoing: { months: 36, growth: 0.4 },
        followups: [{ after: 24, text: "차관 상환이 밀리자 돈을 빌려준 쪽이 기반시설 운영권 이전을 거론하기 시작했습니다.", tone: "bad", effects: { security: -2, economy: -1 } }] },
      { label: "둘 다 거절한다", effects: { approval: 3, economy: -3, environment: 2 },
        result: "'자립 개발' 노선을 택했습니다. 정전은 당분간 계속될 전망입니다." }
    ]
  },
  {
    id: "db_tag_010", category: "politics", speaker: "농업장관", icon: "🌾",
    title: "트랙터가 수도로 몰려옵니다",
    text: "{title}님, 곡물값이 30% 폭락하자 농민들이 트랙터 2천 대를 몰고 {capital:로} 오고 있습니다. 고속도로가 이미 마비됐습니다.",
    tags: ["agriculture"],
    choices: [
      { label: "정부가 곡물을 사들인다", effects: { approval: 6, economy: -5 }, debt: 1,
        result: "트랙터들이 회군했습니다. 정부 창고에 곡물이 산처럼 쌓였습니다." },
      { label: "시장에 맡긴다", effects: { economy: 3, approval: -8 },
        result: "트랙터 행렬이 {capital} 광장에 도착해 일주일째 경적을 울렸습니다." },
      { label: "스마트팜 전환을 돕는다", effects: { environment: 4, economy: -3, approval: -2 },
        result: "장기 대책은 좋다는 평을 받았습니다. 당장 올해 빚을 걱정하는 농민들은 시큰둥했습니다.",
        ongoing: { months: 36, growth: 0.2 } }
    ]
  },
  {
    id: "db_tag_011", category: "environment", speaker: "관광청장", icon: "🏖️",
    title: "관광객이 너무 많습니다",
    text: "{title}님, 작년 관광객이 인구의 다섯 배였습니다. 주민들은 집 앞 골목에서 셀카봉을 피해 다니고, 명소마다 쓰레기가 쌓였습니다.",
    tags: ["tourism"],
    choices: [
      { label: "관광세를 도입한다", effects: { environment: 5, approval: 3, economy: -4 },
        result: "1인당 하루 10달러를 받기로 했습니다. 관광객은 조금 줄고, 명소는 조금 깨끗해졌습니다.",
        ongoing: { months: 24, effects: { environment: 0.1 } } },
      { label: "더 많이 받는다", effects: { economy: 7, environment: -7, approval: -4 }, gdp: 0.6,
        result: "관광 수입 신기록을 세웠습니다. 주민들은 '우리 동네가 놀이공원이 됐다'고 한탄했습니다." },
      { label: "셀카 금지 구역을 만든다", effects: { approval: 4, economy: -2, diplomacy: -3 },
        result: "구시가지에 셀카 금지 표지판이 붙었습니다. 그 표지판이 최고의 셀카 명소가 됐습니다." }
    ]
  },
  {
    id: "db_tag_012", category: "diplomacy", speaker: "금융위원장", icon: "🏦",
    title: "조세 회피처 명단에 오를 위기",
    text: "{title}님, 국제 금융감시기구가 {country} 은행의 비밀 계좌 정보를 공개하라고 요구합니다. 거부하면 '조세 회피처' 명단에 오릅니다.",
    tags: ["finance"],
    choices: [
      { label: "계좌 정보를 공개한다", effects: { diplomacy: 8, economy: -6 }, gdp: -1,
        result: "막대한 외국 자금이 하룻밤 새 빠져나갔습니다. 국제 평판은 크게 올랐습니다." },
      { label: "금융 비밀주의를 고수한다", effects: { economy: 4, diplomacy: -9 },
        result: "명단에 올랐습니다. 그래도 은행 로비는 선글라스 낀 손님들로 붐볐습니다.",
        ongoing: { months: 12, effects: { diplomacy: -0.2 } } },
      { label: "단계적으로 공개한다", effects: { diplomacy: 3, economy: -3 },
        result: "5년 계획으로 투명성을 높이기로 했습니다. 양쪽 다 '미지근하다'고 했습니다." }
    ]
  },
  {
    id: "db_tag_013", category: "crisis", speaker: "재난안전본부장", icon: "📣",
    title: "새벽 3시의 대지진 오경보",
    text: "{title}님, 새벽 3시에 전 국민 휴대폰으로 '대지진 발생, 즉시 대피' 경보가 울렸습니다. 지진은 없었습니다. 수백만 명이 잠옷 차림으로 거리에 나왔습니다.",
    tags: ["disaster"],
    choices: [
      { label: "담당자를 문책한다", effects: { approval: 3, security: -3 },
        result: "담당자가 징계를 받았습니다. 재난 부서 직원들의 사기는 땅에 떨어졌습니다." },
      { label: "경보 시스템을 전면 교체한다", effects: { approval: 4, security: 3, economy: -4 },
        result: "새 시스템은 두 번 검증하는 대신 경보가 4초 늦어졌습니다." },
      { label: "실전 훈련이었다고 우긴다", effects: { security: 4, approval: -7 },
        result: "'역대 최대 규모 대피 훈련 성공'이라는 발표에 아무도 웃지 않았습니다." }
    ]
  },
  {
    id: "db_tag_014", category: "politics", speaker: "청년장관", icon: "🎧",
    title: "청년 실업률 25%",
    text: "{title}님, 청년 넷 중 하나가 일자리가 없습니다. 인구의 절반이 서른 살 아래인 {country}에서 이건 시한폭탄입니다. 거리 시위도 시작됐습니다.",
    tags: ["young"],
    choices: [
      { label: "공공 일자리를 대거 만든다", effects: { approval: 8, economy: -7 }, gdp: -0.4, debt: 3,
        result: "청년들이 공원 관리와 행정 보조 일을 시작했습니다. 재정 적자가 커졌습니다." },
      { label: "창업 펀드를 만든다", effects: { economy: 2, approval: 3, environment: -2 }, gdp: 0.5,
        result: "창업 붐이 일었습니다. 열에 아홉은 배달 앱이었습니다.",
        ongoing: { months: 24, growth: 0.2 } },
      { label: "군 입대를 장려한다", effects: { security: 5, approval: -7 },
        result: "입대 지원자는 늘었지만, '일자리 대신 군복이냐'는 반발이 거셌습니다." }
    ]
  },
  {
    id: "db_tag_015", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "군사동맹에 가입하라는 압박",
    text: "{title}님, 주변 지역의 긴장이 높아지자 군사동맹이 {country}의 가입을 강하게 요청합니다. 오랜 중립 전통을 깰지 결정해 주십시오.",
    tags: ["neutral"],
    choices: [
      { label: "동맹에 가입한다", effects: { security: 12, approval: -8, diplomacy: -4 },
        result: "오랜 중립이 끝났습니다. 국경 수비대에 최신 장비가 들어오기 시작했습니다.", setFlags: ["db_neutral_end"],
        ongoing: { months: 24, effects: { security: 0.15 } } },
      { label: "중립을 고수한다", effects: { diplomacy: 5, approval: 3, security: -4 },
        result: "'영원한 중립'을 재확인했습니다. 국방 걱정은 고스란히 남았습니다." },
      { label: "중재 외교 허브를 선언한다", effects: { diplomacy: 8, economy: 2, security: -5 },
        result: "{capital}에 국제 협상 센터가 문을 열었습니다. 갈등 당사국들이 하나둘 찾아왔습니다." }
    ]
  },
  {
    id: "db_tag_016", category: "environment", speaker: "기후위기 대응 장관", icon: "🌊",
    title: "수도를 옮겨야 합니다",
    text: "{title}님, 해수면 상승 속도가 예측보다 빠릅니다. 30년 안에 {capital}의 절반이 바다에 잠깁니다. 이제는 결단해야 합니다.",
    tags: ["sea_level"], minMonth: 30,
    choices: [
      { label: "높은 땅이나 인공섬으로 수도를 옮긴다", effects: { environment: 5, economy: -10, approval: -4 }, gdp: -1.5, debt: 6,
        result: "새 수도 건설이 시작됐습니다. 공무원들은 벌써 이사 걱정에 빠졌습니다.",
        ongoing: { months: 36, growth: 0.3 } },
      { label: "초대형 방조제를 쌓는다", effects: { approval: 5, economy: -6, environment: -7 }, gdp: -0.8, debt: 4,
        result: "길이 40km 방조제 공사가 시작됐습니다. 갯벌과 산호초가 사라지기 시작했습니다." },
      { label: "국제사회에 지원을 호소한다", effects: { diplomacy: 6, approval: -6 },
        result: "기후 정상회의 연설이 세계를 울렸습니다. 국내에선 '나라를 포기하느냐'는 반발이 나왔습니다.",
        followups: [{ after: 12, text: "국제 기후 기금이 해안 보호 사업 지원금을 처음으로 보내왔습니다.", tone: "good", effects: { environment: 2, economy: 1 } }] }
    ]
  },
  {
    id: "db_tag_017", category: "economy", speaker: "유럽 담당 장관", icon: "🏛️",
    title: "연합 재정 규칙 위반 경고",
    text: "{title}님, 유럽연합 집행위원회가 {country}의 재정 적자가 기준을 넘었다며 벌금을 경고했습니다. 긴축하든지, 맞서든지 해야 합니다.",
    tags: ["eu"],
    choices: [
      { label: "긴축 예산을 짠다", effects: { economy: 5, diplomacy: 3, approval: -8 }, debt: -3,
        result: "벌금은 피했습니다. 공공요금이 오르자 노조가 총파업을 예고했습니다.",
        followups: [{ after: 3, text: "긴축에 반대하는 총파업으로 {capital} 대중교통이 하루 멈췄습니다.", tone: "bad", effects: { economy: -2, approval: -2 } }] },
      { label: "규칙을 바꾸자고 맞선다", effects: { approval: 5, diplomacy: -7 },
        result: "몇몇 회원국이 동조했습니다. 집행위원회는 '매우 우려한다'고 밝혔습니다." },
      { label: "탈퇴 국민투표를 꺼낸다", effects: { approval: 6, diplomacy: -12, economy: -6 }, gdp: -1.5,
        result: "'탈퇴'라는 한마디에 환율이 출렁였고, 연합 본부는 비상회의에 들어갔습니다.",
        ongoing: { months: 12, growth: -0.5 } }
    ]
  },

  // ===================== 세계 사건 연동 (새 결정) =====================
  // --- w_recession 세계 경기침체 ---
  {
    id: "db_wld_001", category: "security", speaker: "재무장관", icon: "💼",
    title: "불황에 국방 예산을 깎자는데",
    text: "{title}님, 세계 경기침체로 세수가 크게 줄었습니다. 재무부는 국방 예산을 15% 깎자고 하고, 국방부는 지금 줄이면 10년 걸려 쌓은 전력이 흔들린다고 맞섭니다.",
    world: "w_recession",
    choices: [
      { label: "국방 예산을 깎는다", effects: { economy: 5, security: -7 }, debt: -1,
        result: "전투기 도입이 미뤄졌습니다. 아낀 돈은 실업 급여로 돌아갔습니다.",
        ongoing: { months: 12, effects: { security: -0.15 } } },
      { label: "빚을 내서 그대로 간다", effects: { security: 3, economy: -3 }, debt: 3,
        result: "국방 예산은 지켰습니다. 국채 발행이 늘자 신용평가사들이 우리를 주시하기 시작했습니다." },
      { label: "방산 공장으로 일자리를 지킨다", effects: { economy: 3, security: 2, environment: -3 }, debt: 2,
        result: "방산 공장에 일감을 몰아줘 일자리를 지켰습니다. 군에는 당장 필요 없는 장비까지 쌓였습니다.",
        ongoing: { months: 12, growth: 0.2 } }
    ]
  },
  {
    id: "db_wld_002", category: "diplomacy", speaker: "중앙은행 총재", icon: "🏦",
    title: "{partner}의 긴급 구조 요청",
    text: "{title}님, 세계 경기침체로 {partner}의 외환이 바닥나고 있습니다. 그 나라 정부가 우리에게 긴급 통화 교환 협정을 요청해 왔습니다. 도우면 우리 외환보유액도 묶입니다.",
    world: "w_recession",
    choices: [
      { label: "통화 교환에 응한다", effects: { diplomacy: 8, economy: -4 },
        result: "그 나라 금융시장이 진정됐습니다. 현지 언론은 {country:을} '진짜 친구'라고 불렀습니다.",
        followups: [{ after: 12, text: "불황 때 도움을 받은 나라가 우리 기업에 대형 사업을 맡겼습니다.", tone: "good", effects: { economy: 3 } }] },
      { label: "조건을 달아 일부만 돕는다", effects: { diplomacy: 3, economy: -1 },
        result: "규모를 절반으로 줄여 도왔습니다. 고마워하면서도 서운한 기색이 역력했습니다." },
      { label: "우리 코가 석 자라며 거절한다", effects: { economy: 3, diplomacy: -6 },
        result: "외환보유액은 지켰습니다. 그 나라 금융시장이 흔들리자 우리 수출도 덩달아 줄었습니다.",
        ongoing: { months: 6, growth: -0.3 } }
    ]
  },
  // --- w_pandemic 감염병 유행 ---
  {
    id: "db_wld_003", category: "crisis", speaker: "질병관리청장", icon: "🦠",
    title: "국경을 닫을까요",
    text: "{title}님, 세계적 감염병이 번지면서 {neighbor} 쪽에서 확진자가 급증하고 있습니다. 국경을 닫자는 여론과, 닫으면 물류와 교민 귀국이 막힌다는 우려가 맞섭니다.",
    world: "w_pandemic", notTags: ["island"],
    choices: [
      { label: "국경을 전면 봉쇄한다", effects: { security: 4, approval: 3, economy: -6, diplomacy: -4 }, gdp: -0.8,
        result: "국경 검문소에 차단막이 내려졌습니다. 국경 시장은 문을 닫았습니다.",
        ongoing: { months: 6, growth: -0.6 } },
      { label: "검사와 격리를 조건으로 연다", effects: { economy: 2, approval: -3 }, debt: 1,
        result: "국경 검사소에 긴 줄이 늘어섰습니다. 물류는 느렸지만 멈추지는 않았습니다.",
        followups: [{ after: 4, text: "국경 검사소에서 변이 확진자를 미리 찾아내 지역 확산을 막았습니다.", tone: "good", effects: { approval: 2 } }] },
      { label: "{neighbor:과} 공동 방역을 제안한다", effects: { diplomacy: 6, security: -3 },
        result: "두 나라 보건 당국이 확진자 정보를 실시간으로 나누기로 했습니다. 국경을 연 채 버티는 모험이 시작됐습니다.",
        followups: [{ after: 6, text: "공동 방역 체계 덕분에 국경 지역 확산이 꺾였다는 분석이 나왔습니다.", tone: "good", effects: { diplomacy: 2, approval: 1 } }] }
    ]
  },
  {
    id: "db_wld_004", category: "diplomacy", speaker: "외교장관", icon: "💉",
    title: "백신을 나눠 달랍니다",
    text: "{title}님, 감염병 백신을 넉넉히 확보했습니다. {partner:이} 남는 물량을 나눠 달라고 요청했고, 국내에서는 추가 접종분을 먼저 챙기라는 목소리가 높습니다.",
    world: "w_pandemic",
    choices: [
      { label: "{partner}에 나눠 준다", effects: { diplomacy: 8, approval: -4 },
        result: "백신을 실은 수송기가 출발했습니다. 현지 공항에 걸린 감사 현수막이 화제가 됐습니다.",
        followups: [{ after: 8, text: "백신을 받았던 나라가 우리 제품 수입 관세를 낮춰 줬습니다.", tone: "good", effects: { economy: 2 } }] },
      { label: "국내 추가 접종에 쓴다", effects: { approval: 5, diplomacy: -5 },
        result: "국민 모두 추가 접종을 마쳤습니다. 해외에서는 '백신 이기주의'라는 비판이 나왔습니다." },
      { label: "국제 공동 배분 기구에 낸다", effects: { diplomacy: 5, approval: -1, economy: -2 },
        result: "국제 공동 배분 기구를 통해 여러 나라에 백신이 갔습니다. 생색은 덜 났지만 평판은 올랐습니다." }
    ]
  },
  // --- w_oil_spike 유가 급등 ---
  {
    id: "db_wld_005", category: "economy", speaker: "에너지장관", icon: "⛽",
    title: "기름값이 40% 올랐습니다",
    text: "{title}님, 국제 유가가 치솟아 기름값이 한 달 새 40% 올랐습니다. 화물차 기사들은 운행을 멈추겠다고 하고, 물가는 들썩입니다.",
    world: "w_oil_spike", notTags: ["oil"],
    choices: [
      { label: "유류세를 깎아 준다", effects: { approval: 6, economy: -3 }, debt: 2,
        result: "주유소 가격표가 내려갔습니다. 세수 구멍은 국채로 메웠습니다.",
        ongoing: { months: 6, effects: { approval: 0.2 } } },
      { label: "전략 비축유를 푼다", effects: { economy: 3, security: -4 },
        result: "비축유 방출로 급한 불을 껐습니다. 비상시 버틸 수 있는 날이 크게 줄었습니다.",
        followups: [{ after: 12, text: "비축유를 다시 채우는 데 예상보다 큰돈이 들었습니다.", tone: "bad", effects: { economy: -2 } }] },
      { label: "대중교통 요금을 반값으로 낮춘다", effects: { environment: 5, approval: 3, economy: -4 }, debt: 1,
        result: "버스와 기차가 붐볐습니다. 도로 정체가 눈에 띄게 줄었습니다.",
        ongoing: { months: 12, effects: { environment: 0.15 } } }
    ]
  },
  {
    id: "db_wld_006", category: "diplomacy", speaker: "석유장관", icon: "🛢️",
    title: "{power:이} 증산을 요청했습니다",
    text: "{title}님, 유가 급등으로 나라 곳간이 넘치고 있습니다. {power:이} 증산을 해 달라고 공식 요청했고, 산유국 협의체는 감산 약속을 지키라고 합니다.",
    world: "w_oil_spike", tags: ["oil"],
    choices: [
      { label: "{power} 요청대로 증산한다", effects: { diplomacy: 5, economy: 4, environment: -4 }, gdp: 0.8,
        result: "{power:과}의 관계가 한층 가까워졌습니다. 산유국 회의 분위기는 싸늘했습니다." },
      { label: "약속대로 감산을 지킨다", effects: { economy: 6, diplomacy: -4 }, gdp: 0.5,
        result: "비싼 값에 적게 팔아 큰 수익을 냈습니다. {power:은} 불쾌감을 감추지 않았습니다." },
      { label: "횡재 수익을 미래 기금에 쌓는다", effects: { economy: 3, approval: -3, environment: 2 }, debt: -3,
        result: "넘친 수익을 국부펀드와 재생에너지에 넣었습니다. 당장 혜택을 기대한 국민들은 실망했습니다.",
        ongoing: { months: 36, growth: 0.2 } }
    ]
  },
  // --- w_oil_crash 유가 폭락 ---
  {
    id: "db_wld_007", category: "economy", speaker: "재무장관", icon: "📉",
    title: "재정 수입이 3분의 1로",
    text: "{title}님, 유가 폭락으로 올해 재정 수입이 3분의 1로 줄었습니다. 공무원 월급과 연료 보조금 가운데 무엇을 줄일지 정해야 합니다.",
    world: "w_oil_crash", tags: ["oil"],
    choices: [
      { label: "연료 보조금을 없앤다", effects: { economy: 6, approval: -9 }, debt: -2,
        result: "주유소 가격이 하룻밤에 두 배가 됐습니다. 곳곳에서 항의 시위가 벌어졌습니다.",
        followups: [{ after: 3, text: "보조금 폐지 항의 시위가 {city}에서 사흘째 이어졌습니다.", tone: "bad", effects: { approval: -3, security: -1 } }] },
      { label: "해외 빚을 내서 버틴다", effects: { approval: 3, economy: -3 }, debt: 6,
        result: "국채를 대거 찍어 살림을 꾸렸습니다. 신용등급 전망이 '부정적'으로 바뀌었습니다." },
      { label: "경제 다변화 계획을 서두른다", effects: { economy: -4, approval: -2, environment: 3 }, debt: 2,
        result: "관광, 물류, 제조업에 투자를 시작했습니다. 성과가 나기까지는 시간이 걸립니다.",
        ongoing: { months: 36, growth: 0.4 } }
    ]
  },
  {
    id: "db_wld_008", category: "environment", speaker: "에너지장관", icon: "⛽",
    title: "기름값이 바닥입니다",
    text: "{title}님, 유가가 폭락해 기름값이 몇 년 만에 가장 쌉니다. 이 기회에 비축유를 가득 채우자는 의견과, 친환경 전환을 늦추면 안 된다는 의견이 맞섭니다.",
    world: "w_oil_crash", notTags: ["oil"],
    choices: [
      { label: "비축유를 가득 채운다", effects: { security: 5, economy: -2 }, debt: 1,
        result: "저유소가 꽉 찼습니다. 한동안 유가 걱정을 덜었습니다.",
        followups: [{ after: 24, text: "유가가 다시 오르자 싸게 채워 둔 비축유가 든든한 방패가 됐습니다.", tone: "good", effects: { economy: 2 } }] },
      { label: "탄소세를 올려 가격을 유지한다", effects: { environment: 6, economy: -3, approval: -4 }, debt: -1,
        result: "기름값 하락분 일부를 세금으로 거뒀습니다. 그 돈은 전기 버스 보급에 쓰였습니다.",
        ongoing: { months: 24, effects: { environment: 0.15 } } },
      { label: "싼 기름을 마음껏 쓰게 둔다", effects: { economy: 4, approval: 3, environment: -5 },
        result: "물류비가 내려가 공장이 활기를 띠었습니다. 대형차 판매가 크게 늘었습니다.",
        ongoing: { months: 12, growth: 0.3 } }
    ]
  },
  // --- w_ai_boom AI 붐 ---
  {
    id: "db_wld_009", category: "economy", speaker: "과학기술장관", icon: "🤖",
    title: "초대형 데이터센터 유치",
    text: "{title}님, AI 붐을 타고 {power}의 거대 기술 기업이 우리나라에 초대형 데이터센터를 짓겠다고 합니다. 일자리와 투자가 들어오지만, 전기와 물을 엄청나게 씁니다.",
    world: "w_ai_boom",
    choices: [
      { label: "세금 혜택을 주고 유치한다", effects: { economy: 7, environment: -6 }, gdp: 0.8,
        result: "착공식에 수천 명이 모였습니다. 전력망 증설 계획이 서둘러 발표됐습니다.",
        ongoing: { months: 24, effects: { environment: -0.1 }, growth: 0.3 } },
      { label: "재생에너지 조건을 붙인다", effects: { economy: 3, environment: 2, diplomacy: -2 },
        result: "협상이 길어졌지만 태양광 단지와 함께 짓기로 했습니다.",
        ongoing: { months: 24, growth: 0.15 } },
      { label: "데이터 주권을 내세워 거절한다", effects: { security: 4, economy: -3 },
        result: "국산 AI 기반을 키우겠다고 선언했습니다. 투자는 {neighbor} 쪽으로 넘어갔습니다." }
    ]
  },
  {
    id: "db_wld_010", category: "security", speaker: "국방장관", icon: "🧠",
    title: "AI 인재가 빠져나갑니다",
    text: "{title}님, AI 붐 속에 우리 AI 인재들이 {power}의 높은 연봉을 따라 빠져나가고 있습니다. 군은 AI 전력을 개발할 인력이 모자란다고 호소합니다.",
    world: "w_ai_boom",
    choices: [
      { label: "국방 AI 연구소를 세워 붙잡는다", effects: { security: 6, economy: -4 }, debt: 1.5,
        result: "파격 연봉의 국방 AI 연구소가 문을 열었습니다. 민간 기업들은 인력을 뺏긴다고 불평했습니다.",
        ongoing: { months: 24, effects: { security: 0.15 } } },
      { label: "이민 문을 열어 외국 인재를 데려온다", effects: { economy: 5, approval: -4, security: -2 },
        result: "세계 각지의 개발자들이 들어왔습니다. 보안과 일자리를 걱정하는 목소리도 나왔습니다.",
        ongoing: { months: 24, growth: 0.3 } },
      { label: "{power:과} 공동 연구 협정을 맺는다", effects: { diplomacy: 5, economy: 2, security: -4 },
        result: "공동 연구소가 문을 열었습니다. 핵심 기술이 누구 것이냐는 질문은 일단 미뤄 뒀습니다." }
    ]
  },
  // --- w_trade_war 미중 무역전쟁 ---
  {
    id: "db_wld_011", category: "diplomacy", speaker: "통상장관", icon: "📦",
    title: "미국이냐 중국이냐",
    text: "{title}님, 미국과 중국의 무역전쟁이 격해지면서 양쪽 모두 우리에게 편을 고르라고 압박합니다. 한쪽 부품을 쓰면 다른 쪽 시장이 막힐 수 있습니다.",
    world: "w_trade_war", notTags: ["superpower"],
    choices: [
      { label: "미국 쪽 공급망에 선다", effects: { security: 4, economy: -3, diplomacy: -2 },
        result: "미국 주도의 공급망 협정에 서명했습니다. 중국 세관이 우리 제품 검사를 까다롭게 바꿨습니다.",
        ongoing: { months: 12, growth: -0.2 } },
      { label: "중국 시장을 지킨다", effects: { economy: 4, security: -4, diplomacy: -2 },
        result: "중국 수출은 지켰습니다. 미국 의회에서 우리 기업을 겨냥한 제재 법안이 발의됐습니다." },
      { label: "양쪽과 따로 협상한다", effects: { diplomacy: 4, economy: -2 },
        result: "두 수도를 오가며 예외 조항을 하나씩 얻어 냈습니다. 피곤한 줄타기가 계속됐습니다.",
        ongoing: { months: 12, effects: { diplomacy: 0.1, economy: -0.1 } } }
    ]
  },
  {
    id: "db_wld_012", category: "economy", speaker: "산업장관", icon: "🏭",
    title: "관세를 피해 공장이 옵니다",
    text: "{title}님, 무역전쟁의 관세를 피하려는 외국 공장들이 새 생산 기지를 찾고 있습니다. {partner} 기업들이 우리나라로 공장을 옮기겠다며 땅과 세금 혜택을 요구합니다.",
    world: "w_trade_war", notTags: ["superpower"],
    choices: [
      { label: "경제특구를 내준다", effects: { economy: 7, environment: -4, approval: -2 }, gdp: 1,
        result: "특구에 공장들이 줄지어 들어섰습니다. 우회 수출 기지라는 눈총도 받았습니다.",
        ongoing: { months: 24, growth: 0.4 },
        followups: [{ after: 12, text: "미국 정부가 우리 경제특구산 제품의 원산지 조사를 시작했습니다.", tone: "bad", effects: { economy: -2 } }] },
      { label: "국내 부품을 쓰는 조건으로 받는다", effects: { economy: 4, approval: 2, diplomacy: -2 },
        result: "현지 부품 사용 비율을 조건으로 걸었습니다. 들어온 공장은 적지만 협력업체들이 반겼습니다.",
        ongoing: { months: 24, growth: 0.2 } },
      { label: "남의 싸움에 끼지 않는다", effects: { diplomacy: 3, economy: -3 },
        result: "공장들은 다른 나라로 갔습니다. 무역전쟁의 불똥은 피했습니다." }
    ]
  },
  // --- w_far_war 먼 곳의 큰 전쟁 ---
  {
    id: "db_wld_013", category: "security", speaker: "국방장관", icon: "🎖️",
    title: "탄약을 보내 달라는 요청",
    text: "{title}님, 먼 대륙의 전쟁이 길어지는 가운데, {ally:이} 침공당한 나라에 우리 탄약을 보내 달라고 요청합니다. 우리 비축분도 넉넉하지 않습니다.",
    world: "w_far_war",
    choices: [
      { label: "탄약을 지원한다", effects: { diplomacy: 7, security: -5 },
        result: "탄약을 실은 화물선이 출항했습니다. 우리 군 비축분에는 큰 구멍이 났습니다.",
        ongoing: { months: 12, effects: { security: -0.1 } },
        followups: [{ after: 10, text: "탄약 공장을 늘리면서 방산 일자리가 늘었습니다.", tone: "good", effects: { economy: 2 } }] },
      { label: "인도적 물자만 보낸다", effects: { diplomacy: 3, approval: 2, economy: -2 },
        result: "의약품과 발전기를 보냈습니다. {ally:은} 고마워하면서도 아쉬움을 숨기지 않았습니다." },
      { label: "중립을 지킨다", effects: { security: 3, diplomacy: -5 },
        result: "어느 편에도 서지 않았습니다. 양쪽 모두 우리를 쉽게 믿지 못하게 됐습니다." }
    ]
  },
  {
    id: "db_wld_014", category: "crisis", speaker: "영사국장", icon: "✈️",
    title: "전쟁터에 고립된 국민",
    text: "{title}님, 먼 곳의 전쟁이 번지면서 그 지역에 남은 우리 국민 2천 명이 고립됐습니다. 공항은 폐쇄됐고 육로는 위험합니다.",
    world: "w_far_war",
    choices: [
      { label: "군 수송기로 구출 작전을 편다", effects: { approval: 7, security: -4 }, debt: 0.5,
        result: "수송기 여섯 대가 위험 지역을 오가며 국민 전원을 데려왔습니다. 조종사들이 국민 영웅이 됐습니다." },
      { label: "{partner} 정부에 협조를 요청한다", effects: { diplomacy: 3, approval: -2 },
        result: "{partner} 군 수송기에 우리 국민이 함께 탔습니다. 귀국까지 일주일이 더 걸렸습니다." },
      { label: "육로 탈출 버스를 마련한다", effects: { approval: 2, security: -2 },
        result: "국경까지 버스 행렬이 이어졌습니다. 이틀간 연락이 끊겨 가족들이 애를 태웠습니다.",
        followups: [{ after: 1, text: "육로로 탈출한 국민들이 모두 무사히 귀국했습니다.", tone: "good", effects: { approval: 3 } }] }
    ]
  },
  // --- w_heatwave 기록적 폭염·가뭄 ---
  {
    id: "db_wld_015", category: "environment", speaker: "에너지장관", icon: "⚡",
    title: "전력 수요가 한계에 닿았습니다",
    text: "{title}님, 기록적 폭염으로 전력 수요가 공급을 넘어서기 직전입니다. 멈춰 둔 석탄 발전소를 다시 돌릴지, 순환 정전을 할지 결정해야 합니다.",
    world: "w_heatwave",
    choices: [
      { label: "석탄 발전소를 다시 돌린다", effects: { economy: 3, approval: 2, environment: -7 },
        result: "정전은 없었습니다. 하늘이 뿌옇게 흐려졌습니다.",
        ongoing: { months: 3, effects: { environment: -0.3 } } },
      { label: "지역별 순환 정전을 한다", effects: { environment: 3, approval: -6, economy: -2 },
        result: "한 시간씩 돌아가며 불이 꺼졌습니다. 냉방이 끊긴 집들의 원성이 컸습니다." },
      { label: "공장에 보상하고 전기를 아낀다", effects: { economy: -4, approval: 3 }, debt: 1,
        result: "공장들이 한낮 가동을 멈추고 보상금을 받았습니다. 생산 차질은 감수했습니다." }
    ]
  },
  {
    id: "db_wld_016", category: "diplomacy", speaker: "수자원 대사", icon: "🏞️",
    title: "말라붙은 국경 강",
    text: "{title}님, 폭염과 가뭄으로 국경 강의 수위가 바닥입니다. {neighbor:은} 상류에서 물을 막아 농업용수를 확보하고 있고, 우리 쪽 농민들은 물을 달라고 아우성입니다.",
    world: "w_heatwave", notTags: ["island"],
    choices: [
      { label: "공동 물 배분 회담을 연다", effects: { diplomacy: 6, approval: -2 },
        result: "양국이 가뭄 기간의 물 배분 비율에 합의했습니다. 서로 조금씩 손해를 봤습니다.",
        followups: [{ after: 6, text: "물 배분 합의를 계기로 양국이 공동 저수지 사업을 시작했습니다.", tone: "good", effects: { environment: 2 } }] },
      { label: "강력히 항의하고 압박한다", effects: { approval: 4, diplomacy: -6, security: -2 },
        result: "국경의 긴장이 높아졌습니다. 양국 언론이 서로를 '물 도둑'이라고 불렀습니다." },
      { label: "지하수를 끌어 쓴다", effects: { economy: 2, environment: -5 }, debt: 1,
        result: "관정 수천 개를 파서 농사를 지켰습니다. 지하수 수위가 빠르게 떨어졌습니다.",
        ongoing: { months: 12, effects: { environment: -0.15 } } }
    ]
  },
  // --- w_food_crisis 식량 위기 ---
  {
    id: "db_wld_017", category: "diplomacy", speaker: "농업장관", icon: "🌾",
    title: "곡물 수출을 막을까요",
    text: "{title}님, 세계 식량 위기로 곡물값이 폭등했습니다. 국내 물가를 잡으려면 곡물 수출을 막아야 하지만, {partner} 등 우리 곡물에 기대는 나라들이 애원하고 있습니다.",
    world: "w_food_crisis", tags: ["agriculture"],
    choices: [
      { label: "곡물 수출을 금지한다", effects: { approval: 5, diplomacy: -7 },
        result: "빵값이 안정됐습니다. 수입국들은 {country:을} 강하게 비난했습니다." },
      { label: "비싼 값에 계속 판다", effects: { economy: 6, approval: -5 }, gdp: 0.6,
        result: "곡물 수출로 큰돈을 벌었습니다. 국내 장바구니 물가는 크게 올랐습니다.",
        ongoing: { months: 6, effects: { approval: -0.2 } } },
      { label: "원조 물량을 따로 떼어 둔다", effects: { diplomacy: 7, economy: -3 },
        result: "가난한 나라들에 곡물을 원가에 보냈습니다. 세계식량계획이 감사 성명을 냈습니다." }
    ]
  },
  {
    id: "db_wld_018", category: "crisis", speaker: "농업장관", icon: "🍞",
    title: "빵과 식용유가 동났습니다",
    text: "{title}님, 세계 식량 위기로 수입 곡물을 구하기가 어려워졌습니다. 시장에서 빵과 식용유가 동나고, 사재기가 시작됐습니다.",
    world: "w_food_crisis",
    choices: [
      { label: "{partner:과} 장기 공급 계약을 맺는다", effects: { economy: -3, diplomacy: 3, approval: 3 }, debt: 1,
        result: "비싼 값이지만 3년 치 곡물을 확보했습니다. 시장이 진정됐습니다.",
        ongoing: { months: 24, effects: { approval: 0.1 } } },
      { label: "식료품 가격 상한제를 편다", effects: { approval: 6, economy: -5 },
        result: "가격표는 내려갔지만 진열대가 비기 시작했습니다.",
        followups: [{ after: 3, text: "가격 상한제 이후 식료품 암시장이 생겼다는 보도가 나왔습니다.", tone: "bad", effects: { approval: -3, economy: -1 } }] },
      { label: "국내 농업 증산에 투자한다", effects: { economy: -4, environment: -3, approval: 2 }, debt: 2,
        result: "놀던 땅을 다시 갈고 비료 보조금을 늘렸습니다. 첫 수확은 내년입니다.",
        followups: [{ after: 12, text: "증산 정책으로 올해 곡물 수확량이 크게 늘었습니다.", tone: "good", effects: { approval: 2, economy: 2 } }] }
    ]
  },
  // --- w_rate_hike 미국 금리 급등 ---
  {
    id: "db_wld_019", category: "economy", speaker: "중앙은행 총재", icon: "🏦",
    title: "외국인 자금이 빠져나갑니다",
    text: "{title}님, 미국 금리가 급등하자 외국인 투자금이 빠르게 빠져나가고 있습니다. 환율이 치솟아 수입 물가가 들썩입니다.",
    world: "w_rate_hike", notTags: ["superpower"],
    choices: [
      { label: "우리도 금리를 크게 올린다", effects: { economy: -4, approval: -3 },
        result: "대출 이자가 뛰자 가계와 기업이 비명을 질렀습니다.",
        ongoing: { months: 12, growth: -0.4 },
        followups: [{ after: 6, text: "금리 인상 뒤 환율이 안정되고 외국인 자금이 돌아오기 시작했습니다.", tone: "good", effects: { economy: 4 } }] },
      { label: "외환보유액을 풀어 막는다", effects: { economy: 3, approval: 2 },
        result: "환율이 잠시 진정됐습니다.",
        followups: [{ after: 8, text: "환율 방어로 외환보유액이 크게 줄어 신용평가사가 등급 전망을 낮췄습니다.", tone: "bad", effects: { economy: -4 } }] },
      { label: "{ally:과} 통화 교환 협정을 맺는다", effects: { economy: 4, approval: -3 },
        result: "통화 교환 협정으로 시장이 안정됐습니다. 대가로 상대국 농산물 시장을 일부 열어 줬습니다." }
    ]
  },
  {
    id: "db_wld_020", category: "economy", speaker: "재무장관", icon: "💵",
    title: "달러 빚 이자가 두 배",
    text: "{title}님, 미국 금리 급등으로 달러로 빌린 나랏빚의 이자가 두 배가 됐습니다. 국제 금융기구는 지원 대신 긴축을 요구하고, {power:은} 조건 없는 차관을 내밀었습니다.",
    world: "w_rate_hike", tags: ["developing"],
    choices: [
      { label: "국제 금융기구 지원을 받는다", effects: { economy: 5, approval: -7 }, debt: -2,
        result: "구제금융이 들어왔습니다. 공공요금 인상과 공무원 감축이 시작됐습니다.",
        ongoing: { months: 12, effects: { approval: -0.2 }, growth: 0.2 } },
      { label: "{power} 차관을 받는다", effects: { economy: 4, diplomacy: -3, security: -3 }, debt: 3,
        result: "급한 불은 껐습니다. 대신 {power}에 기반시설과 광산 개발권 일부를 내줬습니다.",
        followups: [{ after: 18, text: "차관 조건이 공개되자 '나라를 팔았다'는 비판이 거세졌습니다.", tone: "bad", effects: { approval: -3 } }] },
      { label: "상환 유예를 선언한다", effects: { approval: 4, economy: -7, diplomacy: -5 }, gdp: -1,
        result: "빚 상환을 멈췄습니다. 국제 금융시장의 문이 한동안 닫혔습니다.",
        ongoing: { months: 12, growth: -0.5 } }
    ]
  },
  // --- w_crypto_crash 암호화폐 폭락 ---
  {
    id: "db_wld_021", category: "approval", speaker: "금융위원장", icon: "💸",
    title: "코인에 물린 청년들",
    text: "{title}님, 암호화폐 가격이 폭락하면서 청년층 수십만 명이 큰 손실을 봤습니다. 정부가 구제해 달라는 청원과, 투자 책임은 본인 몫이라는 목소리가 부딪힙니다.",
    world: "w_crypto_crash",
    choices: [
      { label: "빚 조정 프로그램을 연다", effects: { approval: 6, economy: -3 }, debt: 1,
        result: "빚에 짓눌린 청년들의 이자를 깎아 주는 프로그램이 시작됐습니다. '도덕적 해이'라는 비판도 나왔습니다." },
      { label: "원칙대로 구제하지 않는다", effects: { economy: 3, approval: -6 },
        result: "시장 원칙은 지켰습니다. 청년층 지지율이 눈에 띄게 떨어졌습니다.",
        ongoing: { months: 6, effects: { approval: -0.2 } } },
      { label: "거래소 규제를 대폭 강화한다", effects: { security: 3, economy: -2, approval: 2 },
        result: "투자자 보호법이 통과됐습니다. 거래소 몇 곳이 해외로 떠났습니다." }
    ]
  },
  {
    id: "db_wld_022", category: "security", speaker: "정보기관장", icon: "🕵️",
    title: "거래소를 턴 해커의 정체",
    text: "{title}님, 암호화폐 폭락 와중에 우리 거래소를 턴 해커 조직의 흔적이 {rival} 쪽으로 이어진다는 분석이 나왔습니다. 빼돌린 돈이 무기 개발에 쓰인다는 첩보도 있습니다.",
    world: "w_crypto_crash",
    choices: [
      { label: "공개적으로 {rival:을} 지목한다", effects: { security: 4, approval: 3, diplomacy: -5 },
        result: "정부가 해킹 배후를 공식 발표했습니다. {rival:은} '근거 없는 모략'이라며 반발했습니다." },
      { label: "{ally:과} 함께 자금을 추적한다", effects: { security: 5, diplomacy: 3, economy: -2 },
        result: "국제 공조로 빼돌린 자금 일부를 동결했습니다. 나머지는 이미 사라진 뒤였습니다.",
        followups: [{ after: 8, text: "공조 수사로 해킹 자금을 세탁하던 일당이 해외에서 체포됐습니다.", tone: "good", effects: { security: 2 } }] },
      { label: "조용히 보안만 강화한다", effects: { security: 2, economy: -3 },
        result: "거래소 보안 기준을 높였습니다. 배후에 대해서는 말을 아꼈습니다.",
        ongoing: { months: 12, effects: { security: 0.1 } } }
    ]
  },
  // --- w_refugee 대규모 난민 이동 ---
  {
    id: "db_wld_023", category: "crisis", speaker: "내무장관", icon: "⛺",
    title: "국경에 도착한 난민 행렬",
    text: "{title}님, 세계 곳곳의 분쟁과 가뭄으로 난민 행렬이 늘면서, {neighbor:을} 거쳐 온 수만 명이 우리 국경과 해안에 도착했습니다.",
    world: "w_refugee",
    choices: [
      { label: "인도적으로 받아들인다", effects: { diplomacy: 7, approval: -5, economy: -2 }, debt: 1,
        result: "임시 거처와 학교가 마련됐습니다. 일부 지역에선 반대 집회가 열렸습니다.",
        ongoing: { months: 24, growth: 0.2 },
        followups: [{ after: 18, text: "정착한 난민들이 일손이 부족한 농장과 공장에 자리를 잡았습니다.", tone: "good", effects: { economy: 2 } }] },
      { label: "엄격히 심사해 일부만 받는다", effects: { diplomacy: 2, approval: 2, economy: -2 },
        result: "심사 대기 캠프에 사람들이 몇 달씩 머물렀습니다. 인권단체는 처리 속도를 비판했습니다." },
      { label: "국경을 봉쇄한다", effects: { security: 4, approval: 3, diplomacy: -8 },
        result: "국경과 해안 경비가 강화됐습니다. 철조망 앞에 갇힌 사람들의 사진이 세계로 퍼졌습니다." }
    ]
  },
  {
    id: "db_wld_024", category: "diplomacy", speaker: "외교장관", icon: "🌐",
    title: "난민 분담 국제회의",
    text: "{title}님, 난민 부담을 나누자는 국제회의가 열립니다. {ally:은} 우리가 일정 인원을 맡아 주면 개발 원조를 늘려 주겠다고 하고, 국내에선 인신매매 조직 단속이 먼저라는 목소리가 큽니다.",
    world: "w_refugee",
    choices: [
      { label: "할당 인원을 받고 원조를 받는다", effects: { diplomacy: 5, economy: 3, approval: -5 },
        result: "할당 인원을 받기로 했습니다. 원조 자금이 들어왔지만 지역 주민들은 불안해했습니다." },
      { label: "인신매매 조직 단속에 집중한다", effects: { security: 5, diplomacy: 2, economy: -2 },
        result: "밀입국 조직 수십 곳을 소탕했습니다. 갈 곳 잃은 난민 문제는 그대로 남았습니다.",
        ongoing: { months: 12, effects: { security: 0.1 } } },
      { label: "돈만 내고 사람은 받지 않는다", effects: { approval: 3, economy: -3, diplomacy: -2 }, debt: 1,
        result: "국제 기금에 큰돈을 냈습니다. '돈으로 책임을 산다'는 비판이 따라붙었습니다." }
    ]
  },

  // ===================== 최후의 위기 (priority, 새 결정) =====================
  {
    id: "db_pri_001", category: "crisis", speaker: "재무장관", icon: "🚨",
    title: "국가 부도 직전",
    text: "{title}님, 국고가 바닥났습니다. 다음 달 국채 만기를 막지 못하면 국가 부도입니다. 은행 앞에는 예금을 찾으려는 줄이 길게 늘어섰습니다.",
    when: { economy: "<20" }, priority: true, repeatable: true,
    choices: [
      { label: "국제 구제금융을 받는다", effects: { economy: 14, approval: -8, diplomacy: 2 }, debt: 5,
        result: "구제금융이 들어와 부도는 막았습니다. 혹독한 긴축과 구조조정이 시작됐습니다.",
        ongoing: { months: 24, effects: { approval: -0.15 }, growth: 0.3 } },
      { label: "{ally}에 긴급 차관을 요청한다", effects: { economy: 10, diplomacy: -4, security: -3 }, debt: 4,
        result: "{ally:이} 급히 돈을 빌려줬습니다. 그 뒤로 우리 외교 노선에 대한 '조언'이 잦아졌습니다." },
      { label: "국민에게 금 모으기를 호소한다", effects: { economy: 7, approval: 5 }, gdp: -1,
        result: "국민들이 장롱 속 금붙이를 들고 은행 앞에 줄을 섰습니다. 그래도 경제 체질을 바꾸려면 갈 길이 멉니다.",
        ongoing: { months: 12, growth: -0.5 } },
      { label: "채무 상환을 멈춘다", effects: { economy: 6, approval: 3, diplomacy: -12 }, gdp: -2,
        result: "모라토리엄을 선언했습니다. 빚 독촉은 멈췄지만 해외 신용은 바닥으로 떨어졌습니다.",
        ongoing: { months: 12, growth: -0.8 } }
    ]
  },
  {
    id: "db_pri_002", category: "crisis", speaker: "비서실장", icon: "🚨",
    title: "퇴진 요구가 최고조입니다",
    text: "{title}님, 지지율이 바닥을 뚫었습니다. 집권 세력 안에서도 사퇴 요구가 나오고, {capital}에서는 매일 밤 퇴진 시위가 열립니다. 지금 민심을 되돌리지 못하면 끝입니다.",
    when: { approval: "<20" }, priority: true, repeatable: true,
    choices: [
      { label: "내각을 총사퇴시키고 거국 내각을 꾸린다", effects: { approval: 12, economy: -3, security: -3 },
        result: "반대 진영 인사까지 장관으로 들어왔습니다. 정책 속도는 느려졌지만 분노는 조금 가라앉았습니다.",
        ongoing: { months: 12, effects: { approval: 0.15 } } },
      { label: "대규모 민생 지원금을 푼다", effects: { approval: 10, economy: -7 }, gdp: -0.5, debt: 4,
        result: "전 가구에 지원금이 지급됐습니다. 시위대 규모가 눈에 띄게 줄었습니다.",
        followups: [{ after: 6, text: "지원금 효과가 사라지며 물가 부담에 대한 불만이 다시 커졌습니다.", tone: "bad", effects: { approval: -3 } }] },
      { label: "대국민 사과로 마지막 기회를 청한다", effects: { approval: 8, security: -4 },
        result: "생방송으로 고개를 숙였습니다. '마지막 기회를 달라'는 말에 여론이 조금 움직였습니다." }
    ]
  },
  {
    id: "db_pri_003", category: "crisis", speaker: "합참의장", icon: "🚨",
    title: "질서가 무너지고 있습니다",
    text: "{title}님, 군과 경찰이 사실상 마비 상태입니다. 무장 조직이 지방 도로를 장악했고, {city}에서는 약탈이 일어나고 있습니다. 질서를 되찾을 마지막 기회일지도 모릅니다.",
    when: { security: "<20" }, priority: true, repeatable: true,
    choices: [
      { label: "비상사태를 선포하고 군을 투입한다", effects: { security: 14, approval: -6, diplomacy: -3 },
        result: "군이 거리에 배치되자 약탈은 멈췄습니다. 야간 통행금지가 시작됐습니다.",
        ongoing: { months: 6, effects: { approval: -0.2 } } },
      { label: "{ally}에 치안 지원을 요청한다", effects: { security: 11, diplomacy: 2, approval: -5 },
        result: "{ally}의 치안 지원단이 도착했습니다. 외국 병력에 기댄다는 사실에 자존심이 상했다는 여론도 나왔습니다." },
      { label: "무장 조직과 협상한다", effects: { security: 8, approval: -4 },
        result: "사면과 일자리를 조건으로 일부 조직이 무기를 내려놓았습니다. '테러에 굴복했다'는 비판이 나왔습니다.",
        followups: [{ after: 6, text: "무기를 내려놓은 조직원들이 직업 훈련을 받기 시작했습니다.", tone: "good", effects: { security: 3 } }] },
      { label: "경찰 처우를 대폭 개선한다", effects: { security: 6, economy: -5 }, debt: 2,
        result: "경찰 월급을 크게 올리고 장비를 새로 사들였습니다. 효과는 천천히 나타날 겁니다.",
        ongoing: { months: 12, effects: { security: 0.3 } } }
    ]
  },
  {
    id: "db_pri_004", category: "crisis", speaker: "외교장관", icon: "🚨",
    title: "전면 제재가 코앞입니다",
    text: "{title}님, 주요국들이 잇따라 대사를 불러들였고, {partner}마저 교역 중단을 검토하고 있습니다. 전면 제재가 결의되면 우리 경제는 숨이 막힙니다.",
    when: { diplomacy: "<20" }, priority: true, repeatable: true,
    choices: [
      { label: "국제 조사단을 받고 요구를 수용한다", effects: { diplomacy: 14, approval: -7, security: -3 },
        result: "국제 조사단이 입국했습니다. 국내에서는 '주권 포기'라는 비판이 나왔습니다.",
        ongoing: { months: 12, effects: { diplomacy: 0.15 } } },
      { label: "{partner}에 특사를 보내 매달린다", effects: { diplomacy: 9, economy: -4 },
        result: "특사가 큰 양보를 약속하고서야 교역 중단만은 막았습니다." },
      { label: "개발 원조와 백신을 대거 내놓는다", effects: { diplomacy: 10, economy: -6 }, gdp: -0.5, debt: 3,
        result: "가난한 나라들에 원조를 쏟아부었습니다. 표결에서 우리 편이 조금 늘었습니다." }
    ]
  },
  {
    id: "db_pri_005", category: "crisis", speaker: "환경장관", icon: "😷",
    title: "환경 재앙이 닥쳤습니다",
    text: "{title}님, 대기오염이 위험 수준을 넘어 학교들이 문을 닫았습니다. 강에서는 물고기가 떼죽음을 당했고, 병원마다 호흡기 환자가 넘칩니다.",
    when: { environment: "<20" }, priority: true, repeatable: true,
    choices: [
      { label: "오염 공장 가동을 즉시 멈춘다", effects: { environment: 14, economy: -8 }, gdp: -1,
        result: "굴뚝 수백 개가 멈췄습니다. 하늘은 며칠 만에 파래졌지만 일자리가 크게 흔들렸습니다.",
        ongoing: { months: 6, growth: -0.5 } },
      { label: "환경 비상 기금을 만든다", effects: { environment: 10, economy: -4 }, debt: 3,
        result: "정화 설비와 감시망에 큰돈을 넣었습니다. 효과가 조금씩 나타나기 시작했습니다.",
        ongoing: { months: 24, effects: { environment: 0.2 } } },
      { label: "차량 2부제와 휴교로 버틴다", effects: { environment: 6, approval: -6 },
        result: "도로의 차가 반으로 줄고 아이들은 집에 머물렀습니다. 근본 대책은 아니라는 비판이 나왔습니다." }
    ]
  },
  {
    id: "db_pri_006", category: "crisis", speaker: "경호실장", icon: "🛡️",
    title: "쿠데타 시도",
    text: "{title}님, 일부 부대가 {capital} 방송국과 공항을 점거했습니다. 쿠데타 시도입니다. 아직 군 전체가 넘어가지는 않았지만, 몇 시간 안에 결정해야 합니다.",
    when: { security: "<25" }, priority: true,
    choices: [
      { label: "충성 부대로 진압한다", effects: { security: 10, approval: -4, diplomacy: -3 },
        result: "밤새 대치한 끝에 반란 부대가 투항했습니다. 시내에 남은 탄흔이 그날의 위험을 말해 줬습니다.",
        followups: [{ after: 3, text: "쿠데타 가담자 재판이 시작됐고, 군 지휘 체계가 대폭 개편됐습니다.", tone: "neutral", effects: { security: 3 } }] },
      { label: "국민에게 거리로 나와 달라고 호소한다", effects: { approval: 10, security: 5, economy: -4 },
        result: "시민 수십만 명이 광장을 메웠습니다. 반란 부대는 시민들 앞에서 총구를 내렸습니다.",
        ongoing: { months: 6, effects: { approval: 0.2 } } },
      { label: "반란 지휘부와 협상한다", effects: { security: 6, approval: -8 },
        result: "유혈 사태는 피했지만, 군부의 요구 일부를 들어줬습니다. 정권의 권위가 크게 흔들렸습니다.",
        ongoing: { months: 12, effects: { approval: -0.15 } } },
      { label: "{ally}에 개입을 요청한다", effects: { security: 12, approval: -6, diplomacy: -2 },
        result: "{ally}의 강한 경고에 반란 부대가 물러섰습니다. 외세에 기댔다는 꼬리표가 붙었습니다." }
    ]
  },
  {
    id: "db_pri_007", category: "crisis", speaker: "경찰청장", icon: "📢",
    title: "광장을 메운 분노",
    text: "{title}님, {capital} 광장에 수십만 명이 모였습니다. 물가와 일자리, 부패에 대한 분노가 한꺼번에 터졌습니다. 시위가 {city}까지 번지고 있습니다.",
    when: { approval: "<25" }, priority: true,
    choices: [
      { label: "시위대 대표를 만나 요구를 듣는다", effects: { approval: 8, security: -3 },
        result: "대표단과의 대화가 생중계됐습니다. 요구 일부를 받아들이자 시위가 잦아들었습니다.",
        followups: [{ after: 4, text: "시민단체가 약속한 개혁안의 이행 점검 보고서를 냈습니다.", tone: "neutral", effects: { approval: 2 } }] },
      { label: "통행금지와 강경 진압으로 막는다", effects: { security: 6, approval: -10, diplomacy: -6 },
        result: "거리는 비었지만 부상자가 수백 명 나왔습니다. 그 영상이 세계로 퍼졌습니다.",
        ongoing: { months: 12, effects: { approval: -0.2 } } },
      { label: "물가 대책을 서둘러 발표한다", effects: { approval: 6, economy: -5 }, debt: 2,
        result: "생필품 가격 동결과 교통비 지원이 발표됐습니다. 시위대 절반이 집으로 돌아갔습니다." }
    ]
  },

  // ===================== 이웃·라이벌·주요국 외교 (새 결정) =====================
  {
    id: "db_dip_020", category: "diplomacy", speaker: "외교장관", icon: "🤝",
    title: "{rival:과}의 정상회담",
    text: "{title}님, {rival:이} 정상회담을 제안해 왔습니다. 긴장을 낮출 기회지만, 회담장에서 무엇을 내줄지 계산이 서지 않습니다. 국내 강경파는 벌써 '굴욕 회담'이라며 반대합니다.",
    choices: [
      { label: "회담에 응하고 긴장 완화를 제안한다", effects: { diplomacy: 8, security: -3, approval: -2 },
        result: "두 정상이 마주 앉았습니다. 군 핫라인을 다시 열기로 합의했습니다.", setFlags: ["db_rival_thaw"],
        followups: [{ after: 6, text: "{rival:과}의 군 핫라인이 처음으로 오인 사격 사고를 막았습니다.", tone: "good", effects: { security: 3 } }] },
      { label: "선결 조건을 내건다", effects: { security: 3, approval: 2, diplomacy: -3 },
        result: "조건을 내걸자 {rival:은} 회담을 무기한 미뤘습니다." },
      { label: "제3국에서 실무 회담부터 한다", effects: { diplomacy: 3, approval: -2 },
        result: "실무 회담만 몇 달째 이어졌습니다. 진전은 더뎠지만 판은 깨지지 않았습니다." }
    ]
  },
  {
    id: "db_dip_021", category: "economy", speaker: "통상장관", icon: "🏗️",
    title: "{rival:과} 공동 경제 특구",
    text: "{title}님, 정상회담 뒤 {rival:이} 경계 지역 가까이에 공동 경제 특구를 만들자고 제안했습니다. 값싼 일손과 새 시장이 열리지만, 군은 보안 구멍을 걱정합니다.",
    requires: ["db_rival_thaw"], minMonth: 12, weight: 2,
    choices: [
      { label: "특구를 만든다", effects: { economy: 6, diplomacy: 4, security: -5 }, gdp: 0.5,
        result: "특구에 첫 공장들이 들어섰습니다. 양쪽 노동자가 같은 식당에서 밥을 먹는 모습이 화제가 됐습니다.",
        ongoing: { months: 24, growth: 0.3 },
        followups: [{ after: 18, text: "{rival} 쪽 정세 변화로 특구 출입이 한 달간 막혔습니다.", tone: "bad", effects: { economy: -2 } }] },
      { label: "작게 시범 운영한다", effects: { economy: 2, diplomacy: 2, approval: -2 },
        result: "공장 몇 곳만 시범 입주했습니다. 양쪽 다 서로를 지켜보기로 했습니다." },
      { label: "아직 이르다며 미룬다", effects: { security: 3, diplomacy: -4 },
        result: "군은 안도했습니다. {rival:은} '진정성이 없다'고 비난했습니다.", clearFlags: ["db_rival_thaw"] }
    ]
  },
  {
    id: "db_dip_022", category: "security", speaker: "합참의장", icon: "🪖",
    title: "국경 초소 총격전",
    text: "{title}님, 오늘 새벽 {rival:과}의 국경 초소에서 총격전이 벌어져 우리 병사 2명이 다쳤습니다. 누가 먼저 쐈는지는 양측 주장이 엇갈립니다.",
    notTags: ["island"],
    choices: [
      { label: "같은 수준으로 대응 사격한다", effects: { security: 5, approval: 3, diplomacy: -6 },
        result: "대응 사격 뒤 국경은 다시 조용해졌습니다. 양국 군이 국경 병력을 늘렸습니다.",
        ongoing: { months: 6, effects: { diplomacy: -0.2 } } },
      { label: "국제 감시단 조사를 요청한다", effects: { diplomacy: 5, approval: -4 },
        result: "감시단이 현장에 도착했습니다. 강경파는 '총 맞고 조사 타령'이라고 비판했습니다.",
        followups: [{ after: 4, text: "국제 감시단이 첫 사격은 {rival} 쪽에서 시작됐다고 발표했습니다.", tone: "good", effects: { diplomacy: 3 } }] },
      { label: "핫라인으로 조용히 수습한다", effects: { diplomacy: 4, security: -2, approval: -2 },
        result: "양측 지휘관이 통화로 사태를 수습했습니다. 다친 병사의 가족들은 제대로 된 설명을 요구했습니다." }
    ]
  },
  {
    id: "db_dip_023", category: "security", speaker: "해군참모총장", icon: "⚓",
    title: "어선이 나포됐습니다",
    text: "{title}님, {rival} 해경 선박이 우리 쪽 수역에 들어와 우리 어선을 나포해 갔습니다. 어민 12명이 억류됐고, 해군이 현장 근처에서 대기 중입니다.",
    notTags: ["landlocked"],
    choices: [
      { label: "해군 함정을 보내 맞선다", effects: { security: 5, approval: 4, diplomacy: -6 },
        result: "양국 함정이 하루 종일 대치했습니다. 억류 어민 석방 협상은 더 꼬였습니다.",
        followups: [{ after: 2, text: "긴 협상 끝에 억류됐던 어민들이 풀려났습니다.", tone: "neutral", effects: { approval: 2 } }] },
      { label: "외교 채널로 석방을 요구한다", effects: { diplomacy: 3, approval: -4 },
        result: "사흘 만에 어민들이 풀려났습니다. 나포된 어선은 돌려받지 못했습니다." },
      { label: "해상 경계 공동 순찰을 제안한다", effects: { diplomacy: 5, security: -3 },
        result: "공동 순찰 협정을 맺었습니다. 국내에선 '함께 바다를 지키자는 건 순진하다'는 말이 나왔습니다.",
        ongoing: { months: 24, effects: { security: 0.1 } } }
    ]
  },
  {
    id: "db_dip_024", category: "security", speaker: "사이버안보비서관", icon: "💻",
    title: "정부 이메일 대량 유출",
    text: "{title}님, 정부 부처 이메일 수만 건이 유출됐습니다. 공격 흔적이 {rival} 정보기관과 연결된 해커 집단을 가리킵니다. 유출 문서에는 외교 협상 전략도 들어 있었습니다.",
    choices: [
      { label: "대응 사이버 작전을 승인한다", effects: { security: 6, diplomacy: -5 },
        result: "보복 작전으로 상대 해커 집단의 서버 일부가 마비됐습니다. 사이버 공간의 긴장이 높아졌습니다.",
        followups: [{ after: 5, text: "{rival} 쪽으로 의심되는 해커들이 우리 은행 전산망을 다시 공격했습니다.", tone: "bad", effects: { economy: -2, security: -1 } }] },
      { label: "외교관을 추방하고 공개 규탄한다", effects: { security: 3, approval: 3, diplomacy: -4 },
        result: "{rival} 외교관 5명을 추방했습니다. 상대도 같은 수만큼 우리 외교관을 내쫓았습니다." },
      { label: "보안 체계부터 갈아엎는다", effects: { security: 4, economy: -3 }, debt: 1,
        result: "정부 전산망 전체를 새로 짰습니다. 공무원들은 새 보안 절차에 한숨을 쉬었습니다.",
        ongoing: { months: 24, effects: { security: 0.1 } } }
    ]
  },
  {
    id: "db_dip_025", category: "security", speaker: "방위사업청장", icon: "✈️",
    title: "{ally} 전투기 구매 제안",
    text: "{title}님, {ally:이} 최신 전투기 40대를 팔겠다고 제안했습니다. 성능은 확실하지만 값이 비싸고, 정비와 부품을 모두 그쪽에 기대야 합니다. 국산 개발을 서두르자는 목소리도 있습니다.",
    notTags: ["small"],
    choices: [
      { label: "{ally} 전투기를 산다", effects: { security: 10, economy: -5, diplomacy: 3 }, debt: 3,
        result: "첫 도입분이 도착했습니다. 정비 계약서는 두께가 사전만 했습니다.",
        ongoing: { months: 24, effects: { economy: -0.1 } } },
      { label: "국산 전투기 개발을 서두른다", effects: { security: 3, economy: -4 }, debt: 4,
        result: "개발 예산이 크게 늘었습니다. 첫 시제기는 몇 년 뒤에나 뜹니다.",
        ongoing: { months: 36, effects: { security: 0.15 }, growth: 0.1 },
        followups: [{ after: 30, text: "국산 전투기 시제기가 첫 비행에 성공했습니다.", tone: "good", effects: { approval: 3, security: 3 } }] },
      { label: "중고 전투기로 버틴다", effects: { economy: 2, security: -3 },
        result: "예산은 아꼈습니다. 조종사들은 낡은 기체를 불안해했습니다." }
    ]
  },
  {
    id: "db_dip_026", category: "diplomacy", speaker: "국방장관", icon: "💰",
    title: "방위비 분담금을 올려 달랍니다",
    text: "{title}님, {ally:이} 방위 협력 비용 분담금을 크게 올려 달라고 요구합니다. 거절하면 합동 훈련과 정보 공유를 줄이겠다는 뜻을 내비쳤습니다.",
    choices: [
      { label: "요구를 대부분 들어준다", effects: { security: 5, diplomacy: 3, economy: -5, approval: -3 }, debt: 1.5,
        result: "분담금 협상이 빠르게 끝났습니다. '남의 지갑 노릇'이라는 비판이 나왔습니다." },
      { label: "끝까지 버티며 협상한다", effects: { approval: 4, security: -3 },
        result: "협상은 해를 넘겼습니다. 합동 훈련 일정이 줄줄이 미뤄졌습니다.",
        followups: [{ after: 8, text: "긴 줄다리기 끝에 분담금을 절반 수준만 올리기로 합의했습니다.", tone: "neutral", effects: { diplomacy: 2 } }] },
      { label: "자체 국방력을 키우겠다고 선언한다", effects: { security: -2, approval: 5, diplomacy: -4 }, debt: 2,
        result: "국방 자립 계획을 발표했습니다. 당분간은 공백을 감수해야 합니다.",
        ongoing: { months: 36, effects: { security: 0.15 } } }
    ]
  },
  {
    id: "db_dip_027", category: "diplomacy", speaker: "외교장관", icon: "🚫",
    title: "{rival} 제재에 동참하라는 요청",
    text: "{title}님, {ally:이} {rival}에 대한 경제 제재에 동참해 달라고 요청했습니다. 동참하면 그쪽과의 교역이 끊기고, 거절하면 {ally:과}의 관계가 서먹해집니다.",
    choices: [
      { label: "제재에 동참한다", effects: { diplomacy: 5, security: 3, economy: -5 }, gdp: -0.3,
        result: "{rival}행 수출이 멈췄습니다. 접경 지역 상인들이 생계를 걱정했습니다.",
        ongoing: { months: 12, growth: -0.2 } },
      { label: "형식적으로만 동참한다", effects: { diplomacy: 3, economy: -2, security: -2 },
        result: "제재 명단은 발표했지만 빈틈이 많았습니다. 양쪽 다 우리 속내를 의심했습니다." },
      { label: "제재를 거부한다", effects: { economy: 3, diplomacy: -6 },
        result: "{rival:과}의 교역은 이어졌습니다. {ally:은} 우리를 '믿기 어려운 친구'라고 불렀습니다." }
    ]
  },
  {
    id: "db_dip_028", category: "diplomacy", speaker: "개발협력청장", icon: "🎒",
    title: "{partner} 홍수 원조 요청",
    text: "{title}님, {partner}에 큰 홍수가 나 수백만 명이 집을 잃었습니다. 그 나라 정부가 긴급 원조와 함께 우리 의료진 파견을 요청했습니다.",
    choices: [
      { label: "의료진과 구호품을 대규모로 보낸다", effects: { diplomacy: 7, economy: -3 }, debt: 0.5,
        result: "우리 의료진이 현지에 임시 병원을 세웠습니다. 현지 방송이 매일 그들을 소개했습니다.",
        followups: [{ after: 12, text: "홍수 때 도움을 받은 나라가 우리 기업에 재건 공사를 맡겼습니다.", tone: "good", effects: { economy: 2 } }] },
      { label: "돈만 보낸다", effects: { diplomacy: 3, economy: -2 },
        result: "원조금을 송금했습니다. 얼굴 없는 지원이라 별로 기억되지 못했습니다." },
      { label: "국내 사정상 미룬다", effects: { economy: 2, diplomacy: -5 },
        result: "원조를 미뤘습니다. 그 나라 언론은 섭섭함을 감추지 않았습니다." }
    ]
  },
  {
    id: "db_dip_029", category: "diplomacy", speaker: "체육장관", icon: "⚽",
    title: "{rival:과}의 축구 예선",
    text: "{title}님, 국제 축구 대회 예선에서 {rival:과} 맞붙게 됐습니다. 원정 경기라 응원단 파견과 경기장 안전이 걱정입니다. 경기를 계기로 친선 교류를 하자는 제안도 왔습니다.",
    choices: [
      { label: "공동 응원 행사로 교류한다", effects: { diplomacy: 6, security: -2, approval: -2 },
        result: "양국 응원단이 함께 사진을 찍었습니다. 경기는 무승부로 끝났습니다.",
        followups: [{ after: 6, text: "{rival:과}의 청소년 축구 교류전이 정례화됐습니다.", tone: "good", effects: { diplomacy: 2 } }] },
      { label: "대규모 응원단을 보낸다", effects: { approval: 5, security: -3 },
        result: "원정 응원단의 함성이 상대 경기장을 흔들었습니다. 경기 뒤 작은 몸싸움이 있었습니다." },
      { label: "중립 경기장을 요구한다", effects: { security: 2, approval: -2, diplomacy: -3 },
        result: "경기는 제3국에서 열렸습니다. 양국 팬들 모두 아쉬워했습니다." }
    ]
  },
  {
    id: "db_dip_030", category: "diplomacy", speaker: "체육장관", icon: "🏟️",
    title: "대륙 선수권 공동 개최",
    text: "{title}님, {neighbor:이} 대륙 축구 선수권 대회를 공동으로 열자고 제안했습니다. 비용은 반으로 줄지만, 개막전과 결승전을 어디서 할지부터 신경전이 예상됩니다.",
    choices: [
      { label: "공동 개최에 합의한다", effects: { diplomacy: 6, economy: 2, approval: -2 }, debt: 1,
        result: "개막전은 상대가, 결승전은 우리가 맡기로 했습니다. 양국 관계가 한층 가까워졌습니다.",
        ongoing: { months: 12, effects: { diplomacy: 0.1 } },
        followups: [{ after: 18, text: "공동 개최한 대회가 무사히 끝났습니다. 관광객이 크게 늘었습니다.", tone: "good", effects: { economy: 2, approval: 2 } }] },
      { label: "단독 개최를 고집한다", effects: { approval: 4, economy: -3, diplomacy: -3 }, debt: 2,
        result: "단독 유치 경쟁에 나섰습니다. 경기장 신축 예산이 크게 늘었습니다." },
      { label: "유치하지 않는다", effects: { economy: 2, approval: -2 },
        result: "비용을 아꼈습니다. 축구 팬들은 실망했습니다." }
    ]
  },
  {
    id: "db_dip_031", category: "diplomacy", speaker: "외교장관", icon: "🗣️",
    title: "{power} 대사의 공개 비판",
    text: "{title}님, {power} 대사가 방송 인터뷰에서 우리 정부 정책을 '시대착오적'이라고 공개 비판했습니다. 내정 간섭이라는 여론이 끓고 있습니다.",
    choices: [
      { label: "대사를 불러 엄중 항의한다", effects: { approval: 4, diplomacy: -3 },
        result: "외교부가 대사를 불러 항의했습니다. 대사는 '오해였다'는 짧은 해명을 내놨습니다." },
      { label: "추방을 경고한다", effects: { approval: 7, diplomacy: -8 },
        result: "강경 대응에 지지층이 환호했습니다. {power:은} 우리 기업인 비자 발급을 늦추기 시작했습니다.",
        ongoing: { months: 6, effects: { diplomacy: -0.15 } } },
      { label: "무시하고 넘어간다", effects: { diplomacy: 2, approval: -4 },
        result: "외교 마찰은 없었습니다. '굴종 외교'라는 비판이 나왔습니다." }
    ]
  },
  {
    id: "db_dip_032", category: "diplomacy", speaker: "과학기술장관", icon: "🚀",
    title: "위성을 대신 쏘아 주겠답니다",
    text: "{title}님, {power:이} 우리 새 관측 위성을 자기네 발사체로 쏘아 주겠다고 제안했습니다. 비용은 거의 받지 않겠다지만, 위성 데이터를 함께 보자는 조건이 붙었습니다.",
    notTags: ["superpower"],
    choices: [
      { label: "제안을 받아들인다", effects: { economy: 4, diplomacy: 4, security: -4 },
        result: "위성이 궤도에 올랐습니다. 데이터 공유 범위를 두고 논란이 이어졌습니다." },
      { label: "제값을 주고 상업 발사한다", effects: { security: 3, economy: -3 }, debt: 0.5,
        result: "비용은 들었지만 데이터는 온전히 우리 것이 됐습니다." },
      { label: "자체 발사체 개발에 투자한다", effects: { security: 2, economy: -5, approval: 3 }, debt: 2,
        result: "자체 발사체 개발 계획을 발표했습니다. 위성 발사는 몇 년 미뤄졌습니다.",
        ongoing: { months: 36, growth: 0.15 },
        followups: [{ after: 36, text: "자체 발사체 시험 발사가 성공했습니다. 우주 개발의 새 장이 열렸습니다.", tone: "good", effects: { approval: 3, economy: 2 } }] }
    ]
  },
  {
    id: "db_dip_033", category: "diplomacy", speaker: "외교장관", icon: "🕊️",
    title: "{rival}에 대지진",
    text: "{title}님, {rival}에 대지진이 나 큰 피해가 났습니다. 오랜 갈등 상대지만, 구호대를 보내면 관계를 바꿀 기회가 될 수도 있습니다. 국내 여론은 반반입니다.",
    choices: [
      { label: "구호대를 보낸다", effects: { diplomacy: 7, approval: -3 },
        result: "우리 구호대가 현장에 도착했습니다. 현지 주민들이 구호대에 박수를 보냈습니다.",
        followups: [{ after: 6, text: "{rival:이} 구호 지원에 대한 감사 서한을 보내왔습니다. 양국 관계에 작은 온기가 돌았습니다.", tone: "good", effects: { diplomacy: 3 } }] },
      { label: "국제기구를 통해 조용히 돕는다", effects: { diplomacy: 3, economy: -2 },
        result: "국제기구 이름으로 구호품이 전달됐습니다. 생색은 나지 않았습니다." },
      { label: "돕지 않는다", effects: { approval: 2, diplomacy: -4 },
        result: "지원하지 않기로 했습니다. 해외 언론은 '갈등이 인도주의를 이겼다'고 썼습니다." }
    ]
  },
  {
    id: "db_dip_034", category: "security", speaker: "정보기관장", icon: "🕵️",
    title: "연구비로 여론을 산다는 첩보",
    text: "{title}님, {power} 정부가 지원하는 문화원과 연구소가 우리 정치인과 학자들에게 거액의 연구비를 주며 여론 공작을 벌인다는 첩보입니다. 증거는 아직 정황뿐입니다.",
    choices: [
      { label: "문화원을 폐쇄한다", effects: { security: 5, diplomacy: -6 },
        result: "문화원 문이 닫혔습니다. {power:은} '교류를 막는 행위'라며 반발했습니다." },
      { label: "외국 자금 공개법을 만든다", effects: { security: 3, approval: 2, diplomacy: -2 },
        result: "외국에서 받은 연구비를 모두 공개하도록 했습니다. 학계 일부는 연구 위축을 걱정했습니다.",
        ongoing: { months: 24, effects: { security: 0.1 } } },
      { label: "증거가 나올 때까지 지켜본다", effects: { diplomacy: 3, security: -4 },
        result: "관계는 지켰습니다. 정보기관 안에서는 불만이 쌓였습니다.",
        followups: [{ after: 10, text: "지켜보던 연구소의 여론 공작 문건이 언론에 폭로됐습니다.", tone: "bad", effects: { approval: -3 } }] }
    ]
  },

  // ===================== 나라 성격별 (새 결정) =====================
  {
    id: "db_tag_018", category: "security", speaker: "평화협상 특사", icon: "🕊️",
    title: "휴전 협상안이 나왔습니다",
    text: "{title}님, 국제 중재단이 휴전 협상안을 내놨습니다. 지금 전선에서 멈추자는 내용인데, 그러면 일부 지역을 상대 무장 세력이 계속 차지하게 됩니다. 군은 조금만 더 밀어붙이면 된다고 합니다.",
    tags: ["conflict"],
    choices: [
      { label: "휴전안에 서명한다", effects: { security: 6, diplomacy: 6, approval: -5 },
        result: "총성이 멎었습니다. 고향 땅을 되찾지 못한 피란민들은 분노했습니다.", setFlags: ["db_ceasefire"],
        ongoing: { months: 24, growth: 0.5 } },
      { label: "공세를 이어간다", effects: { approval: 3, security: -5, economy: -5 }, debt: 3,
        result: "공세가 이어졌습니다. 전선은 조금 움직였고 사상자 명단은 길어졌습니다.",
        ongoing: { months: 12, effects: { security: -0.15 }, growth: -0.4 } },
      { label: "포로 교환부터 제안한다", effects: { diplomacy: 4, approval: 4, security: -2 },
        result: "포로 수백 명이 가족 품으로 돌아왔습니다. 본 협상은 다음으로 미뤄졌습니다." }
    ]
  },
  {
    id: "db_tag_019", category: "security", speaker: "합참의장", icon: "🪖",
    title: "휴전이 흔들립니다",
    text: "{title}님, 휴전 몇 달 만에 전선 곳곳에서 위반 사례가 보고되고 있습니다. 어젯밤 포격으로 마을 하나가 불탔습니다. 휴전을 지킬지, 대응할지 정해야 합니다.",
    tags: ["conflict"], requires: ["db_ceasefire"], minMonth: 6, weight: 2,
    choices: [
      { label: "국제 감시단 확대를 요구한다", effects: { diplomacy: 5, security: -3 },
        result: "감시단이 두 배로 늘었습니다. 위반 사례가 눈에 띄게 줄었습니다.",
        followups: [{ after: 6, text: "감시단 확대 뒤 첫 피란민 귀향 행렬이 시작됐습니다.", tone: "good", effects: { approval: 3 } }] },
      { label: "제한적으로 응징한다", effects: { security: 5, approval: 2, diplomacy: -5 },
        result: "상대 포대를 정밀 타격했습니다. 휴전은 아슬아슬하게 이어졌습니다." },
      { label: "무장해제·재통합 사업을 앞당긴다", effects: { security: 3, economy: -4 }, debt: 1.5,
        result: "무기를 내려놓는 전투원에게 일자리와 교육을 약속했습니다. 첫 달에만 수백 명이 신청했습니다.",
        ongoing: { months: 24, effects: { security: 0.15 } } }
    ]
  },
  {
    id: "db_tag_020", category: "security", speaker: "국방장관", icon: "☢️",
    title: "핵실험을 하자는 강경파",
    text: "{title}님, 군부와 강경파가 새 핵탄두 성능을 확인하려면 핵실험이 필요하다고 주장합니다. 실험하면 국제사회의 거센 반발과 제재가 뒤따를 겁니다.",
    tags: ["nuclear"],
    choices: [
      { label: "핵실험을 승인한다", effects: { security: 6, diplomacy: -12, environment: -5 },
        result: "지하 핵실험이 이뤄졌습니다. 세계 주요국이 일제히 규탄 성명을 냈습니다.",
        ongoing: { months: 12, effects: { diplomacy: -0.2 } } },
      { label: "컴퓨터 모의실험으로 대신한다", effects: { security: 2, economy: -3 }, debt: 1,
        result: "슈퍼컴퓨터 모의실험 시설을 늘렸습니다. 강경파는 만족하지 못했습니다." },
      { label: "핵실험 유예를 선언한다", effects: { diplomacy: 7, security: -3, approval: -2 },
        result: "실험 유예 선언을 국제사회가 환영했습니다. 군부는 불만을 감추지 않았습니다." }
    ]
  },
  {
    id: "db_tag_021", category: "diplomacy", speaker: "군축대사", icon: "☢️",
    title: "핵탄두 감축 협상",
    text: "{title}님, 국제 군축 회의에서 핵보유국들이 탄두를 함께 줄이자는 협상안이 나왔습니다. 합의하면 관리 비용과 긴장이 줄지만, 다른 나라들이 약속을 지킬지 검증하기가 쉽지 않습니다.",
    tags: ["nuclear"], minMonth: 24,
    choices: [
      { label: "감축에 서명한다", effects: { diplomacy: 8, security: -4, economy: 2 },
        result: "탄두 일부를 해체하기로 했습니다. 남는 예산은 재래식 전력에 돌렸습니다.",
        ongoing: { months: 24, effects: { diplomacy: 0.1 } } },
      { label: "검증 장치부터 요구한다", effects: { diplomacy: 2, security: 2, economy: -2 },
        result: "협상이 길어졌습니다. 검증 조항이 들어가야 서명하겠다는 입장을 지켰습니다." },
      { label: "협상에서 빠진다", effects: { security: 4, diplomacy: -7 },
        result: "군축 협상에서 빠지겠다고 발표했습니다. 새 군비 경쟁 우려가 커졌습니다.",
        ongoing: { months: 12, effects: { economy: -0.1 } } }
    ]
  },
  {
    id: "db_tag_022", category: "diplomacy", speaker: "석유장관", icon: "🛢️",
    title: "줄어든 생산 할당량",
    text: "{title}님, 산유국 협의체 회의에서 우리에게 배정된 생산 할당량이 지난해보다 10% 줄었습니다. 받아들이면 수입이 줄고, 거부하면 협의체 안에서 고립됩니다.",
    tags: ["oil"],
    choices: [
      { label: "할당량을 받아들인다", effects: { diplomacy: 5, economy: -4 },
        result: "협의체 결속은 지켰습니다. 유전 개발 계획 몇 개가 미뤄졌습니다." },
      { label: "할당량 재조정을 요구한다", effects: { economy: 2, approval: 2, diplomacy: -2 },
        result: "몇 주간의 줄다리기 끝에 감축 폭을 5%로 줄였습니다." },
      { label: "협의체를 탈퇴한다", effects: { economy: 6, diplomacy: -9 }, gdp: 0.8,
        result: "할당량에서 벗어나 마음껏 생산하기 시작했습니다. 회원국들과의 관계는 차갑게 식었습니다.",
        ongoing: { months: 24, effects: { diplomacy: -0.1 }, growth: 0.3 } }
    ]
  },
  {
    id: "db_tag_023", category: "diplomacy", speaker: "통일 담당 장관", icon: "👪",
    title: "이산가족 상봉",
    text: "{title}님, {rival} 쪽이 이산가족 상봉을 받아들이겠다고 알려 왔습니다. 대가로 식량과 비료 지원을 요구합니다. 상봉 신청자 대부분은 여든을 넘겼습니다.",
    tags: ["divided"],
    choices: [
      { label: "지원하고 상봉을 성사시킨다", effects: { approval: 6, diplomacy: 4, economy: -3 },
        result: "수십 년 만에 가족들이 서로를 끌어안았습니다. 상봉장은 눈물바다였습니다.",
        followups: [{ after: 12, text: "이산가족 상봉을 정례화하기 위한 실무 회담이 열렸습니다.", tone: "good", effects: { diplomacy: 2 } }] },
      { label: "조건 없는 상봉을 요구한다", effects: { security: 2, approval: -3 },
        result: "{rival:은} 조건 없는 상봉을 거부했습니다. 신청자 가족들은 또 기다려야 했습니다." },
      { label: "영상 상봉으로 대신한다", effects: { approval: 2, diplomacy: 2, economy: -1 },
        result: "화면 너머로 가족들이 안부를 나눴습니다. 직접 만나지 못한 아쉬움은 컸습니다." }
    ]
  },
  {
    id: "db_tag_024", category: "diplomacy", speaker: "외교장관", icon: "🕊️",
    title: "중립국에서 비밀 협상을",
    text: "{title}님, {power:과} 그 상대국이 우리 중립국 지위를 믿고 {capital}에서 비밀 협상을 열고 싶어 합니다. 성공하면 위상이 오르지만, 실패하면 양쪽 모두에게 원망을 살 수 있습니다.",
    tags: ["neutral"], excludes: ["db_neutral_end"],
    choices: [
      { label: "비밀 협상을 주선한다", effects: { diplomacy: 8, security: -3 },
        result: "협상단이 조용히 {capital}에 들어왔습니다. 첫 회의에서 포로 교환에 합의했습니다.",
        followups: [{ after: 8, text: "{capital} 비밀 협상이 알려지며 {country}의 중재 외교가 국제적 주목을 받았습니다.", tone: "good", effects: { diplomacy: 3 } }] },
      { label: "공개 중재로 바꾸자고 제안한다", effects: { diplomacy: 2, approval: 2, economy: -1 },
        result: "공개 회담으로 바뀌자 양측 모두 말을 아꼈습니다. 성과는 크지 않았습니다." },
      { label: "중재를 사양한다", effects: { security: 2, diplomacy: -4 },
        result: "괜한 위험을 피했습니다. '중립국이 몸을 사린다'는 평이 나왔습니다." }
    ]
  },
  {
    id: "db_tag_025", category: "security", speaker: "유럽 담당 장관", icon: "🇪🇺",
    title: "유럽 공동 방위 기금",
    text: "{title}님, 유럽연합이 공동 방위 기금을 만들자며 회원국마다 분담금을 정했습니다. 우리 몫이 생각보다 큽니다. 내면 유럽 방산 사업에 참여할 수 있습니다.",
    tags: ["eu"],
    choices: [
      { label: "분담금을 낸다", effects: { security: 6, diplomacy: 4, economy: -4 }, debt: 1.5,
        result: "공동 방위 기금에 합류했습니다. 우리 방산 기업들도 유럽 사업에 이름을 올렸습니다.",
        ongoing: { months: 24, effects: { security: 0.1 } } },
      { label: "분담금 감면을 요구한다", effects: { economy: 2, diplomacy: -4 },
        result: "감면을 얻어 냈지만, 회의장 분위기는 싸늘했습니다." },
      { label: "국민투표에 부친다", effects: { approval: 4, diplomacy: -2, security: -2 },
        result: "국민투표가 몇 달 뒤로 잡혔습니다. 그동안 공동 사업 참여는 보류됐습니다." }
    ]
  },
  {
    id: "db_tag_026", category: "diplomacy", speaker: "외교장관", icon: "🕌",
    title: "둘로 갈린 아랍연맹",
    text: "{title}님, 아랍연맹 정상회의를 앞두고 회원국 두 진영이 서로 반대편 결의안을 지지해 달라고 압박합니다. {neighbor:은} 이미 한쪽에 섰습니다.",
    tags: ["arab"],
    choices: [
      { label: "{neighbor:과} 같은 편에 선다", effects: { diplomacy: 3, security: 3, approval: -2 },
        result: "{neighbor:과}의 결속을 다졌습니다. 반대 진영은 우리 대표단과의 만찬을 취소했습니다." },
      { label: "중재안을 직접 낸다", effects: { diplomacy: 6, security: -3 },
        result: "우리 중재안이 회의 의제로 올랐습니다. 양 진영 모두 우리 눈치를 보게 됐습니다.",
        followups: [{ after: 6, text: "아랍연맹이 우리 중재안을 바탕으로 공동 성명을 냈습니다.", tone: "good", effects: { diplomacy: 3 } }] },
      { label: "회의에 낮은 급을 보낸다", effects: { security: 2, diplomacy: -4 },
        result: "장관급 대표만 보냈습니다. 존재감이 없었다는 평이 나왔습니다." }
    ]
  },
  {
    id: "db_tag_027", category: "economy", speaker: "에너지장관", icon: "🔌",
    title: "국경을 넘는 전력망",
    text: "{title}님, {neighbor:이} 국경을 넘는 전력망을 연결하자고 제안했습니다. 사막의 태양광 전기를 나눠 쓰면 정전이 줄지만, 전력 공급의 일부를 남의 손에 맡기게 됩니다.",
    tags: ["arab"],
    choices: [
      { label: "전력망을 잇는다", effects: { economy: 5, diplomacy: 4, security: -4 }, debt: 1,
        result: "국경 송전탑이 이어졌습니다. 여름 정전이 눈에 띄게 줄었습니다.",
        ongoing: { months: 24, effects: { environment: 0.1 }, growth: 0.2 } },
      { label: "우리 태양광 단지부터 짓는다", effects: { environment: 5, economy: -4 }, debt: 2,
        result: "사막에 거대한 태양광 단지가 들어서기 시작했습니다. 완공까지는 몇 년이 걸립니다.",
        ongoing: { months: 36, effects: { environment: 0.1 } } },
      { label: "지금처럼 가스 발전에 기댄다", effects: { economy: 2, environment: -4 },
        result: "당장 돈은 들지 않았습니다. 여름마다 정전 걱정이 이어졌습니다." }
    ]
  },
  {
    id: "db_tag_028", category: "security", speaker: "국가안보보좌관", icon: "🛰️",
    title: "우주 무기 금지 조약",
    text: "{title}님, {power:이} 우주 공간에 무기를 두지 말자는 조약을 함께 만들자고 제안했습니다. 서명하면 군비 경쟁 부담이 줄지만, 우리가 앞서 있는 위성 요격 기술도 묶입니다.",
    tags: ["superpower"],
    choices: [
      { label: "조약에 서명한다", effects: { diplomacy: 7, security: -4, economy: 2 },
        result: "우주 무기 금지 조약이 체결됐습니다. 군 수뇌부는 불만을 감추지 않았습니다." },
      { label: "검증 조항을 고집한다", effects: { security: 3, diplomacy: -3 },
        result: "협상이 몇 년째 이어지게 됐습니다. 그사이 기술 개발은 계속됐습니다." },
      { label: "우주군을 증강한다", effects: { security: 7, economy: -5, diplomacy: -5 }, debt: 2,
        result: "우주군 예산이 두 배가 됐습니다. 다른 강국들도 맞대응을 예고했습니다.",
        ongoing: { months: 24, growth: 0.1 } }
    ]
  },
  {
    id: "db_tag_029", category: "politics", speaker: "비서실장", icon: "🗳️",
    title: "독립 주민투표 법안",
    text: "{title}님, 자치 의회에서 독립 여부를 묻는 주민투표 법안이 발의됐습니다. 본국 정부는 '절대 불가'라는 입장이고, 거리에서는 찬반 집회가 연일 열립니다.",
    tags: ["territory"],
    choices: [
      { label: "주민투표를 추진한다", effects: { approval: 6, diplomacy: -7, security: -4 },
        result: "투표 일정이 발표됐습니다. 본국 정부는 예산 지원을 끊겠다고 경고했습니다.",
        ongoing: { months: 12, growth: -0.3 },
        followups: [{ after: 10, text: "주민투표 결과 현 체제 유지가 근소하게 앞섰습니다. 갈등의 불씨는 남았습니다.", tone: "neutral", effects: { approval: -2 } }] },
      { label: "자치권 확대 협상으로 돌린다", effects: { diplomacy: 4, approval: -3 },
        result: "본국과 자치권 확대 협상을 시작했습니다. 양쪽 강경파 모두 불만이었습니다." },
      { label: "법안을 막는다", effects: { security: 4, diplomacy: 3, approval: -8 },
        result: "법안이 의회에서 막혔습니다. 독립 지지자들이 대규모 시위를 벌였습니다." }
    ]
  },
  {
    id: "db_tag_030", category: "economy", speaker: "재정 책임자", icon: "💼",
    title: "본국이 세제 특례를 없앤답니다",
    text: "{title}님, 본국 정부가 우리 지역에 주던 세제 특례를 없애겠다고 통보했습니다. 특례가 사라지면 기업 수십 곳이 떠날 수 있습니다.",
    tags: ["territory"],
    choices: [
      { label: "본국 의회에 직접 로비한다", effects: { diplomacy: 4, economy: 2, approval: -2 },
        result: "로비 끝에 특례 폐지가 5년 유예됐습니다. '굽신 외교'라는 비판도 나왔습니다." },
      { label: "지역 자체 세제를 만든다", effects: { approval: 4, economy: -2, diplomacy: -4 },
        result: "독자 세제안을 만들었습니다. 본국과의 긴장이 높아졌습니다." },
      { label: "새 산업을 유치해 버틴다", effects: { economy: -4, environment: -2 }, debt: 1.5,
        result: "관광·물류 특구 계획을 발표했습니다. 성과는 몇 년 뒤에나 나타납니다.",
        ongoing: { months: 36, growth: 0.3 } }
    ]
  },
  {
    id: "db_tag_031", category: "diplomacy", speaker: "기후 이주 담당 장관", icon: "🌊",
    title: "기후 이주 협정 제안",
    text: "{title}님, {partner:이} 해수면 상승으로 집을 잃을 우리 국민을 해마다 일정 인원 받아 주겠다는 '기후 이주 협정'을 제안했습니다. 대신 우리 바다의 어업권 일부를 요구합니다.",
    tags: ["sea_level"],
    choices: [
      { label: "협정에 서명한다", effects: { approval: 4, diplomacy: 4, economy: -4 },
        result: "첫 이주 가정들이 새 나라로 떠났습니다. 공항 배웅 행렬이 길었습니다.",
        followups: [{ after: 12, text: "새 나라에 정착한 기후 이주민들이 첫 문화 센터를 열었습니다.", tone: "good", effects: { approval: 2 } }] },
      { label: "어업권 없이 다시 협상한다", effects: { economy: 2, diplomacy: -3 },
        result: "협상이 길어졌습니다. 이주를 기다리는 가족들은 불안해했습니다." },
      { label: "떠나지 않고 섬을 높인다", effects: { approval: 5, economy: -6, environment: -3 }, debt: 4,
        result: "땅을 메워 높이는 공사를 시작했습니다. 나라를 지키겠다는 결의에 국민들이 박수를 보냈습니다.",
        followups: [{ after: 24, text: "땅 높이기 1단계 공사가 끝나 저지대 마을의 침수가 줄었습니다.", tone: "good", effects: { approval: 3 } }] }
    ]
  },
  {
    id: "db_tag_032", category: "diplomacy", speaker: "금융감독원장", icon: "🏦",
    title: "돈세탁 의혹 계좌를 동결하라",
    text: "{title}님, {ally:이} 우리 은행들이 제재 대상국의 돈을 세탁해 준다며 관련 계좌를 동결하라고 요구했습니다. 거부하면 우리 은행들의 국제 결제망 접근을 막겠다고 합니다.",
    tags: ["finance"],
    choices: [
      { label: "계좌를 동결하고 조사한다", effects: { diplomacy: 7, economy: -5 }, gdp: -0.4,
        result: "의심 계좌 수천 개가 동결됐습니다. 해외 고객 상당수가 다른 금융 중심지로 떠났습니다.",
        ongoing: { months: 12, growth: -0.3 } },
      { label: "자체 조사를 약속하며 시간을 번다", effects: { economy: 2, diplomacy: -3 },
        result: "자체 조사단을 꾸렸습니다. {ally} 쪽의 압박은 계속됐습니다.",
        followups: [{ after: 6, text: "자체 조사에서 은행 두 곳의 돈세탁 정황이 드러났습니다.", tone: "bad", effects: { approval: -2 } }] },
      { label: "금융 주권을 내세워 거부한다", effects: { economy: 4, approval: 2, diplomacy: -9 },
        result: "거부를 발표하자 우리 은행들의 해외 거래 비용이 크게 올랐습니다." }
    ]
  }

]);
