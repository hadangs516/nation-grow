# 나라 키우기 v2 설계서 (팀 계약서)

> 이 문서가 모든 작업자(엔진, 나라 데이터, 로그 작가, 결정 작가)의 약속이다. 형식을 바꾸고 싶으면 팀장에게 먼저 말한다.

## 1. 한 줄 요약
206개 나라 중 한 곳이 **무작위로** 정해지고, 플레이어는 그 나라의 지도자로 취임한다. 시간은 **한 달씩 자동으로** 흐른다. 플레이어는 **국정 기조(큰 방향)** 만 정하고, 세부적인 일은 **국정 기록(로그)** 으로 알아서 쌓인다. 몇 달에 한 번 **결정의 순간**이 모달로 뜨면 그때만 고른다. 임기 규칙은 나라의 정치 체제를 따른다(미국 4년 중임, 한국 5년 단임, 영국 총선, 중국 당 대회, 북한 종신 등).

- 장르 참고: 실시간으로 흐르는 인생 시뮬레이션의 진행 방식(위쪽 진행 바, 쌓이는 기록, 가끔 뜨는 결정 창). **다른 게임의 문구, 그림, 화면 모양은 베끼지 않는다.** 우리 게임만의 말투와 화면으로 만든다.
- 순수 HTML/CSS/바닐라 JS. 빌드 도구, CDN, fetch() 금지. 데이터는 `<script>`로 읽는 전역 변수.
- 폰(세로 360px~)과 PC 모두 지원. 터치, 마우스, 키보드.

## 2. 파일과 담당

| 파일 | 담당 | 내용 |
|---|---|---|
| `index.html`, `style.css`, `game.js` | 엔진 (Codex) | 화면, 시간 흐름, 시뮬레이션 |
| `data/countries-asia.js` | 나라 작가 1 | 아시아 44개 |
| `data/countries-europe.js` | 나라 작가 2 | 유럽 50개 |
| `data/countries-africa.js` | 나라 작가 3 | 아프리카 54개 |
| `data/countries-americas.js` | 나라 작가 4 | 아메리카 41개 + 오세아니아 17개 |
| `data/logs-a.js` | 로그 작가 A | 국내 로그 |
| `data/logs-b.js`, `data/world.js` | 로그 작가 B | 대외·체제·지역 로그, 세계 사건 |
| `data/decisions-a.js` | 결정 작가 A | 결정 (경제·사회·환경·정치 체제) |
| `data/decisions-b.js` | 결정 작가 B | 결정 (안보·외교·위기·세계 사건) |
| `data/endings.js` | 팀장 | 엔딩 문구 |
| `tools/validate.js` | 팀장 | 데이터 검사 (`node tools/validate.js`) |

`index.html` 스크립트 순서: countries-asia, countries-europe, countries-africa, countries-americas, endings, world, logs-a, logs-b, decisions-a, decisions-b, game.js.

모든 데이터 파일은 덮어쓰지 말고 이어 붙인다:
```js
window.COUNTRIES = (window.COUNTRIES || []).concat([ ... ]);
window.LOGS = (window.LOGS || []).concat([ ... ]);
window.DECISIONS = (window.DECISIONS || []).concat([ ... ]);
window.WORLD_EVENTS = (window.WORLD_EVENTS || []).concat([ ... ]);
```

## 3. 스탯과 지표

### 3-1. 다섯 스탯 (0~100, 내부는 소수, 화면은 반올림)
`economy` 경제 💰, `approval` 민심 ❤️(=지지율 %로 보여 줌), `security` 안보 🛡️, `diplomacy` 외교 🤝, `environment` 환경 🌿.
하나라도 0이 되면 그 스탯의 엔딩.

### 3-2. 지표 (숫자)
- `gdp` 억 달러, `growth` 연 성장률 %, 1인당 GDP(달러) = gdp×1e8 / (pop×1e4)
- `pop` 만 명 (매달 `popGrowth`/12 % 증가)
- `debt` 정부부채 GDP 대비 %
- `inflation` 물가상승률 %, `unemployment` 실업률 %
- 세계 GDP 순위 (206개 나라 중)

## 4. 시간, 임기, 선거

