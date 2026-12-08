/* ─────────────────────────────────────────────────────────────
   이 블로그의 단일 데이터 원장.

   새 글을 올릴 때 할 일은 두 가지뿐이다:
     1. posts/ 에 글 HTML을 넣는다 (posts/_template.html 복사 권장)
     2. 아래 posts 배열 맨 위에 항목 하나를 추가한다

   홈의 글 목록, 카테고리 카운트, 필터, 글 하단의 이전/다음
   내비게이션이 전부 이 파일 하나에서 만들어진다 (assets/site.js).
   각 글 HTML 안의 사이드바·post-nav는 자바스크립트가 꺼져 있을
   때를 위한 예비일 뿐이므로 손대지 않아도 된다.

   필드 설명 (cats):
     mark     : 표지(타이포 커버)에 크게 찍는 짧은 이름
     hue      : 표지 색상(0~360). 카테고리마다 다른 색 한 톤
     featured : 홈 맨 위 '지금 쓰는 시리즈' 자리에 올릴 카테고리 (하나만)
     art      : 표지 그림. app(앱 아이콘 + 폰 프레임 속 화면) · web(아이콘 + 브라우저 창 속 화면) · image(파일 하나) ·
                draw(site.js의 ART에 있는 그림 이름). 없으면 mark 글자로 대신한다
   필드 설명 (posts):
     slug   : posts/<slug>.html 의 파일명
     cat    : cats 중 하나의 key
     series : 시리즈 묶음 (같은 series끼리 order 순으로 이전/다음 연결)
     order  : 시리즈 안에서의 순서 (읽는 순서)
     related: 시리즈 밖 관련 글의 slug 목록 ("관련"으로 연결)
     thumb  : 카드 썸네일(16:10, assets/thumbs/<slug>.webp). 없으면 카테고리 표지 그림을 대신 쓴다
     tag    : 카드 메타 줄에 카테고리 옆에 붙는 짧은 표식(예: "복습"). 없으면 생략
   ───────────────────────────────────────────────────────────── */

