// 플레이할 수 있는 나라 (SPEC.md 5-1). gdp: 억 달러, population: 만 명
window.COUNTRIES = [
  { id: "kr", name: "대한민국", flag: "🇰🇷", capital: "서울", title: "대통령",
    desc: "반도체와 K-컬처의 나라. 북쪽 국경은 늘 긴장 상태, 출산율은 세계 최저.", difficulty: 2,
    stats: { economy: 60, approval: 50, security: 50, diplomacy: 55, environment: 45 },
    gdp: 18500, population: 5100, tags: ["export", "divided", "aging", "tech"] },

  { id: "us", name: "미국", flag: "🇺🇸", capital: "워싱턴 D.C.", title: "대통령",
    desc: "세계 최강대국. 모두가 당신을 쳐다보고, 모두가 당신에게 뭔가를 바란다.", difficulty: 2,
    stats: { economy: 70, approval: 45, security: 75, diplomacy: 60, environment: 40 },
    gdp: 300000, population: 34000, tags: ["superpower", "finance", "tech"] },

  { id: "jp", name: "일본", flag: "🇯🇵", capital: "도쿄", title: "대통령",
    desc: "기술과 장인의 섬나라. 지진과 태풍, 그리고 늙어가는 사회가 숙제.", difficulty: 2,
    stats: { economy: 55, approval: 50, security: 55, diplomacy: 60, environment: 55 },
    gdp: 43000, population: 12300, tags: ["island", "aging", "disaster", "tech", "export"] },

  { id: "de", name: "독일", flag: "🇩🇪", capital: "베를린", title: "대통령",
    desc: "유럽의 엔진. 탄탄한 제조업과 깐깐한 국민, 그리고 끝없는 EU 회의.", difficulty: 1,
    stats: { economy: 60, approval: 55, security: 50, diplomacy: 70, environment: 60 },
    gdp: 49000, population: 8400, tags: ["eu", "export", "aging", "tech"] },

  { id: "gb", name: "영국", flag: "🇬🇧", capital: "런던", title: "대통령",
    desc: "금융의 수도 런던을 품은 섬나라. 홍차는 식어가고 물가는 오른다.", difficulty: 2,
    stats: { economy: 55, approval: 45, security: 60, diplomacy: 60, environment: 55 },
    gdp: 38000, population: 6900, tags: ["island", "finance"] },

  { id: "in", name: "인도", flag: "🇮🇳", capital: "뉴델리", title: "대통령",
    desc: "세계에서 사람이 가장 많은 나라. 젊은 인구는 곧 기회이자 폭탄.", difficulty: 2,
    stats: { economy: 55, approval: 55, security: 50, diplomacy: 55, environment: 35 },
    gdp: 44000, population: 145000, tags: ["developing", "young", "agriculture"] },

  { id: "br", name: "브라질", flag: "🇧🇷", capital: "브라질리아", title: "대통령",
    desc: "아마존과 삼바의 나라. 자원은 넘치는데 왜 늘 위기일까.", difficulty: 2,
    stats: { economy: 45, approval: 50, security: 45, diplomacy: 55, environment: 60 },
    gdp: 23000, population: 21300, tags: ["developing", "agriculture", "tourism"] },

  { id: "sa", name: "사우디아라비아", flag: "🇸🇦", capital: "리야드", title: "대통령",
    desc: "석유로 부자가 된 사막의 나라. 석유 이후의 시대를 준비해야 한다.", difficulty: 2,
    stats: { economy: 65, approval: 45, security: 55, diplomacy: 50, environment: 30 },
    gdp: 11500, population: 3400, tags: ["oil", "young"] },

  { id: "ch", name: "스위스", flag: "🇨🇭", capital: "베른", title: "대통령",
    desc: "알프스의 부자 중립국. 모든 게 너무 평화로워서 오히려 불안하다.", difficulty: 1,
    stats: { economy: 70, approval: 65, security: 50, diplomacy: 70, environment: 70 },
    gdp: 9500, population: 900, tags: ["neutral", "finance", "tourism"] },

  { id: "ng", name: "나이지리아", flag: "🇳🇬", capital: "아부자", title: "대통령",
    desc: "아프리카 최대 인구 대국. 석유도, 젊은이도 많지만 모든 게 불안정하다.", difficulty: 3,
    stats: { economy: 40, approval: 47, security: 38, diplomacy: 45, environment: 40 },
    gdp: 2800, population: 23000, tags: ["oil", "young", "developing"] },

  { id: "mv", name: "몰디브", flag: "🇲🇻", capital: "말레", title: "대통령",
    desc: "천국 같은 산호섬 나라. 문제는, 바닷물이 매년 조금씩 차오른다는 것.", difficulty: 3,
    stats: { economy: 48, approval: 58, security: 40, diplomacy: 52, environment: 35 },
    gdp: 75, population: 52, tags: ["island", "sea_level", "tourism"] }
];