- 1틱 = 1개월. 시작은 **2027년 1월**. 화면 맨 위 진행 바가 한 달 동안 차오르고, 다 차면 한 달이 지나간다.
- 1× 속도에서 한 달 ≈ 3초. 속도: 멈춤, 1×, 2×, 4×, 8×, "다음 결정까지"(결정이 뜰 때까지 빠르게).
- 최대 재임 30년(360개월). 넘으면 `cap` 엔딩(긴 집권의 끝).

### 4-1. 정치 체제 `gov.type`
| type | 뜻 | 임기 끝날 때 |
|---|---|---|
| `single` | 단임 (한국 5년, 멕시코 6년 등) | 임기 만료 → `retired` 엔딩 |
| `limited` | 연임 제한 (`limit`번까지. 미국 4년×2) | 마지막 임기 전까지는 선거, 마지막은 `retired` |
| `parliament` | 의원내각제 총선 (영국, 일본, 독일 등). 제한 없음 | 총선 |
| `open` | 선거는 있지만 연임 제한 없음 (권위주의 성향) | 선거. 선거 직전 "선거 관리" 결정(엔진 내장): 공정 선거 / 여론 단속 / 개표 조작 |
| `party` | 일당 체제 (중국, 베트남, 쿠바 등) | 당 대회: 장악력 (민심+안보)/2 ≥ 35(대회를 넘길 때마다 +2) 이면 유임, 아니면 `purged` 엔딩 |
| `life` | 종신·세습 (북한, 사우디 국왕 등) | 선거 없음. 민심이 25 아래로 6개월 이어지면 반란 위험 결정이 뜸 |

- 선거 득표율 = 20 + 민심×0.5 + 경제×0.12 + 무작위(−6~+6) − (이긴 임기 수×2.5, 오래 할수록 질림). 50 초과면 승리(의원내각제는 "과반 의석" 문구). 지면 `election_lost` 엔딩.
- 단임·연임제에서 결정으로 `gov_amend` 플래그가 생기면 연임 제한이 1회 늘어난다(개헌).

## 5. 데이터 형식

### 5-1. 나라 (`window.COUNTRIES`)
```js
{
  id: "KOR",                 // ISO 3166-1 alpha-3. 코소보는 "XKX"
  name: "대한민국",           // 정식 한국어 이름
  short: "한국",              // 로그용 짧은 이름
  flag: "🇰🇷",
  capital: "서울",
  cities: ["부산", "인천", "대구"],      // 수도 말고 큰 도시 2~4개 (도시국가는 구역·지명)
  region: "east_asia",       // 5-2 목록
  pop: 5170,                 // 만 명 (2025년 무렵)
  popGrowth: -0.1,           // 연 인구 증가율 %
  gdp: 17100,                // 억 달러, 명목 (2024~2025 무렵 근사)
  growth: 2.0,               // 최근 추세 연 성장률 %
  debt: 50,                  // 정부부채 GDP 대비 % (근사)
  exports: ["반도체", "자동차", "선박"],  // 주요 산업·수출품 2~4개
  partners: ["USA", "CHN", "JPN"],      // 가까운 교역국·우방 id 2~3개 (반드시 206개 안의 id)
  rival: "PRK",              // 긴장 관계인 나라 id. 마땅히 없으면 null
  neighbors: ["JPN", "CHN"], // 이웃 나라 id 1~4개 (섬나라는 가까운 나라)
  gov: {
    type: "single",          // 4-1 표
    title: "대통령",          // 플레이어 직함: 대통령, 총리, 총통, 국가주석, 국무위원장, 국왕, 에미르, 행정장관, 지사 등
    term: 5,                 // 한 임기 연수 (party는 당 대회 주기, life는 0)
    limit: 1,                // 최대 임기 수 (제한 없으면 0)
    how: "국민 직접선거"       // 어떻게 그 자리에 오르는지 한 줄
  },
  stats: { economy: 62, approval: 55, security: 60, diplomacy: 58, environment: 50 }, // 25~80 사이
  tags: ["export", "divided", "aging", "tech"],   // 5-3 목록, 1~5개
  names: ["김도윤", "이서연", "박지훈"],  // 그 나라에 흔한 지어낸 이름 3개 (실존 정치인 금지)
  desc: "반도체와 K-팝의 나라. 북쪽과의 긴장이 늘 깔려 있습니다.",  // 한 줄 소개, 존댓말
  facts: ["사실 1", "사실 2"]  // 잘 알려진 사실 1~3개. 확실한 것만
}
```
- 시작 스탯은 실제 사정을 반영한다(전쟁 중이면 안보 낮게, 부자 나라면 경제 높게). 그래도 첫 1~2년에 바로 망하지 않게 25 이상.
- 자치령(홍콩, 푸에르토리코, 괌 등)은 그 지역의 실제 최고 책임자 직함과 임기를 쓴다.