window.SEOK = {
  /* 사이트 설정. goatcounter: GoatCounter 계정 코드(<코드>.goatcounter.com).
     계정을 만들기 전까지는 방문 수집·조회수 표시가 조용히 꺼져 있다. */
  site: {
    title: "Seok Lab",
    url: "https://blog.seoklabs.com",
    since: "2026.08.18",
    goatcounter: "seok05",
    // 홈의 소개 카드와 글 끝 작가 카드가 같이 읽는 문구. 여기 한 곳만 고친다
    author: {
      name: "Seok",
      bio: "연구하면서 일하는 사람",
    },
  },

  cats: [
    {
      key: "cheotjan",
      art: { type: "app", icon: "assets/covers/cheotjan-icon.png", shot: "assets/covers/cheotjan-home.webp" },
      mark: "첫잔",
      hue: 16,
      featured: true,
      name: "바이브코딩 · 첫잔",
      desc: "위스키 기록 앱 첫잔을 만드는 동안 쓴 일지. 그날 정한 것과 아직 모르는 것.",
    },
    {
      key: "evalue",
      art: { type: "web", icon: "assets/covers/evalue-appicon.svg", shot: "assets/covers/evalue-landing.webp" },
      mark: "EValue",
      hue: 165,
      name: "사업 · EValue",
      note: "글의 예시 수치는 설명용이며 실제 시세가 아닙니다.", // 이 분류의 글 바닥글에만 붙는다
      desc: "지금 만들고 있는 서비스 EValue(중고 전기차 매물을 매일 지켜보며 값을 견주는 도구)를 만들며 부딪힌 문제와 결정의 기록.",
    },
    {
      key: "battery",
      art: { type: "image", src: "assets/covers/battery-cells.webp", width: "68%" },
      mark: "배터리",
      hue: 350,
      name: "연구 · 배터리",
      note: "글의 예시 수치는 설명용이며 실제 시세가 아닙니다.", // 이 분류의 글 바닥글에만 붙는다
      desc: "전기차의 심장인 배터리를 실험실과 데이터 양쪽에서 들여다본 기록.",
    },
    {
      key: "dft",
      art: { type: "image", src: "assets/covers/dft-namno2.webp", width: "64%" },
      mark: "DFT",
      hue: 30,
      name: "연구 · DFT",
      desc: "배터리 재료를 원자 단위에서 계산하는 법을 바닥부터 배우는 기록. 이론과 실습을 나란히.",
    },
    {
      key: "paper",
      art: { type: "image", src: "assets/covers/paper-sheets.webp", width: "62%" },
      mark: "Paper",
      hue: 210,
      name: "연구 · Paper",
      desc: "읽은 논문을 소화해서 남기는 리뷰. 수치, 논증 구조, 저자들이 그은 한계까지.",
    },
    {
      key: "homeserver",
      mark: "Home Server",
      hue: 265,
      name: "Home Server",
      desc: "집 미니PC를 서버로 만들고, 클라우드에 있던 앱 서버를 집으로 옮기는 기록.",
    },
  ],

  /* 홈의 주제 카드와 분류 탭. 분류(cats)를 사람이 찾는 갈래 넷으로 묶는다.
     cats  : 이 주제에 드는 분류 key들. 글 수는 여기서 자동으로 센다
     start : "처음부터 읽기"가 여는 글
     cover : 카드 그림(썸네일 경로. 다크 벌은 assets/thumbs/dark/에서 자동으로)
     예전 주소 ?cat=dft 같은 분류 key는 그 분류가 든 주제로 바뀐다.
     EValue(evalue·battery)는 끝난 프로젝트라 주제에서 뺐다(2026-12-08). 글은 '전체'에만 나온다 */
  groups: [
    {
      key: "research",
      label: "연구",
      cats: ["dft", "paper"],
      start: "dft-explained",
      cover: "assets/thumbs/dft-practice-5.webp",
      desc: "배터리 양극재를 계산하는 법을 처음부터 배우고, 그 방법으로 진행 중인 연구를 적습니다.",
    },
    {
      key: "cheotjan",
      label: "첫잔",
      cats: ["cheotjan"],
      start: "cheotjan-score-60",
      cover: "assets/thumbs/cheotjan-apk-103mb.webp",
      desc: "위스키를 처음 마시는 사람을 위한 기록 앱을 만든 일지입니다. 그날 정한 것과 지운 것을 남겼습니다.",
    },
    {
      key: "homeserver",
      label: "Home Server",
      cats: ["homeserver"],
      start: "home-server-tunnel",
      cover: "assets/thumbs/home-server-tunnel.webp",
      desc: "집 미니PC를 서버로 만들고, 첫잔의 서버를 클라우드에서 집으로 옮기는 과정입니다.",
    },
  ],

  posts: [
    {
      slug: "home-server-tunnel",
      thumb: "assets/thumbs/home-server-tunnel.webp",
      figure: "열린 포트 0개", // 그날의 숫자: 공유기·미니PC에 새로 연 포트 없음
      cat: "homeserver",
      tag: "네트워크",
      date: "2026.12.08",
      series: "homeserver",
      order: 1,
      related: ["laptop-to-server"],
      title: "Home Server [1] — 포트포워딩 없이 집 서버 연결하기",
      blurb:
        "집 서버를 인터넷에 내놓는 기본 방법은 공유기 포트포워딩. 연 포트는 인터넷 전체에 열림. 그래서 미니PC가 Cloudflare로 먼저 연결을 열어 두는 터널로, 포트를 하나도 열지 않고 연결함.",
    },
    {
      slug: "research-4",
      figure: "12.4 × f_JT %", // 그날의 숫자: 면내 변형은 얀-텔러 이온 비율에 정비례
      cat: "dft",
      thumb: "assets/thumbs/research-4.webp",
      tag: "본 연구",
      date: "2026.10.16",
      series: "research",
      order: 4,
      related: ["research-3", "research-2"],
      title: "연구 [4] — 팔면체 하나의 늘어남이 격자 전체의 변형이 되기까지",
      blurb:
        "Mn³⁺의 긴 축이 정렬하면 격자는 얀-텔러 이온 비율에 정비례해 늘어나고, 그 일을 하는 건 늘어남의 협동 성분뿐이었습니다. 늘어나는 방향을 원소 배열이 고르는지는 지금 시험하고 있어, 어디까지 알고 무엇이 남았는지 그대로 적었습니다.",
    },
    {
      slug: "research-3",
      figure: "2.310~2.316 Å", // 그날의 숫자: 엔트로피와 이웃이 다른 C1·C2·C3의 긴 결합 평균(2.316, 2.310, 2.312 Å)이 이 안에 다 들어간다
      cat: "dft",
      thumb: "assets/thumbs/research-3.webp",
      tag: "본 연구",
      date: "2026.10.14",
      series: "research",
      order: 3,
      related: ["research-1", "research-2"],
      title: "연구 [3] — 엔트로피가 아니라 얀-텔러 이온의 비율이었다: 늘어나는 것은 긴 결합 둘",
      blurb:
        "얀-텔러 이온 비율이 같은 세 조성은 엔트로피와 이웃이 달라도 Mn–O 결합 길이가 0.006 Å 안에서 같았습니다. 비율을 바꾸면 긴 결합 둘만 움직이며 직선 하나를 따르고, 같은 셀 안 자리마다의 차이도 이웃 원소로는 설명되지 않았습니다.",
    },
    {
      slug: "research-2",
      figure: "5,405,400", // 그날의 숫자: C3 한 조성에서 TM 16자리에 원소를 배치하는 경우의 수
      cat: "dft",
      thumb: "assets/thumbs/research-2.webp",
      tag: "본 연구",
      date: "2026.10.12",
      series: "research",
      order: 2,
      related: ["dft-practice-11", "dft-practice-12"],
      title: "연구 [2] — 540만 가지 배열에서 1,034개의 팔면체로: 고르고, 거르고, 확정하는 법",
      blurb:
        "얀-텔러 왜곡을 묻는 데 필요한 1,034개 팔면체 데이터를 CHGNet 선별과 DFT로 만든 과정입니다. 결합 길이와 표준 척도(Van Vleck, 면내 변형)로 무엇을 재는지, 출발 구조와 셀 크기의 흔적을 어떻게 시험했는지까지 정리했습니다.",
    },
    {
      slug: "research-1",
      figure: "1.97/2.44 Å", // 그날의 숫자: α-NaMnO₂ MnO₆의 짧은 결합 넷(1.97 Å)과 긴 결합 둘(2.44 Å)
      cat: "dft",
      thumb: "assets/thumbs/research-1.webp",
      tag: "본 연구",
      date: "2026.10.12",
      series: "research",
      order: 1,
      related: ["dft-practice-11", "dft-practice-12"],
      title: "연구 [1] — 고엔트로피 양극재는 왜 얀-텔러를 누를까: 엔트로피인가, 얀-텔러 이온의 비율인가",
      blurb:
        "고엔트로피 치환이 얀-텔러 왜곡을 누른다는 보고가 쌓이고, 문헌은 그 이유로 구성 엔트로피를 꼽습니다. 그런데 보고된 조성 14개를 같은 기준으로 다시 계산하면 엔트로피와 얀-텔러 이온 비율이 늘 함께 움직여 왔습니다. 두 변수를 떼어 놓은 조성 설계를 소개합니다.",
    },
    {
      slug: "dft-practice-13",
      figure: "8.7일", // 그날의 숫자: 64원자 셀 180건을 넣고 마지막 건이 끝날 때까지 걸린 기간
      cat: "dft",
      thumb: "assets/thumbs/dft-practice-13.webp",
      date: "2026.10.11",
      series: "dft",
      order: 16,
      related: ["research-2", "dft-practice-11"],
      title: "DFT 실습 [13] — 64원자 셀 180건 돌리기: 노드 세 종류로 8.7일",
      blurb:
        "고엔트로피 조성 여섯 개에서 고른 64원자 셀 180건을 클러스터 노드에 나눠 돌린 기록입니다. 노드 종류마다 속도가 얼마나 달랐는지, 1.5일로 잡았던 일정이 왜 8.7일이 됐는지 실제 실행 기록으로 적었습니다.",
    },
    {
      slug: "dft-practice-12",
      figure: "−9.1 meV", // 그날의 숫자: Na0.75MnO2의 최종 볼록 껍질 이탈 에너지 (meV/화학식)
      cat: "dft",
      thumb: "assets/thumbs/dft-practice-12.webp",
      date: "2026.10.02",
      series: "dft",
      order: 15,
      related: ["dft-practice-9"],
      title: "DFT 실습 [12] — Na₀.₇₅MnO₂는 안정한가: 모든 배치를 계산한 최종 판정",
      blurb:
        "Na가 4분의 1 빠진 Na₀.₇₅MnO₂는 안정한 상일까. 실습 [9]는 불안정하다고 했지만 같은 방법의 문헌 계산은 안정하다고 했습니다. Na 배열을 모든 셀 모양에서, 스핀 배치를 모든 방향 조합으로 계산하자 볼록 껍질보다 9.1 meV/화학식 아래의 안정 상으로 확정됐습니다.",
    },
    {
      slug: "dft-practice-11",
      figure: "오차 0.24 V", // 그날의 숫자: CHGNet 전압 2.156 V vs DFT 2.391 V (x = 1 → 0.75)
      cat: "dft",
      thumb: "assets/thumbs/dft-practice-11.webp",
      date: "2026.09.30",
      series: "dft",
      order: 14,
      related: ["dft-practice-9"],
      title: "DFT 실습 [11] — 기계학습 퍼텐셜 CHGNet 검증: 순위는 맞히고 차이는 절반으로",
      blurb:
        "원소가 네 가지 섞이면 배열의 경우의 수가 DFT로 다 계산할 수 없을 만큼 늘어납니다. 후보를 먼저 거를 기계학습 퍼텐셜 CHGNet을 DFT 결과와 맞대어 시험했습니다. 같은 조성 안의 배열 순위는 맞혔고(스피어만 0.92), 조성 사이의 에너지와 여러 자리에 퍼진 전하는 틀렸습니다.",
    },
    {
      slug: "dft-practice-10",
      figure: "Ni²⁺ 1.74 μB", // 그날의 숫자: Ni의 자기모멘트 1.74 μB, 어떤 출발점에서도 2+
      cat: "dft",
      thumb: "assets/thumbs/dft-practice-10.webp",
      date: "2026.09.30",
      series: "dft",
      order: 13,
      related: ["dft-practice-8"],
      title: "DFT 실습 [10] — Mn 자리에 Ni 하나: Ni는 2+가 되고 Mn 둘이 반씩 산화됐다",
      blurb:
        "α-NaMnO₂의 Mn 넷 중 하나를 Ni로 바꿨습니다. Ni는 어느 출발점에서도 Ni²⁺가 됐고, 그만큼 빠진 전자 하나는 두 Mn에 반씩 나뉘었습니다. 얀-텔러 왜곡이 가수에 따라 연속적으로 변한다는 것과, 2차 이완이 준안정 상태에서 출발해 멈춘 사고와 해법도 적었습니다.",
    },
    {
      slug: "dft-practice-9",
      figure: "계산 27개", // 그날의 숫자: Na 절반을 뺄 때의 전압을 27개 계산으로 따라감
      cat: "dft",
      tag: "복습",
      thumb: "assets/thumbs/dft-practice-9.webp",
      date: "2026.09.28",
      series: "dft",
      order: 12,
      related: ["paper-1-wang2006"],
      title: "DFT 실습 [9] — α-NaMnO₂ 전압 계산 총정리: 계산 27개로 본 구조·자성·전압",
      blurb:
        "α-NaMnO₂에서 Na를 절반 뺄 때의 전압을 27개의 계산으로 따라간 복습용 총정리입니다. 계산 설정, 실험과의 구조 비교, 이웃 Mn⁴⁺ 수에 따른 얀-텔러 왜곡, 스핀 배치별 에너지, Na₀.₇₅MnO₂의 안정성 판정, 운영 규칙과 용어 정리를 모았습니다.",
    },
    {
      slug: "dft-practice-8",
      figure: "이웃 0·2·4개", // 그날의 숫자: Mn⁴⁺ 이웃 수를 0·2·4개로 바꿔 얀-텔러 계단을 봄
      cat: "dft",
      thumb: "assets/thumbs/dft-practice-8.webp",
      date: "2026.09.28",
      series: "dft",
      order: 11,
      related: ["dft-theory-2"],
      title: "DFT 실습 [8] — 얀-텔러 왜곡은 이웃 Mn⁴⁺의 개수를 따랐다",
      blurb:
        "Mn³⁺의 얀-텔러 왜곡은 왜 Na를 빼면 약해질까. 이웃 Mn⁴⁺의 배치를 바꿔도 왜곡은 거의 같았고, 이웃 Mn⁴⁺를 0, 2, 4개로 늘리자 긴 결합이 2.436, 2.32, 2.24 Å로 짧아졌습니다. 전하 배치를 모두 계산하는 방법과 처음 계산한 볼록 껍질도 적었습니다.",
    },
    {
      slug: "dft-practice-7",
      figure: "2.42 V", // 그날의 숫자: 스핀을 바로잡은 뒤의 평균 전압(수정판)
      cat: "dft",
      thumb: "assets/thumbs/dft-practice-7.webp",
      date: "2026.09.27",
      series: "dft",
      order: 10,
      related: ["dft-theory-2"],
      title: "DFT 실습 [7] — 스핀 배치 비교: Na를 빼기 전은 반강자성, 뺀 뒤는 강자성",
      blurb:
        "실습 [6]의 전압은 두 Mn의 스핀이 같은 방향이라는 가정으로 계산했습니다. 스핀 방향을 바꿔 보니 Na를 빼기 전 구조는 반강자성이, 뺀 구조는 강자성이 안정했고, 각 조성의 가장 낮은 상태끼리 비교한 전압은 2.42 V였습니다. Mn#1의 가수 판정과 첫 배열 열거까지.",
    },
    {
      slug: "dft-practice-6",
      figure: "2.40 V", // 그날의 숫자: α-NaMnO₂ → Na₀.₅MnO₂ 첫 평균 전압(FM)
      thumb: "assets/thumbs/dft-practice-6.webp",
      cat: "dft",
      date: "2026.09.27",
      series: "dft",
      order: 9,
      related: ["dft-theory-3"],
      title: "DFT 실습 [6] — Na 하나를 빼서 첫 전압을 얻었다: 2.40 V",
      blurb:
        "α-NaMnO₂에서 Na를 하나 빼고 Na 금속을 기준 전극으로 계산해 첫 전압 2.40 V를 얻었습니다. 초기 자기모멘트로 대칭을 깨서 두 Mn을 Mn³⁺와 Mn⁴⁺로 나누고, Mn⁴⁺에서 얀-텔러 왜곡이 사라지는 것과 Pulay 보정의 부호가 부피 변화를 따라 바뀌는 것을 확인했습니다.",
    },
    {
      slug: "dft-practice-5",
      figure: "부피 +5.9%", // 그날의 숫자: 1차 이완 9스텝 뒤 부피 변화, 세 축 약 2%씩
      thumb: "assets/thumbs/dft-practice-5.webp",
      cat: "dft",
      date: "2026.09.27",
      series: "dft",
      order: 8,
      related: ["dft-theory-2"],
      title: "DFT 실습 [5] — 실제 구조로 첫 이완 계산: MnO₆ 팔면체의 얀-텔러 왜곡",
      blurb:
        "손으로 만든 이상화 구조 대신 Materials Project에서 실제 NaMnO₂ 구조를 받아 왔습니다. 파이썬 버전 문제를 풀고 다형체 11개를 조회한 뒤 처음으로 이완 계산을 두 번 돌렸고, Mn–O 결합 여섯 개 중 둘만 긴 얀-텔러 왜곡(1.970 Å 넷, 2.436 Å 둘)을 확인했습니다.",
    },
    {
      slug: "dft-practice-4",
      figure: "+0.49 μB", // 그날의 숫자: U를 걸자 Mn d 모멘트가 3.85에서 4.35로
      thumb: "assets/thumbs/dft-practice-4.webp",
      cat: "dft",
      date: "2026.09.27",
      series: "dft",
      order: 7,
      related: ["paper-1-wang2006"],
      title: "DFT 실습 [4] — GGA+U 첫 계산: U를 걸자 Mn 자기모멘트가 커졌다",
      blurb:
        "Mn d 오비탈에 U = 3.9 eV를 걸어 이론 [3]의 예측대로 d 전자가 Mn에 더 모이는지 확인했습니다. INCAR 여섯 줄로 Mn d 모멘트가 3.85에서 4.35 μB로 커졌고, GGA와 GGA+U의 총 에너지를 직접 비교하면 안 되는 이유도 4.5 eV 차이로 확인했습니다.",
    },
    {
      slug: "cheotjan-two-fingerprints",
      figure: "발행 2번", // 그날의 숫자: 지문이 둘이라 업데이트를 두 번 발행
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-two-fingerprints.webp",
      date: "2026.09.22",
      series: "cheotjan",
      order: 11,
      title: "첫잔 [11] — 배포를 두 번 했다: 지문이 둘로 갈라진 앱",
      blurb:
        "설치된 앱이 두 갈래입니다. 빌드 13~16과 17~21은 네이티브 지문이 다르고, 지금 트리는 아이콘 때문에 어느 쪽과도 맞지 않습니다. 한 번의 업데이트를 두 번 발행한 다섯 단계와, 이 춤을 언제까지 출지 정하지 않은 이야기.",
    },
    {
      slug: "cheotjan-first-steps",
      figure: "35개 → 4걸음", // 그날의 숫자: 용어 사전 35개 대신 안내 네 걸음
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-first-steps.webp",
      date: "2026.09.22",
      series: "cheotjan",
      order: 10,
      title: "첫잔 [10] — 위스키, 처음이라면: 설명 대신 네 걸음",
      blurb:
        "용어 사전 35개를 만들었는데 처음 온 사람은 무엇을 찾아야 하는지 모릅니다. 사전은 찾아보는 것이고 안내는 순서대로 읽는 것이라 둘을 나눴습니다. 네 걸음, 본문에 용어를 풀지 않기, 처음 세 잔 동안만 뜨는 설명.",
    },
    {
      slug: "cheotjan-fingerprint",
      figure: "3번째 함정", // 그날의 숫자: 같은 지문 함정에 빠진 세 번째
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-fingerprint.webp",
      date: "2026.09.19",
      series: "cheotjan",
      order: 9,
      title: "첫잔 [9] — .gitignore 한 줄이 업데이트를 막은 날, 그리고 세 번째",
      blurb:
        "Expo의 OTA는 네이티브 지문이 같은 빌드에만 갑니다. 그 지문에 .gitignore, package.json의 scripts, 앱 아이콘이 들어간다는 걸 세 번 당하고서야 규칙으로 적었습니다.",
    },
    {
      slug: "cheotjan-no-numbers",
      figure: "629병", // 그날의 숫자: '전체 629병 훑어보기'를 지운 날
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-no-numbers.webp",
      date: "2026.09.18",
      series: "cheotjan",
      order: 8,
      related: ["price-band"],
      title: "첫잔 [8] — 앱에 숫자를 적지 않기로 했다",
      blurb:
        "\"전체 629병 훑어보기\"라고 적었더니 그 문장이 우리 데이터의 한계를 드러내고 있었습니다. 결과 개수, 시드 총수, 산지 지도의 병 수까지 전부 지웠습니다. 세는 건 정렬에만 씁니다.",
    },
    {
      slug: "cheotjan-delete-account",
      figure: "탈퇴에 하루", // 그날의 숫자: 로그인 반나절, 계정 삭제 하루
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-delete-account.webp",
      date: "2026.09.06",
      series: "cheotjan",
      order: 7,
      title: "첫잔 [7] — 로그인보다 어려운 회원 탈퇴",
      blurb:
        "카카오·Google·Apple 로그인은 반나절이면 붙습니다. 그 계정을 제대로 지우는 데는 하루가 걸렸습니다. 지우는 순서가 있고, 지우려면 로그인하는 순간에 미리 챙겨 둬야 하는 것이 있었습니다.",
    },
    {
      slug: "cheotjan-things-removed",
      figure: "지운 필드 4개", // 그날의 숫자: 잔량·개봉일·위시·연령 확인
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-things-removed.webp",
      date: "2026.09.04",
      series: "cheotjan",
      order: 6,
      title: "첫잔 [6] — 잔량, 개봉일, 위시, 연령 확인을 지웠다",
      blurb:
        "시장조사가 요구한 필드들을 다 만들고 다 지웠습니다. 전부 사용자에게 숙제를 내는 칸이었습니다. 저장 목록은 내 위스키 하나로, 앱 안의 연령 확인은 스토어 등급으로.",
    },
    {
      slug: "cheotjan-ai-smell",
      figure: "모티프 2 → 1", // 그날의 숫자: 표지와 부팅에 같은 모티프 두 번 → 한 번만
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-ai-smell.webp",
      date: "2026.09.03",
      series: "cheotjan",
      order: 5,
      title: "첫잔 [5] — \"아직 AI스럽다\"는 말을 듣고",
      blurb:
        "AI와 만든 앱을 보여줬더니 AI스럽다는 말이 돌아왔습니다. 그 말이 정확히 어디를 가리키는지 찾아 표지·부팅·홈을 다시 짰습니다. 같은 모티프 두 번, 설명이 붙은 버튼, 세 번 반복되는 같은 행.",
    },
    {
      slug: "cheotjan-apk-103mb",
      figure: "103 → 52MB", // 그날의 숫자: arm64 하나로만 빌드하자 52MB
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-apk-103mb.webp",
      date: "2026.09.02",
      series: "cheotjan",
      order: 4,
      title: "첫잔 [4] — APK가 103MB였다",
      blurb:
        "갤럭시에 보낼 첫 APK가 103MB였습니다. 첫 조치는 헛발질이었고, 진짜 원인은 아키텍처 네 개였습니다. 52MB를 해부한 뒤 병 그림을 줄이고 R8을 켰습니다.",
    },
    {
      slug: "cheotjan-mfds-504",
      figure: "15만 → 504건", // 그날의 숫자: 수입신고 151,000건에서 위스키 504건
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-mfds-504.webp",
      date: "2026.08.29",
      series: "cheotjan",
      order: 3,
      title: "첫잔 [3] — 크롤링 대신 식약처: 수입신고 15만 건에서 위스키 504건",
      blurb:
        "명세에는 2,500종이라 적었는데 손으로 모은 건 464종이었습니다. 식약처 수입신고 15만 건에서 위스키 504건을 골라 시드와 맞춰 보니, 공식 데이터라도 붙이는 건 확률이라 자동으로 고치지 않기로 했습니다.",
    },
    {
      slug: "cheotjan-robots-gsshop",
      figure: "공개 데이터 0건", // 그날의 숫자: 공공데이터포털의 위스키 소매가 데이터셋 0건
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-robots-gsshop.webp",
      date: "2026.08.28",
      series: "cheotjan",
      order: 2,
      related: ["price-band"],
      title: "첫잔 [2] — robots.txt를 안 보고 GS샵을 주력으로 썼다",
      blurb:
        "브랜드별 국내 위스키 소매가를 주는 무료·합법 피드는 없습니다. 단일 가격을 포기하고 밴드로 바꾸자 수확률이 세 배가 됐고, 그 과정에서 넘지 말아야 할 선을 두 번 밟을 뻔했습니다.",
    },
    {
      slug: "cheotjan-score-60",
      figure: "60점", // 그날의 숫자: 기획서의 '60 무난'을 지운 첫날
      cat: "cheotjan",
      thumb: "assets/thumbs/cheotjan-score-60.webp",
      date: "2026.08.27",
      series: "cheotjan",
      order: 1,
      related: ["price-band"],
      title: "첫잔 [1] — 60점은 \"무난\"이 아니었다",
      blurb:
        "위스키 기록 앱 첫잔의 첫날. 기획서에 적어 둔 \"60 무난 · 80 훌륭\"은 별 세 개를 100으로 환산한 숫자였습니다. Whiskybase의 실제 구간을 읽고 라벨을 형용사에서 행동으로 바꿨습니다.",
    },
    {
      slug: "paper-1-wang2006",
      figure: "1.36 eV/O₂", // 그날의 숫자: GGA의 O₂ 결합 에너지 보정량
      thumb: "assets/thumbs/paper-1-wang2006.webp",
      cat: "paper",
      date: "2026.08.25",
      series: "paper",
      order: 1,
      related: ["dft-theory-3"],
      title: "Paper [1] — GGA는 왜 산화 에너지를 틀리나: O₂ 보정과 금속별 U",
      blurb:
        "첫 논문 리뷰. GGA의 산화 에너지 오차가 왜 두 가지이고 서로를 가리는지, O₂당 1.36 eV 보정과 금속별 U를 어떻게 분리하고 정하고 검증하는지, 수치와 논증 구조, 저자들이 밝힌 한계까지 정리했습니다. (Wang, Maxisch & Ceder, PRB 2006)",
    },
    {
      slug: "dft-practice-3",
      figure: "mag = 10.51", // 그날의 숫자: 2×2×1 k점에서 자기모멘트가 12에서 10.51로 깨짐
      thumb: "assets/thumbs/dft-practice-3.webp",
      cat: "dft",
      date: "2026.08.25",
      series: "dft",
      order: 6,
      title: "DFT 실습 [3] — k점 수렴 테스트: 2×2×1에서는 다른 자기 상태로 수렴했다",
      blurb:
        "k점 격자 수렴 테스트의 기록입니다. 빈칸이 남은 스크립트를 그대로 실행한 실수, bash의 공백 문제, 제출 전 확인 습관, 그리고 2×2×1에서 자기모멘트가 12가 아니라 10.5로 나와 다른 전자 상태로 수렴한 결과까지 적었습니다.",
    },
    {
      slug: "dft-theory-3",
      figure: "U = 3.9 eV", // 그날의 숫자: Mn에 걸 U 값
      thumb: "assets/thumbs/dft-theory-3.webp",
      cat: "dft",
      date: "2026.08.25",
      series: "dft",
      order: 5,
      related: ["paper-1-wang2006"],
      title: "DFT 이론 [3] — GGA는 왜 전압을 1 V씩 틀리는가: +U 보정의 논리",
      blurb:
        "표준 DFT의 전압 오차는 잡음이 아니라 한 방향의 계통 편향입니다. 국재화된 d 전자를 차별하는 오차의 정체, O₂ 분자의 별도 오차, 그리고 U=3.9 eV라는 숫자의 출처까지. Wang–Maxisch–Ceder (PRB 2006)를 공부하며 정리한 노트.",
    },
    {
      slug: "dft-practice-2",
      figure: "ENCUT = 520", // 그날의 숫자: 400~700 eV 8점 수렴 테스트 뒤 동결한 값
      thumb: "assets/thumbs/dft-practice-2.webp",
      cat: "dft",
      date: "2026.08.24",
      series: "dft",
      order: 4,
      title: "DFT 실습 [2] — ENCUT 수렴 테스트: 폴더 여덟 개로 그린 첫 수렴 곡선",
      blurb:
        "INCAR 열한 줄의 뜻, 계산 로그를 네 단계로 읽는 법, 그리고 for 반복문 하나로 ENCUT 여덟 값을 계산해 설정값을 감이 아니라 데이터로 정한 기록입니다. 기저가 부족해 에너지가 오히려 낮게 나오는 경우에 속지 않는 법도 배웠습니다.",
    },
    {
      slug: "dft-theory-2",
      figure: "12 μB", // 그날의 숫자: mag = 11.9991, Mn³⁺ 셋 × 4 μB
      thumb: "assets/thumbs/dft-theory-2.webp",
      cat: "dft",
      date: "2026.08.24",
      series: "dft",
      order: 3,
      title: "DFT 이론 [2] — 자기모멘트 12.0은 어떻게 Mn³⁺의 증명이 되는가",
      blurb:
        "DFT에는 '산화수'라는 출력이 없습니다. 그런데 로그의 mag=11.9991 한 줄로 망간이 +3가임을 증명할 수 있습니다. 전하 장부, 결정장, 훈트 규칙, 반례표까지, 다섯 단계의 추리와 그것이 순환논법이 아닌 이유.",
    },
    {
      slug: "first-dft-run",
      figure: "89.5초", // 그날의 숫자: 첫 에너지 −66.67098103 eV까지 걸린 시간
      thumb: "assets/thumbs/first-dft-run.webp",
      cat: "dft",
      date: "2026.08.23",
      series: "dft",
      order: 2,
      title: "DFT 실습 [1] — 맥북에서 인생 첫 계산까지, 89.5초의 기록",
      blurb:
        "SSH 접속, 스케줄러 파악, POTCAR 라이브러리 정리, 입력 파일 4종, 그리고 로그 읽는 법까지. 계산재료과학의 '헬로 월드'를 처음부터 끝까지 직접 해 본 하루. 마지막 줄의 mag=12.0이 이 글의 하이라이트입니다.",
    },
    {
      slug: "dft-explained",
      figure: "1964년", // 그날의 숫자: 호헨베르크·콘 정리(밀도만 있으면 된다)가 나온 해. 본문 '1964년의 우회로'
      thumb: "assets/thumbs/dft-explained.webp",
      cat: "dft",
      date: "2026.08.23",
      series: "dft",
      order: 1,
      title: "DFT 이론 [1] — 슈뢰딩거 방정식을 \"못 풀어서\" 만들어진 도구",
      blurb:
        "원자 배치를 넣으면 에너지가 나오는 계산기. 왜 정면돌파가 불가능한 문제였는지, 밀도 하나로 어떻게 우회했는지, 입력 파일들이 이론의 어느 부품인지까지. 사전 지식 없이 읽히게 정리한 노트.",
    },
    {
      slug: "battery-soh-range",
      figure: "96.0~98.2%", // 그날의 숫자: 점 대신 범위로 바꾼 배터리 건강 출력
      thumb: "assets/thumbs/battery-soh-range.webp",
      cat: "battery",
      date: "2026.08.18",
      title: "배터리 건강, 왜 숫자 하나로 말하면 안 될까",
      blurb:
        "중고 전기차에서 제일 궁금한 건 결국 배터리인데, 열화는 두 갈래로 오고 그중 절반은 기록에 안 남습니다. 실측을 모아 곡선을 맞춰 보고 알게 된 것들.",
    },
    {
      slug: "graph-first",
      figure: "관측 18일치", // 그날의 숫자: 추세 화면을 만들 때의 관측 일수
      thumb: "assets/thumbs/graph-first.webp",
      cat: "evalue",
      date: "2026.08.18",
      title: "데이터가 얕아도 그래프는 그린다 — 표현과 해석을 갈랐다",
      blurb:
        "\"데이터를 모으는 중입니다\"라는 문장은 사용자에게 빈 화면과 같습니다. 그림은 하루치여도 그리고, 추세를 말하는 문장만 표본이 감당할 때 붙이기로 했습니다.",
    },
    {
      slug: "theil-sen",
      figure: "이상치 29.3%", // 그날의 숫자: Theil–Sen이 견디는 오염 비율(최소제곱법은 0%)
      thumb: "assets/thumbs/theil-sen.webp",
      cat: "evalue",
      date: "2026.08.18",
      title: "하루가 튀어도 흔들리지 않는 추세선 — Theil–Sen 회귀",
      blurb:
        "최소제곱법은 단 하루의 이상치에 기울기를 내줍니다. 모든 점쌍의 기울기 중앙값을 쓰는 방법을 배우고, 왜 이게 우리 데이터에 맞는지 테스트로 확인했습니다.",
    },
    {
      slug: "price-band",
      figure: "25~75번째", // 그날의 숫자: 단일 값 대신 사분위 구간(25·75번째)
      thumb: "assets/thumbs/price-band.webp",
      cat: "evalue",
      date: "2026.08.18",
      title: "\"적정가\"라는 단어를 버렸다",
      blurb:
        "숫자 하나를 내놓으면 사용자는 그것을 측정값으로 읽습니다. 우리는 감정평가사가 아니어서, 단일 값을 사분위 구간으로 바꾸고 라벨을 데이터가 보증하는 범위까지만 줄였습니다.",
    },
    {
      slug: "cohort-fallback",
      figure: "매물 3대", // 그날의 숫자: 갓 나온 차종의 같은 조건 매물 수
      thumb: "assets/thumbs/cohort-fallback.webp",
      cat: "evalue",
      date: "2026.08.18",
      title: "표본이 부족할 때 무엇을 먼저 포기할까 — 폴백 사다리",
      blurb:
        "같은 조건 매물이 3대뿐인 코호트에서 회귀는 의미가 없습니다. 정밀도를 단계적으로 포기하면서 그 사실을 화면에 드러내는 5단 구조를 만들었습니다.",
    },
    {
      slug: "sold-day-attribution",
      figure: "중앙 귀속 0.5일", // 그날의 숫자: 매일 수집됐을 때 중앙 귀속이 내는 차이
      thumb: "assets/thumbs/sold-day-attribution.webp",
      cat: "evalue",
      date: "2026.08.18",
      title: "수집이 하루 빠지면 통계가 거짓말을 한다 — 소진일 귀속",
      blurb:
        "매물이 사라진 걸 발견한 날은 팔린 날이 아닙니다. 관측 공백을 어느 날로 귀속하느냐가 \"평균 며칠 만에 팔리는가\"를 한쪽으로 계속 밀어냅니다.",
    },
    {
      slug: "laptop-to-server",
      figure: "24시간", // 그날의 숫자: 노트북을 24시간 서버로
      thumb: "assets/thumbs/laptop-to-server.webp",
      cat: "evalue",
      date: "2026.08.18",
      title: "노트북을 24시간 서버로 만들어 본 기록",
      blurb:
        "임시 터널의 주소는 매번 바뀌고, 회사 계정은 관리자 정책에 막히고, 홈 디렉터리는 root 소유였습니다. 고정 주소 하나를 얻기까지의 삽질과, 결국 배운 한 가지.",
    },
  ],
};