// 세계 순위 비교용 GDP 표 (억 달러, 2027년 기준 게임용 근삿값). 내가 고른 나라는 엔진이 이름으로 빼고 비교한다.
window.WORLD_GDP = [
  { name: "미국", gdp: 300000 }, { name: "중국", gdp: 195000 }, { name: "독일", gdp: 49000 },
  { name: "인도", gdp: 44000 }, { name: "일본", gdp: 43000 }, { name: "영국", gdp: 38000 },
  { name: "프랑스", gdp: 33000 }, { name: "이탈리아", gdp: 24000 }, { name: "캐나다", gdp: 23500 },
  { name: "브라질", gdp: 23000 }, { name: "러시아", gdp: 21000 }, { name: "대한민국", gdp: 18500 },
  { name: "호주", gdp: 18500 }, { name: "멕시코", gdp: 18000 }, { name: "스페인", gdp: 17500 },
  { name: "인도네시아", gdp: 14500 }, { name: "튀르키예", gdp: 14000 }, { name: "네덜란드", gdp: 12500 },
  { name: "사우디아라비아", gdp: 11500 }, { name: "스위스", gdp: 9500 }, { name: "폴란드", gdp: 9500 },
  { name: "대만", gdp: 8500 }, { name: "벨기에", gdp: 6900 }, { name: "아르헨티나", gdp: 6500 },
  { name: "스웨덴", gdp: 6200 }, { name: "아일랜드", gdp: 6000 }, { name: "이스라엘", gdp: 5600 },
  { name: "싱가포르", gdp: 5500 }, { name: "아랍에미리트", gdp: 5500 }, { name: "태국", gdp: 5500 },
  { name: "오스트리아", gdp: 5300 }, { name: "노르웨이", gdp: 5000 }, { name: "필리핀", gdp: 5000 },
  { name: "베트남", gdp: 5000 }, { name: "방글라데시", gdp: 4800 }, { name: "말레이시아", gdp: 4500 },
  { name: "덴마크", gdp: 4300 }, { name: "콜롬비아", gdp: 4200 }, { name: "남아프리카공화국", gdp: 4100 },
  { name: "이집트", gdp: 3800 }, { name: "파키스탄", gdp: 3800 }, { name: "루마니아", gdp: 3700 },
  { name: "칠레", gdp: 3500 }, { name: "체코", gdp: 3500 }, { name: "핀란드", gdp: 3100 },
  { name: "포르투갈", gdp: 3000 }, { name: "카자흐스탄", gdp: 2900 }, { name: "페루", gdp: 2900 },
  { name: "나이지리아", gdp: 2800 }, { name: "뉴질랜드", gdp: 2700 }, { name: "그리스", gdp: 2500 },
  { name: "이라크", gdp: 2500 }, { name: "헝가리", gdp: 2200 }, { name: "카타르", gdp: 2200 },
  { name: "우크라이나", gdp: 1900 }, { name: "모로코", gdp: 1600 }, { name: "에티오피아", gdp: 1500 },
  { name: "쿠웨이트", gdp: 1500 }, { name: "케냐", gdp: 1200 }, { name: "에콰도르", gdp: 1200 },
  { name: "코스타리카", gdp: 950 }, { name: "스리랑카", gdp: 900 }, { name: "룩셈부르크", gdp: 900 },
  { name: "크로아티아", gdp: 900 }, { name: "파나마", gdp: 900 }, { name: "가나", gdp: 850 },
  { name: "탄자니아", gdp: 850 }, { name: "우루과이", gdp: 800 }, { name: "요르단", gdp: 550 },
  { name: "캄보디아", gdp: 500 }, { name: "네팔", gdp: 450 }, { name: "아이슬란드", gdp: 350 },
  { name: "몰타", gdp: 250 }, { name: "몽골", gdp: 220 }, { name: "자메이카", gdp: 210 },
  { name: "브루나이", gdp: 160 }, { name: "모리셔스", gdp: 160 }, { name: "바하마", gdp: 150 },
  { name: "몰디브", gdp: 75 }, { name: "피지", gdp: 60 }, { name: "부탄", gdp: 35 },
  { name: "세이셸", gdp: 23 }, { name: "사모아", gdp: 10 }, { name: "통가", gdp: 6 },
  { name: "투발루", gdp: 0.7 }
];