### 5-2. 지역 `region`
`east_asia`, `southeast_asia`, `south_asia`, `central_asia`, `middle_east`, `europe`, `africa`, `north_america`, `latin_america`, `caribbean`, `oceania`
(캅카스 3국은 `europe`, 이스라엘·팔레스타인·아랍 걸프는 `middle_east`, 북아프리카는 `africa`, 멕시코는 `north_america`, 중미·남미는 `latin_america`)

### 5-3. 태그 `tags` (24개)
export 수출 의존, divided 분단·영토 분쟁, aging 고령화, tech 기술 강국, superpower 강대국, island 섬나라, oil 산유국, developing 개발도상국, agriculture 농업 중심, tourism 관광, finance 금융 중심지, disaster 자연재해 잦음, young 젊은 인구, neutral 중립국, sea_level 해수면 상승 위협, eu 유럽연합 회원국, arab 아랍권, landlocked 내륙국, small 인구 100만 미만, nuclear 핵보유국, conflict 내전·전쟁·무장 분쟁 진행, mining 광물 자원, territory 자치령·특별행정구, authoritarian 권위주의

### 5-4. 로그 (`window.LOGS`)
매달 자동으로 0~2개씩 쌓이는 짧은 소식. 플레이어가 고르지 않는다.
```js
{
  id: "la_eco_001",          // 로그 작가 A는 la_, B는 lb_
  text: "{city}에 새 배터리 공장이 문을 열었습니다.",
  tone: "good",              // good | bad | neutral
  effects: { economy: 1 },   // 선택. 각 값 |v| ≤ 2
  gdp: 0.1,                  // 선택. 즉시 GDP ±% (|v| ≤ 0.3)
  debt: 0.5,                 // 선택. 부채 %p (|v| ≤ 1)
  focus: ["growth"],         // 선택. 이 국정 과제일 때 3배 잘 뜸 (6-1)
  tax: ["low"],              // 선택. 이 세금 정책일 때만
  align: true,               // 선택. true면 외교 노선이 "균형"이 아닐 때만 ({ally} 사용 시)
  tags: ["oil"], regions: ["africa"], countries: ["KOR"], gov: ["party"],   // 선택 필터 (하나라도 맞으면 통과)
  notTags: ["landlocked"],   // 선택. 이 태그가 하나라도 있는 나라는 제외
  when: { approval: "<30", debt: ">100" },   // 선택. 스탯·지표 조건 (모두 만족)
  minMonth: 0, maxMonth: 360,                // 선택. 재임 개월 수 조건
  weight: 1,                 // 선택. 기본 1
  note: "짧은 참고 사실 (출처)"   // 선택. 확실한 통계 상식만, 전체의 15% 이하
}
```

### 5-5. 결정 (`window.DECISIONS`)
몇 달에 한 번 모달로 뜨는 선택.
```js
{
  id: "da_eco_001",          // 결정 작가 A는 da_, B는 db_
  category: "economy",       // economy | approval | security | diplomacy | environment | politics | crisis
  speaker: "재무장관", icon: "💼",
  title: "물가가 치솟습니다",
  text: "{title}님, ... (2~4문장, 존댓말)",
  note: "선택. 참고 사실 한 줄",
  choices: [                 // 2~4개
    {
      label: "기준금리를 크게 올린다",
      effects: { economy: -4, approval: 4 },   // 각 |v| ≤ 15, 0 금지
      gdp: -0.8,             // 선택. 즉시 GDP ±% (|v| ≤ 5)
      debt: 2,               // 선택. 부채 %p (|v| ≤ 10)
      result: "결과 한두 문장 (기록에 남음)",
      setFlags: ["da_rate_hike"], clearFlags: [],
      ongoing: { months: 12, effects: { economy: 0.3 }, growth: 0.5 },   // 선택. 매달 효과 (|v| ≤ 1), growth는 연 성장률 %p (|v| ≤ 2), months ≤ 36
      followups: [           // 선택. N개월 뒤 자동으로 쌓이는 로그
        { after: 6, text: "금리 인상 반년, 집값 상승세가 멈췄습니다.", tone: "good", effects: { approval: 2 } }   // after ≤ 36, 각 |v| ≤ 5
      ]
    }
  ],
  // 아래는 로그와 같은 선택 필터
  tags, regions, countries, gov, when, minMonth, maxMonth, focus,
  requires: ["da_flag"],     // 이 플래그가 모두 있어야
  excludes: ["da_flag2"],    // 이 플래그가 하나라도 있으면 안 됨
  world: "w_pandemic",       // 선택. 이 세계 사건이 진행 중일 때만
  priority: true,            // 선택. 조건이 맞으면 다른 결정보다 먼저 (위기용)
  weight: 1, repeatable: false
}
```
`when`에 쓸 수 있는 키: 다섯 스탯 + `debt`, `inflation`, `unemployment`, `growth`. 값은 `"<30"`, `">70"` 같은 문자열.
플래그 `gov_amend`는 엔진이 아는 특별 플래그(개헌으로 연임 +1).

### 5-6. 세계 사건 (`window.WORLD_EVENTS`)
모든 나라에 영향을 주는 큰 흐름. 진행 중인 사건이 없을 때 매달 1/36 확률로 하나 시작.
```js
{
  id: "w_pandemic",
  title: "새 감염병 유행",
  text: "세계보건기구가 새 호흡기 감염병의 세계적 유행을 선언했습니다.",   // 시작 로그
  endText: "감염병 유행이 잦아들었습니다.",   // 끝 로그
  months: 18,
  growth: -2.5,             // 진행 중 모든 나라 연 성장률 %p
  effects: { approval: -3 }, // 시작할 때 플레이어 한 번
  tagGrowth: { tourism: -3, oil: -1 },   // 선택. 해당 태그 나라 추가 성장률 %p
  minMonth: 6, weight: 1
}
```
정해진 id 12개(반드시 이 id로 만든다): `w_recession` 세계 경기침체, `w_pandemic` 감염병 유행, `w_oil_spike` 유가 급등, `w_oil_crash` 유가 폭락, `w_ai_boom` AI 붐, `w_trade_war` 미중 무역전쟁, `w_far_war` 먼 곳의 큰 전쟁, `w_heatwave` 기록적 폭염·가뭄, `w_food_crisis` 식량 위기, `w_rate_hike` 미국 금리 급등, `w_crypto_crash` 암호화폐 폭락, `w_refugee` 대규모 난민 이동.

### 5-7. 텍스트 치환자
| 치환자 | 뜻 |
|---|---|
| `{country}` `{short}` | 플레이어 나라 이름 / 짧은 이름 |
| `{capital}` `{city}` | 수도 / cities 중 무작위 하나 |
| `{title}` `{leader}` | 직함 / 플레이어 이름 |
| `{export}` | exports 중 무작위 하나 |
| `{ally}` | 외교 노선으로 고른 나라 (균형이면 partners 중 무작위) |
| `{partner}` | partners 중 무작위 하나 |
| `{rival}` | rival 나라 (null이면 이 치환자를 쓴 로그·결정은 뜨지 않음) |
| `{neighbor}` | neighbors 중 무작위 하나 |
| `{power}` | 미국·중국·러시아·일본·독일·인도·영국·프랑스 중 플레이어 나라가 아닌 곳 무작위 |

한 문장 안에서 같은 치환자는 같은 값으로 바뀐다. 나라 치환자는 그 나라의 `short`로 바뀐다.
**"강대국 A", "이웃 나라 B" 같은 가짜 이름은 쓰지 않는다.** 다른 나라가 나오면 반드시 위 치환자로 실제 나라 이름이 들어가게 한다. 세계 사건은 실제 기관·나라 이름(미국 연준, 세계보건기구 등)을 직접 써도 된다.
조사 처리: 치환자 바로 뒤에 조사를 붙일 때는 엔진의 조사 표기 `{rival:은}` `{ally:이}` `{partner:과}` `{neighbor:을}` `{country:로}`를 쓴다(엔진이 받침에 맞춰 은/는, 이/가, 과/와, 을/를, 으로/로 선택). 조사 없이 "{rival} 정부", "{ally} 쪽"처럼 써도 된다.

## 6. 엔진 규칙 (game.js)

### 6-1. 국정 기조 (플레이어가 정하는 큰 방향, 언제든 바꿈)
- **국정 과제** `focus` 하나: `growth` 성장, `welfare` 복지, `security` 안보, `diplomacy` 외교, `environment` 환경, `tech` 기술·교육
- **세금** `tax`: `low` 감세, `normal` 유지, `high` 증세
- **외교 노선** `align`: 그 나라 partners 중 하나, 또는 `balance` 균형
- 매달 효과 (엔진 상수, 조정 가능):
  - growth: 경제 +0.45, 환경 −0.25, 성장률 +0.6%p, 부채 +0.05
  - welfare: 민심 +0.45, 경제 −0.1, 부채 +0.15
  - security: 안보 +0.45, 외교 −0.1, 경제 −0.05, 부채 +0.08
  - diplomacy: 외교 +0.45, 안보 −0.05
  - environment: 환경 +0.45, 경제 −0.15
  - tech: 경제 +0.1, 기술 축적 +1 (성장률 보너스 = min(1.5, 기술/60) %p)
  - tax low: 민심 +0.2, 부채 +0.25, 성장률 +0.3%p / high: 민심 −0.25, 부채 −0.25, 성장률 −0.3%p
  - align 나라 고름: 외교 +0.1, 경제 +0.05 / balance: 외교 +0.05
- 바꾼 직후 바로 효과. 바꾸면 기록에 "국정 과제를 ○○로 바꿨습니다" 한 줄.

### 6-2. 매달 계산 순서
1. 국정 기조 효과, 진행 중인 결정 여파(ongoing), 평균 회귀 `(50−s)×0.004`, 잡음 ±0.3, 집권 피로(두 번째 임기부터 민심 −0.12×(임기−1); party·life는 5년마다 1단계)
2. 성장률 = 나라 growth + (경제−50)×0.05 + (안보−50)×0.01 + (외교−50)×0.02 + (환경<25면 −0.5) + 국정 기조·세금·기술 보너스 + 세계 사건 + ongoing growth. [−15, 15]로 자름. GDP ×= 1 + 성장률/1200
3. 물가·실업은 목표값으로 매달 5%씩 다가감. 물가 목표 = 기본(developing 태그면 5, 아니면 2.5) + 부채 90 초과분×0.05 + 감세면 0.5 + (성장률−나라 growth)×0.3. 실업 목표 = 기본(developing 7, 아니면 5) − (성장률−나라 growth)×0.6 + 경제<40이면 (40−경제)×0.1
4. 물가 > 4면 민심 −0.04×(물가−4), 실업 > 7이면 민심 −0.05×(실업−7), 부채 > 100이면 경제 −0.02×(부채−100)/10
5. 예약된 followup 로그 처리, 그다음 무작위 로그 (85% 확률로 1개, 추가 35% 확률로 1개 더). 가중치 = weight × (focus 맞으면 3) × (tags·regions·countries가 지정돼 있고 맞으면 2). 같은 로그는 24개월 안에 다시 안 뜸
6. 정례 기록(엔진이 만듦): 3개월마다 분기 성장률, 2개월마다 여론조사 지지율, 매년 1월 연간 결산(GDP, 세계 순위 변화)
7. 다른 나라 GDP도 각자 growth + 세계 사건으로 자람 → 세계 순위 계산
8. 세계 사건 시작·종료 처리
9. 스탯 0 확인 → 엔딩. 임기 끝 확인 → 선거·당 대회·퇴임
10. 결정 타이머: 지난 결정 뒤 3~6개월(무작위)이 지나면 결정 모달. priority 결정이 조건 맞으면 먼저. 고르는 가중치는 weight × (focus 맞으면 2) × (필터가 지정돼 있고 맞으면 2). repeatable 아니면 한 번만
11. 자동 저장 (`localStorage` 키 `nation-grow-save-v2`)

### 6-3. 결정 효과 배율
결정 effects에 `DECISION_SCALE`(시작 1.0, 팀장이 시뮬레이션으로 조정)을 곱한다.

### 6-4. 나라 뽑기
- 206개 나라 균등 확률. 단, 이 브라우저에서 해 본 나라는 가중치 0.35, 바로 직전 판 나라는 0.1. **플레이어에게는 이 규칙을 알리지 않는다.**
- 기록 키 `nation-grow-history-v2`: `[{id, ending, grade, months, date}]`.
- 테스트용: `?country=KOR` 로 나라 고정, `?seed=N` 로 무작위 고정.

### 6-5. 엔딩과 등급
엔딩 키: 스탯 5개(economy, approval, security, diplomacy, environment), `election_lost`, `purged`, `retired`, `cap`.
점수 100점: 성장(연평균 실질 성장률 − 나라 growth − 1, −3~+3을 0~30점) + 순위(시작 순위 − 끝 순위 − 2, −10~+10을 0~20점) + 평균 지지율(20~70을 0~25점) + 엔딩(retired·cap 25, election_lost·purged 12, 나머지 0).
S ≥ 88, A ≥ 74, B ≥ 58, C ≥ 42, D ≥ 26, F. (206개국 시뮬레이션 기준: 아무렇게나 하면 대부분 C~B, 요령 있게 하면 B~A, S는 드묾)

## 7. 화면 (엔진)
1. **첫 화면**: 게임 이름, "취임하기" 버튼, 이어하기(저장 있을 때), 지난 재임 기록 목록(나라·엔딩·등급). 나라 선택 화면은 없다.
2. **취임 증서**: 뽑힌 나라의 국기, 이름, 직함, 플레이어 이름, 오르게 된 방식, 임기 규칙("4년 중임 · 최대 2번"), 수도, 인구, GDP, 1인당 GDP, 세계 순위, 부채, 소개, 사실들. 세계 평균과 비교 몇 줄. "같은 날 취임한 다른 지도자" 3명(다른 나라 무작위). "집무 시작" 버튼.
3. **집무 화면**
   - 맨 위 고정 바: 국기·나라, 큰 글씨 "재임 2년 3개월", "2029년 4월 · 대통령 ○○○", 한 달 진행 바, 속도 버튼(멈춤·1×·2×·4×·8×·다음 결정까지), 자동 결정 켜기/끄기. 다음 선거(또는 당 대회, 퇴임)까지 남은 기간.
   - 나라 카드 + 스탯 막대 + 지표.
   - 국정 기조 패널: 과제 6칩, 세금 3칩, 외교 노선 칩(partners + 균형). 칩 아래 효과 힌트(예: "경제↑ 환경↓").
   - 국정 기록: 최신이 위. 각 줄 = "2029.04" 날짜, 문장, 효과 표시(+/−), note는 작은 회색 글씨. 결정은 굵게 "결정: …". 세계 사건은 🌐 표시.
   - 옆 패널(PC는 오른쪽, 폰은 아래): 같은 날 취임한 지도자들 현황, 진행 중인 세계 사건, 재임 지도(1칸 = 1분기, 지지율 색).
4. **결정 모달**: `<dialog>`. 위에 "결정의 순간" + 날짜, 내려 두기 버튼(모달을 접고 화면 아래에 "결정 대기 중" 버튼, 시간은 멈춤). 아이콘·말하는 사람·제목·본문·note 상자·번호 붙은 선택지(키보드 1~4). "이제부터 자동으로 맡기기" 버튼. 고르면 닫히고 기록 맨 위에 결과가 남고 시간이 다시 흐른다.
5. **선거·당 대회 모달**: 득표율 막대 연출 후 결과.
6. **엔딩 화면**: 엔딩 제목·문구, 등급, 재임 기간, GDP·순위 변화, 평균 지지율, 재임 지도, 주요 결정 목록, "다시 취임하기"(새 나라 무작위).

## 8. 글쓰기 규칙 (모든 작가)
- 한국어. 기록·결과는 "~했습니다" 존댓말 과거형, 결정 본문은 보고하는 말투.
- 실존 정치인·유명인 이름 금지. 실존 기업 이름도 피한다.
- 전쟁, 쿠데타, 재난을 다루되 조롱하거나 미화하지 않는다.
- 한 나라만 해당하는 내용은 `countries` 필터를 단다.
- 통계·사실(note, facts)은 확실히 아는 것만. 모르면 쓰지 않는다.
