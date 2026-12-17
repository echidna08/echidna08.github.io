/* =========================================================
   여기만 고치면 사이트 내용이 바뀝니다.
   - 이미지: images 폴더에 넣고 "images/파일명.png" 처럼 적기
   - image 를 비워두면("") 임시 코드창 이미지가 자동으로 들어갑니다
   - youtube: 시연 영상 주소 (없으면 "")
   ========================================================= */

const SITE = {
  title: "MIYA — AI 활용 웹 개발자 포트폴리오",
  logoText: "MIYA",
  logoImage: "",

  // ---------- 프로필 ----------
  profile: {
    name: "MIYA",
    role: "AI Workflow Web Developer / Desktop App",
    links: [
      { label: "GitHub", url: "https://github.com/echidna08" },
      { label: "CLIPSCOPE 데모", url: "https://echidna08.github.io/clipscope-demo/" },
      { label: "KANEW", url: "https://echidna08.github.io/kanew/" },
      { label: "ReClip", url: "https://github.com/echidna08/reclip/releases/latest" },
    ],
    status: "[구직중] 신입 웹 개발자 · 쇼츠 분석 서비스 7개월 운영 · 체험 사용자 35명",
    intro: [
      "**운영하면서 생긴 문제를 데이터로 찾아 고쳐 온 개발자**입니다.",
      "쇼츠 분석 서비스 CLIPSCOPE를 7개월 운영하며",
      "국가별 보드에 다른 나라 영상이 섞이는 문제, 수익 추정 오차,",
      "체험 사용자가 어디서 떠나는지 모르는 문제를 직접 찾아 고쳤습니다.",
      "코드는 Claude Code 같은 AI 에이전트와 함께 쓰고,",
      "**무엇을 만들지 정하고 결과가 맞는지 확인하는 일**은 제가 맡습니다.",
      "사용 가이드 · 문제 해결 표처럼 **다른 사람이 바로 따라 할 수 있게 정리하는 일**도 꾸준히 해 왔습니다.",
    ],
    email: "devmiya78@gmail.com",
    stack: ["Claude Code", "React", "Vite", "Tailwind", "Flask", "Python", "Electron", "C# / WPF"],
  },

  // ---------- 메인 배너 ----------
  // label: 창 프레임 위쪽 막대에 보이는 글자 (주소나 앱 이름)
  // fit: "contain" 이면 잘리지 않게 넣고 남는 곳을 bg 색으로 채움 (가로로 긴 캡처용)
  hero: [
    { image: "images/clipscope-1.webp", project: "clipscope", label: "echidna08.github.io/clipscope-demo" },
    { image: "images/threads-1.png", project: "threads-tool", label: "스레드 추출기 · Chrome 확장" },
    { image: "images/kanew-2.webp", project: "kanew", label: "Kanew.exe", fit: "contain", bg: "#fff" },
  ],

  // 프로젝트 목록에 보이는 순서 (id). 여기 없는 프로젝트는 맨 뒤에 붙음
  projectOrder: ["clipscope", "threads-tool", "kanew", "vetsono", "linkdrop", "reclip", "miyaplayer", "miyarec", "trace-of-ruin", "gachita", "p3r-portfolio"],

  // ---------- 연혁 ----------
  timeline: [
    {
      year: "2026 · 하반기",
      items: [
        { text: "Linkdrop — 링크 정리 iOS 앱 재디자인 · 출시 전 점검에서 찾은 문제 수정 (12.17)", url: "#/projects/linkdrop" },
        { text: "VetSono — 개 CT 기반 가상 초음파 실습 웹앱 공개 (12.05)", highlight: true, url: "#/projects/vetsono" },
        { text: "miyaRec v1.0.2 — 화면 녹화기 설치판 · 자동 업데이트 (11.26)", highlight: true, url: "#/projects/miyarec" },
        { text: "MiyaPlayer — 광고 없는 동영상 플레이어 (WPF + mpv)", highlight: true, url: "#/projects/miyaplayer" },
        { text: "TRACE OF RUIN — Unity 1:1 마법 결투 게임 (팀, 진행 중)", highlight: true, url: "#/projects/trace-of-ruin" },
        { text: "KANEW v1.0.0 베타 공개 (10.23) → 이튿날 v1.0.5", highlight: true, url: "#/projects/kanew" },
        { text: "CLIPSCOPE 서비스 종료 (10.22) · 백엔드 없는 데모로 보존", url: "https://echidna08.github.io/clipscope-demo/" },
        { text: "ReClip v1.0.0 공개 (10.17) → 같은 날 v1.0.2 → v1.0.3 (11.18)", highlight: true, url: "#/projects/reclip" },
        { text: "스레드 추출기 — 크롬 웹스토어 공개 (10.09)", highlight: true, url: "#/projects/threads-tool" },
        { text: "P3R UI 포트폴리오 사이트 · Cloudflare Pages 배포", url: "#/projects/p3r-portfolio" },
      ],
    },
    {
      year: "2026 · 상반기",
      items: [
        { text: "CLIPSCOPE 수집 커버리지 확장 · KR 보드 34개 → 129개" },
        { text: "VIEWPICK → CLIPSCOPE 리브랜딩 (상표 충돌 확인 후 화면·결제·약관 교체)" },
        { text: "개인정보처리방침 등 법률 체크리스트 11개 항목 반영" },
        { text: "CLIPSCOPE — 유튜브 쇼츠 분석 서비스 운영 시작 (03)", highlight: true, url: "#/projects/clipscope" },
      ],
    },
    {
      year: "2024",
      items: [
        { text: "같이TA — 3인 팀 Flutter 택시 정산 앱 · 논문 (학교 프로젝트)", url: "#/projects/gachita" },
      ],
    },
  ],

  // ---------- 프로젝트 ----------
  projectsPerPage: 8,
  projectFilters: ["All", "Web", "App", "Game"],
  projects: [
    {
      id: "vetsono",
      title: "VetSono",
      summary: "실제 개 CT 위에서 탐촉자를 움직여 보는 가상 초음파 실습 웹앱",
      category: "Web",
      period: "2026.12 – 진행 중",
      team: "2인 · 개발 본인, CT · 초음파 검수 수의사 hoya (영상 전문가 검수는 아님)",
      role: "기획 · 방향 결정 · 개발 · 배포 (코드 작성은 Claude Code, 의학 검수는 수의사 hoya)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "협업: CT와 초음파 화면은 수의사 hoya가 검수했습니다. 수의영상 전문가의 검수는 아직 받지 않았습니다. 저는 hoya의 지적을 재현해 원인을 찾고 고치는 일을 했습니다.",
        "방향: 폴리곤 모델이 실제 영상과 달라 보여, CT 원본 값을 그대로 그리는 볼륨 렌더링으로 바꾸기로 정했습니다.",
        "검수 반영 ①: hoya가 실제 신장 초음파 사진과 우리 화면을 나란히 놓고 '신장이 과녁처럼 나온다'고 짚었습니다. 저는 원인이 신장 속을 규칙으로 채운 데이터임을 찾아 해부학에 맞게 다시 나누게 했습니다.",
        "검수 반영 ②: hoya가 짚은 '탐촉자 회전이 90도에서 멈춘다'는 문제를 받아, 회전은 끝없이 돌고 틸트 · 로킹은 80도까지 되게 고쳤습니다.",
        "원칙: 장기의 크기 · 위치 · 겉모양은 CT 그대로 두고 속 구조만 정상 해부에 맞춘다는 기준을 정했고, 모식으로 그린 부분은 문서에 구분해 적게 했습니다.",
        "가입 흐름: 제품을 보기 전에 로그인부터 요구하던 것을, 공개 CT 케이스는 바로 써 보게 하는 구성으로 바꾸기로 정했습니다.",
      ],
      stack: ["Claude Code", "Three.js", "WebGL2 · GLSL", "Cloudflare Workers", "Google OAuth", "Python (CT 전처리)"],
      image: "images/vetsono-1.jpg",
      screenshots: ["images/vetsono-1.jpg", "images/vetsono-2.jpg", "images/vetsono-3.jpg"],
      youtube: "",
      github: "",          // 비공개 저장소
      demo: "https://vetsono.devmiya78.workers.dev/",
      description: [
        "수의대 영상 실습은 기계 한 대를 여럿이 나눠 써서 탐촉자를 직접 잡아 볼 시간이 짧습니다. VetSono는 실제 개 CT 위에서 탐촉자를 원하는 만큼 움직이며 그 자리의 초음파 영상과 같은 평면의 CT를 나란히 볼 수 있게 한 웹앱입니다.",
        "설치 없이 브라우저에서 동작합니다. CT는 볼륨 렌더링으로 그리고, 초음파 영상은 CT에서 나눈 조직 지도를 바탕으로 음향 감쇠 · 반사 · 음영 · 스페클을 GPU에서 계산해 합성합니다.",
        "CT와 초음파 화면은 수의사 hoya가 검수했고, 수의영상 전문가의 검수는 아직 받지 않았습니다. 초음파 영상은 실제 촬영이 아니라 CT에서 합성한 것이며, 교육용이고 진단에 쓸 수 없습니다.",
      ],
      features: [
        "CT 볼륨 렌더링 — 뼈, 조영 혈관, 체표, 폐 등 표시 방식 선택과 단면 잘라 보기",
        "가상 초음파 — 탐촉자 위치 · 회전 · 틸트 · 로킹, 깊이 · 포커스 · 게인 · 주파수, 영상 정지와 거리 측정, 호흡 · 심박 · 장 연동",
        "같은 평면의 CT 단면을 초음파 옆에 나란히 표시",
        "검사 순서 연습 — 간 · 비장 · 신장 · 방광 · 부신 등 표준 단면을 순서대로 찾으면 자동 판정, 몸속을 숨기는 실전 모드",
        "구글 로그인과 접근 제한 (Cloudflare Workers) — 케이스 데이터는 서버에서 확인한 뒤에만 내려줌",
      ],
      troubles: [
        {
          problem: "초음파에서 신장이 과녁처럼 동심 띠로 보임 (실제는 수질 피라미드가 따로 놓이고 가운데 신동이 밝음)",
          solution: "신장이 CT에서 겉모양만 분할되고 속은 '표면에서 몇 mm'라는 규칙으로 채워져 있었음 → 신장마다 장축을 구해 피질 · 수질 피라미드 · 신동을 해부학에 맞게 다시 나눔. 겉모양과 크기는 CT 그대로 유지",
        },
        {
          problem: "탐촉자가 배 위에서 허공에 뜨거나 튐",
          solution: "CT 침대 조각이 '뼈'로 분할돼 몸 밖에 떠 있었고 마우스 광선이 거기에 먼저 맞았음 → 광선 방향으로 6 mm 넘게 이어지는 몸만 피부로 보게 함. 0.5 mm씩 옮길 때 탐촉자 방향 변화가 평균 13도 · 최대 118도에서 평균 0.5도 · 최대 1.5도로 줄어듦",
        },
        {
          problem: "초음파 창의 버튼을 누르면 탐촉자 고정이 같이 바뀌고, 몸 밖을 누르면 탐촉자가 다시 따라오지 않음",
          solution: "창 위의 포인터 이벤트가 3D 화면까지 올라가던 것을 막고, 고정은 탐촉자가 몸 위에 있을 때만 걸리게 함",
        },
        {
          problem: "주소만 알면 누구나 CT 데이터 파일을 내려받을 수 있었음",
          solution: "정적 호스팅 앞에 Worker를 두고 서명한 세션 쿠키를 확인한 뒤에만 파일을 내려주게 함. 위조 · 만료 쿠키, 경로 우회, 외부 주소로 돌려보내기를 포함해 30가지 경우를 검사",
        },
      ],
      next: [
        "부신 · 췌장 · 림프절처럼 CT에서 찾지 못해 해부 규칙으로 그려 넣은 구조가 화면에서는 실제 CT 구조와 구분되지 않습니다. 화면에서도 표시를 달리할 예정입니다.",
        "지금까지의 검수는 수의사 hoya 한 사람의 것입니다. 수의영상 전문가의 검수를 따로 받으려 합니다.",
        "휴대폰에서의 동작은 아직 확인하지 못했습니다.",
      ],
    },
    {
      id: "linkdrop",
      title: "Linkdrop",
      summary: "다른 앱에서 공유한 링크를 폴더별로 모아 두는 iOS 앱 (출시 준비 중)",
      category: "App",
      period: "2026.02 – 진행 중",
      team: "1인 개발",
      role: "기획 · 방향 결정 · 검증 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "화면: 흰 바탕을 가는 선으로만 나눈 첫 재디자인이 흔한 템플릿처럼 보여 반려하고, 회색 바닥 위에 흰 카드를 올리는 구조로 다시 잡게 했습니다.",
        "아이콘: 단순한 평면 안을 반려하고, 참고 이미지를 골라 필기체 l에 금속 질감을 입히는 방향으로 정했습니다.",
        "점검: 출시 전에 기능 전체를 코드 기준으로 점검하게 해 문제 13건을 찾았고, 모두 고치게 했습니다. 고치는 중에 2건이 더 나와 함께 고쳤습니다.",
        "정리: 뒤에 연결된 기능이 없던 설정 스위치는 화면에서 빼고, 남긴 스위치는 실제 동작과 맞췄습니다.",
      ],
      stack: ["Claude Code", "Flutter", "Dart", "Riverpod", "Hive", "Swift (Share Extension · WidgetKit)", "RevenueCat"],
      image: "images/linkdrop-1.jpg",
      screenshots: ["images/linkdrop-1.jpg", "images/linkdrop-2.jpg"],
      youtube: "",
      github: "",
      demo: "",
      description: [
        "브라우저나 다른 앱에서 본 링크를 공유 버튼으로 보내면, 폴더를 골라 바로 저장해 두는 iOS 앱입니다. 저장한 링크는 기기 안에만 보관하고 서버로 보내지 않습니다.",
        "Flutter로 만들었고, 공유 화면과 홈 화면 위젯은 Swift로 따로 붙였습니다. 아직 스토어에 올리지 않았고 출시 전 점검을 진행 중입니다.",
      ],
      features: [
        "공유 화면에서 폴더를 골라 저장 — 앱으로 넘어가지 않고 보던 화면에서 바로 저장",
        "보관함 — 전체 · 안 읽음 · 즐겨찾기 · 알림 개수와 폴더, 최근 저장한 링크",
        "링크마다 리마인더 알림, 즐겨찾기, 폴더 이동, 태그",
        "검색 · 정렬 · 조건별 보기, 여러 개 골라 옮기거나 삭제",
        "백업 파일 내보내기 · 가져오기, 브라우저 북마크 가져오기, 열리지 않는 링크 검사",
        "한국어 · 영어, 밝은 화면 · 어두운 화면",
      ],
      troubles: [
        {
          problem: "링크 메뉴에서 '폴더 이동'을 골라 폴더를 눌러도 아무 반응이 없음",
          solution: "시뮬레이터에서 재현하고 앱 기록에서 오류를 확인함. 메뉴가 닫힌 뒤에 이미 사라진 메뉴 화면을 통해 저장소에 접근하던 것이 원인 → 메뉴를 닫기 전에 필요한 것을 꺼내 두도록 바꿈. 고친 뒤 같은 순서로 눌러 이동되는 것을 확인",
        },
        {
          problem: "공유로 링크 두 개를 연달아 보내면 마지막 하나만 저장됨 (공유 화면은 둘 다 '저장 완료'로 표시)",
          solution: "공유 화면이 앱에 넘길 데이터를 한 칸에 덮어쓰고 있었음 → 줄로 쌓고, 앱이 하나씩 꺼내면서 지우게 바꿈. 같은 흐름에서 앱이 꺼진 상태로 공유한 링크가 화면이 뜨기 전에 꺼내져 버려지던 문제도 함께 고침",
        },
        {
          problem: "인터넷이 끊긴 채 '열리지 않는 링크 검사'를 돌리면 모든 링크가 죽은 링크로 표시되고, 그 화면에 전체 삭제 버튼이 있음",
          solution: "연결 실패를 링크가 죽은 것으로 판정하고 있었음 → 검사 전에 인터넷 연결을 확인하고, 검사 도중 끊기면 '연결 불가'로 잡힌 결과는 버리게 함",
        },
        {
          problem: "링크를 저장하자마자 지우면 몇 초 뒤 되살아나고, 그사이 누른 즐겨찾기 · 폴더 이동이 원래대로 돌아감",
          solution: "제목과 썸네일을 받아온 뒤 저장 시점의 옛 내용으로 덮어쓰고 있었음 → 받아온 뒤 현재 저장된 내용을 다시 읽어, 지워졌으면 그만두고 남아 있으면 그 위에 반영",
        },
        {
          problem: "링크가 30개쯤 넘으면 이름순 · 오래된순으로 골라도 순서가 섞임",
          solution: "고른 순서로 한 번 정렬한 뒤 즐겨찾기를 올리려고 한 번 더 정렬하면서 앞의 순서가 흐트러졌음 → 한 번의 비교로 합치고, 60개짜리 목록으로 순서를 확인하는 테스트를 추가",
        },
      ],
      next: [
        "공유 화면 수정은 빌드까지만 확인했습니다. 실제 기기에서 연달아 공유해 보는 확인이 남았습니다.",
        "태그 · 여러 개 선택 · 링크 검사는 유료 기능이라 결제를 붙이지 않은 시뮬레이터에서는 눌러 보지 못했습니다.",
        "안드로이드는 아직 확인하지 않았습니다. 스토어 출시 전 결제 · 복원 테스트도 남아 있습니다.",
      ],
    },
    {
      id: "trace-of-ruin",
      title: "TRACE OF RUIN",
      summary: "문양을 그려 싸우는 1대1 마법 결투 게임",
      category: "Game",
      period: "2026.10 – 진행 중",
      team: "2인 팀 · 커밋 408개 중 본인 305개 (약 75%)",
      role: "클라이언트 · UI · VFX · 맵 · 직업 캐릭터 (코드 작성에 Claude Code 활용)",
      myWork: [
        "구현: 코드는 Claude Code(AI 에이전트)를 많이 활용했고, 저는 아래 판단과 검증, 팀 협업 정리를 맡았습니다.",
        "클라이언트 · UI · VFX · 맵 · 직업 캐릭터를 담당해 팀 커밋 408개 중 305개(약 75%)를 냈습니다.",
        "결투 중 프레임 튐을 에디터에서 직접 측정(12ms 넘는 프레임 수, 최장 프레임)하고, 매 프레임 할당과 이펙트 첫 재생이 원인임을 찾아 고쳤습니다.",
        "빌드에서만 파티클이 깨지는 문제를 재질 파일에 남은 HDRP 값으로 좁혀 해결했습니다.",
        "팀원이 바로 따라 할 수 있게 브랜치 · PR 가이드와 협업 가이드 문서를 작성했습니다.",
      ],
      stack: ["Unity 6", "C#", "URP", "UI Toolkit", "Netcode for GameObjects", "Blender"],
      image: "images/ruin-1.jpg",
      screenshots: ["images/ruin-1.jpg", "images/ruin-2.jpg", "images/ruin-3.jpg", "images/ruin-arena.jpg", "images/ruin-4.jpg"],
      youtube: "",
      github: "",          // 비공개 저장소
      demo: "",
      description: [
        "마우스로 문양을 그리면 그 모양이 곧 기술이 되는 1:1 마법 결투 게임입니다. 그리는 동안 상대에게는 '그리는 중'만 보이고, 완성되는 순간 공개되는 심리전이 핵심입니다.",
        "직업마다 고유 자원 하나와 전용 문양 두 개, Q 전용키를 둬서 데이비드(원소술사)·스칼렛(어둠술사)·모건(안개술사)·엘리너(결투술사)·루크(까마귀술사) 등이 서로 다른 축으로 싸우게 설계했습니다.",
        "GitHub PR 기반으로 협업하며, 브랜치·PR 가이드와 협업 가이드 문서를 직접 작성했습니다.",
      ],
      features: [
        "메인 메뉴 · Esc 메뉴 · 설정 · 결투자 선택 화면 전체를 UI Toolkit으로 재구축 (먹 붓질 화면 전환, 문양 긋기 연출, 패드 조작)",
        "직업 캐릭터 스킬 구현 — 모건 안개, 엘리너 분신 결투·찌르기, 루크 흉조·깃털 비·까마귀 장례",
        "맵 제작 — 런던 결투장(관중·조명·건축), 골짜기 열차(물길 침식 지형, 탈선 연출), 접힌 도시",
        "온라인 대전에서 열차 탈선·결투장 상승 같은 맵 이벤트를 양쪽에 동기화",
        "VFX 팩 이펙트를 묶음별로 재생해 보는 별도 실행 파일(VFX 뷰어) 제작",
      ],
      troubles: [
        {
          problem: "결투 중 순간적으로 프레임이 튐",
          solution: "HUD가 매 프레임 문자열을 새로 만들고 목록을 복사하던 것을 값이 바뀔 때만 갱신하게 바꾸고, 기술 이펙트를 경기 전에 미리 한 번 그려 두는 예열(FxPrewarm) 추가 — 에디터 측정 기준 12ms 넘는 프레임 30 → 18개, 최장 98 → 39ms",
        },
        {
          problem: "에디터에선 멀쩡한 파티클이 빌드에서만 사각형으로 나옴",
          solution: "에셋 팩 재질 파일에 HDRP용 블렌드 값이 저장돼 있었음. 에디터는 메모리에서만 고쳐 보여 줬고 빌드는 파일 값을 써서 생긴 차이 → URP 값을 파일에 다시 저장(SetDirty·SaveAssetIfDirty)해 해결",
        },
        {
          problem: "언덕 지형 위에서 결계벽과 바닥 흔적이 공중에 뜨거나 땅에 묻힘",
          solution: "생성 위치를 지형 높이와 기울기에 맞춰 붙이도록 바꿔 해결",
        },
      ],
    },
    {
      id: "gachita",
      title: "같이TA",
      summary: "택시를 같이 탄 학생들이 요금을 마일리지로 나눠 내는 정산 앱 (학교 팀 프로젝트)",
      category: "App",
      period: "2024.10 – 2024.11",
      team: "3인 팀 (학교 프로젝트, 논문 작성 포함)",
      role: "Firebase 연동 · Provider 상태 관리 · 논문 작성",
      stack: ["Flutter", "Dart", "Provider", "Firebase Authentication", "Cloud Firestore"],
      image: "",
      screenshots: [],
      youtube: "",
      github: "https://github.com/echidna08/gachitav2",
      demo: "",
      description: [
        "대학교로 가는 택시를 같이 탄 학생들이 방을 만들고, 요금을 앱 안의 마일리지로 나눠 정산하는 Flutter 앱입니다. 실제 결제 연동은 없고 마일리지 숫자만 오갑니다.",
        "3인 팀으로 만들었고, 결과물로 논문도 함께 작성했습니다.",
      ],
      myWork: [
        "AI가 막 나오기 시작하던 때 AI 도움을 받아 만든 초기 작업입니다. 지금 보면 아쉬운 부분이 많아, 아래에 지금이라면 어떻게 고칠지 정리했습니다.",
        "담당: Firebase Authentication(이메일 로그인)과 Cloud Firestore 연동, Provider로 로그인 · 방 · 마일리지 상태 관리, 논문 작성. (팀원 담당: 마일리지 기능, 메인 화면)",
        "마일리지 충전 · 차감을 Firestore 트랜잭션으로 묶어, 여러 명이 동시에 송금해도 잔액이 어긋나지 않게 했습니다.",
        "방 상태와 송금 현황은 실시간 구독으로 화면에 바로 반영되게 했습니다.",
      ],
      features: [
        "이메일 · 비밀번호 로그인, 가입 시 기본 마일리지 지급",
        "방 만들기 · 참여, 참여자 목록과 송금 현황 실시간 반영",
        "방장이 정산을 시작하면 참여자가 마일리지로 송금, 완료되면 정산 기록 저장",
        "데이터 구조: users(사용자 · 잔액) / rooms(방 · 참여자 · 송금 현황) / completedSettlements(정산 기록)",
      ],
      troubles: [],
      retro: [
        { problem: "마일리지 계산(충전 · 차감 · 정산)을 앱 안에서 처리", solution: "돈이 오가는 계산은 서버(Cloud Functions)로 옮기고, 보안 규칙으로 사용자가 잔액을 직접 바꾸지 못하게 막기" },
        { problem: "안 쓰는 화면 파일이 남아 있음 (실제로는 new_main_screen만 사용)", solution: "안 쓰는 코드는 지우고 화면 이름을 역할대로 정리" },
        { problem: "테스트가 Flutter 기본 예제 그대로", solution: "정산 금액 계산, 마일리지 부족 같은 핵심 로직부터 테스트 작성" },
        { problem: "빌드 파일(약 330MB)이 저장소에 같이 올라가 있었음", solution: ".gitignore를 처음부터 제대로 설정 (2026.12 정리 완료)" },
      ],
    },
    {
      id: "clipscope",
      title: "CLIPSCOPE",
      summary: "총 조회수로는 늦게 발견되는 쇼츠를, 시간당 증가량과 가속으로 먼저 찾아주는 분석 서비스 (7개월 운영)",
      category: "Web",
      period: "2026.03 – 2026.10",
      team: "1인 개발",
      role: "기획 · 설계 · 검증 · 배포 · 운영 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "지표 정의: 조회수 총량 대신 시간당 증가량과 가속으로 순위를 매기는 방식을 정했습니다.",
        "수집 구조: VPS 정기 수집기와 YouTube API 쿼터 안에서 쿼리를 돌려 쓰는 운영 방식을 정했습니다.",
        "데이터 검증: 국가별 보드에 다른 나라 영상이 섞이는 문제와 수익 추정 오차를 직접 찾아 판정 방식과 추정 모델을 바꿨습니다.",
        "운영: 7개월간 배포 · 운영했고, 이탈 지점을 알기 위한 계측을 추가했으며, 종료 후 백엔드 없는 데모로 보존하기로 했습니다.",
      ],
      stack: ["Claude Code", "React", "Vite", "Tailwind", "shadcn/ui", "Recharts", "Framer Motion", "Flask", "YouTube Data API"],
      image: "images/clipscope-1.webp",
      screenshots: ["images/clipscope-1.webp", "images/clipscope-2.webp", "images/clipscope-3.webp"],
      youtube: "",
      github: "https://github.com/echidna08/clipscope-demo",
      demo: "https://echidna08.github.io/clipscope-demo/?view=app&tab=top",
      description: [
        "조회수 총량이 아니라 조회수가 증가하는 속도를 분석해, 폭발적으로 크는 쇼츠와 아직 안 알려진 채널을 먼저 보여주는 서비스입니다.",
        "3일 무료 체험 + 월 9,900원 구독 모델로 2026년 10월 22일까지 직접 운영했습니다. 체험 이용권은 35명이 발급받았고, 지금은 마지막 수집 데이터로 만든 데모만 남아 있습니다.",
      ],
      features: [
        "쇼츠 300 보드 — 시간당 증가·가속 배지, 성장 곡선, 14일 날짜별 증가 순위",
        "한국·일본·미국 3개 시장 보드, 소재 클러스터링으로 키워드 품질 개선",
        "VPS에서 Flask API와 정기 수집기 운영, 쿼터 안에서 수집 쿼리 로테이션",
        "결제(Payple) 흐름 설계, 약관·개인정보처리방침·만 14세 고지 반영",
      ],
      troubles: [
        {
          problem: "체험 사용자 대부분이 첫날 이후 돌아오지 않았는데, 핵심 화면을 보고 떠난 건지 로그인에서 포기한 건지 알 수 없음",
          solution: "랜딩 퍼널(체험 버튼 클릭·로그인 창 이탈)과 로그인 사용자의 화면별 사용 기록을 남기는 계측을 추가 — 개인정보 없이, 실패해도 사용 흐름을 막지 않게",
        },
        {
          problem: "선형 외삽 수익 추정이 신작은 과대, 구작은 과소 추정",
          solution: "멱법칙 감쇠 모델로 바꿔 영상 나이에 따른 증가 둔화를 반영",
        },
        {
          problem: "국가별 보드에 다른 나라 영상이 섞이는 오염",
          solution: "문자 체계 → 오디오 언어 2단계 판정으로 정리",
        },
        {
          problem: "서비스를 종료하면 결과물을 보여줄 방법이 사라짐",
          solution: "/api 요청을 가로채고 시계를 고정해 백엔드 없이 도는 데모로 보존",
        },
      ],
    },
    {
      id: "threads-tool",
      title: "스레드 추출기",
      summary: "스레드 팔로워·게시물을 엑셀로 모으는 크롬 확장 — 스레드 내부 구조가 바뀌어도 깨지지 않게 수집 방식 설계",
      category: "Web",
      period: "2026.10 – 진행 중",
      team: "1인 개발",
      role: "기획 · 설계 · 검증 · 출시 · 판매 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "수집 방식: 스레드 내부 쿼리 이름에 의존하면 깨진다는 점을 보고, 응답 JSON 구조를 탐색하는 방식으로 바꾸기로 결정했습니다.",
        "데이터 위치: 모은 데이터를 서버로 보내지 않고 사용자 브라우저(IndexedDB)에만 두는 구조로 정했습니다.",
        "이용권: 재설치나 다른 PC에서도 유지되도록 라이선스 키 대신 이메일 로그인으로 확인하는 방식을 설계하고 검증했습니다.",
        "크롬 웹스토어 출시와 사용 안내 · 개인정보처리방침 페이지를 준비했습니다.",
      ],
      stack: ["Claude Code", "Chrome Extension (MV3)", "WXT", "React 19", "TypeScript", "Tailwind v4", "shadcn/ui", "IndexedDB (Dexie)", "ExcelJS", "Supabase Auth"],
      image: "images/threads-1.png",
      screenshots: ["images/threads-1.png", "images/threads-2.png", "images/threads-3.png", "images/threads-4.png"],
      youtube: "",
      github: "",
      demo: "https://echidna08.github.io/threads-tool-site/",
      docs: { label: "크롬 웹스토어", url: "https://chromewebstore.google.com/detail/khnagfmboloejibgelaknfappkgccohb" },
      description: [
        "스레드(Threads)에서 보고 있는 팔로워·팔로잉·게시물·답글·좋아요·검색 결과 목록을 자동으로 스크롤하며 모아 CSV·엑셀·JSON으로 내보내는 크롬 확장입니다.",
        "2026년 10월 9일 크롬 웹스토어에 공개했습니다. 무료(내보내기 일부 가림)와 월 9,900원 · 평생 20,000원 이용권으로 내놓았습니다. 모은 데이터는 사용자 브라우저 안에만 저장되고 서버로 보내지 않습니다.",
        "같은 코드에서 플랫폼별 수집기만 바꿔 인스타그램용 '인스타 추출기'도 함께 빌드합니다.",
      ],
      features: [
        "팔로워 · 팔로잉 · 게시물 · 답글 · 좋아요/리포스트한 사람 · 인용 · 검색 결과 수집, 사람 속도로 자동 스크롤",
        "리드 찾기 — 소개글·연락처·팔로워 수로 점수를 매겨 셀러·협업 가능 계정만 추림",
        "반응 리포트 — 요일×시간대 반응 지도, 첫 줄 패턴별 반응 배수, 잘 된 글을 ChatGPT·Claude로 넘기기",
        "참여자 추첨 · 계정 비교(팔로워 교집합·차집합) · 여러 계정 주소를 붙여 넣어 한 번에 수집",
        "페이지 감시 — chrome.alarms로 주기적으로 다시 모아 새 팔로워·언팔로를 알림",
        "구글 로그인(Supabase)으로 이용권 적용 — 확장을 지웠다 깔거나 다른 PC여도 로그인만 하면 복원",
      ],
      troubles: [
        {
          problem: "스레드 내부 GraphQL 쿼리 이름에 맞춰 수집 코드를 짜면, 스레드가 이름을 바꾸는 순간 수집이 깨질 수 있음",
          solution: "페이지의 fetch/XHR 응답을 가로챈 뒤 쿼리 이름 대신 JSON 구조를 일반 탐색해 사용자·게시물 모양의 객체를 찾도록 바꿔, 쿼리 이름과 무관하게 동작",
        },
        {
          problem: "목록 응답에는 게시물 조회수가 들어 있지 않음",
          solution: "글 페이지 HTML에만 조회수(impression_count)가 실려 오는 것을 찾아, Accept: text/html로 글 페이지를 하나씩 받아 표에 채우는 '조회수 채우기' 기능 추가",
        },
        {
          problem: "결제한 사용자가 확장을 다시 설치하거나 다른 PC에서 쓰면 이용권이 사라짐",
          solution: "라이선스 키 대신 결제한 이메일로 로그인하면 서버의 이용권 표를 확인해 자동으로 켜지게 하고, 제어판을 열 때와 결제 탭에서 돌아올 때 다시 확인",
        },
      ],
    },
    {
      id: "kanew",
      title: "KANEW",
      summary: "링크 하나로 인스타 카드뉴스를 만드는 Windows 앱",
      category: "App",
      period: "2026.10 – 진행 중",
      team: "1인 개발",
      role: "기획 · 설계 · 검증 · 배포 v1.0.5 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "구조: 사용자 PC에 설치된 Claude Code를 앱에서 불러 쓰게 해 별도 AI 비용이 들지 않게 했습니다.",
        "검증: 네이버 블로그 · Threads 링크에서 원고가 비거나 남의 글이 섞이는 문제를 직접 재현해 원인을 찾았습니다.",
        "배포: 베타 공개(10.23) 다음 날 v1.0.5까지 수정 배포했고, 오류 안내 문구와 문제 해결 표를 직접 정리했습니다.",
      ],
      stack: ["Electron", "JavaScript", "HTML Canvas", "Claude Code CLI", "GitHub Releases"],
      image: "images/kanew-2.webp",
      screenshots: ["images/kanew-1.webp", "images/kanew-2.webp", "images/kanew-3.webp"],
      youtube: "",
      github: "https://github.com/echidna08/kanew",
      demo: "https://echidna08.github.io/kanew/",
      docs: { label: "사용 가이드 · 문제 해결 표", url: "https://github.com/echidna08/kanew#문제가-생겼을-때" },
      description: [
        "기사·블로그·Threads 링크를 붙여넣으면 원고 작성, 사진·영상 수집, 템플릿 배치까지 1분 안팎에 끝내고 PNG·MP4로 저장합니다.",
        "사용자 PC에 설치된 Claude Code로 원고를 만들기 때문에 별도 AI 비용 없이 동작합니다.",
      ],
      features: [
        "네이버 블로그·짧은 링크, Threads 본문·답글 영상까지 읽어 카드에 자동 배치",
        "인스타 카드뉴스 템플릿 30여 종, 템플릿 제작 탭과 .cntpl 파일 공유",
        "설치 없는 포터블 exe, 작업 자동 저장과 이어서 하기",
        "Claude Code 설치·로그인·사용량 한도 상태를 진단해 안내하는 화면",
        "README에 사용 가이드와 문제 해결 표(화면에 보이는 것 · 원인 · 해결) 작성 — 문의 전에 사용자가 혼자 해결할 수 있게",
      ],
      troubles: [
        {
          problem: "네이버 블로그 링크를 넣으면 본문이 비어 원고를 못 만듦",
          solution: "PC 주소는 본문이 iframe 안에 있어 받은 HTML에 글이 없었음 → 모바일 주소로 바꿔 읽고, naver.me 짧은 링크는 리다이렉트를 따라가게 함 (v1.0.2)",
        },
        {
          problem: "Threads 링크에서 다른 사람의 '관련 스레드' 글까지 원고에 섞임",
          solution: "렌더링한 화면에서 '관련 스레드' 위치보다 위만 읽고, 작성자 글·답글 영상·댓글을 나눠 가져오도록 변경",
        },
        {
          problem: "Claude Code가 영어 오류만 보여 줘 사용자가 무엇을 해야 할지 모름",
          solution: "로그인·사용량 한도(429)·요금제·서버 혼잡(529/5xx)·네트워크 오류를 구분해 한국어 안내와 다음 행동으로 바꿔 보여 줌 (v1.0.3)",
        },
      ],
    },
    {
      id: "reclip",
      title: "ReClip",
      summary: "링크만 붙여넣으면 받는 무료 영상 다운로더 (Windows)",
      category: "App",
      period: "2026.10",
      team: "1인 개발",
      role: "기획 · 설계 · 검증 · 배포 v1.0.3 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "다운로드 자체는 오픈소스 yt-dlp와 FFmpeg가 합니다. 저는 그 위의 사용 흐름과 배포 · 업데이트 안정성을 맡았습니다.",
        "구조: 구간이 여러 개여도 영상은 한 번만 받고 구간마다 파일을 자르는 방식을 정했습니다.",
        "디버깅: 배포 후 생긴 다운로드 실패를 재현해, 실행 중인 엔진 파일을 덮어쓴 것이 원인임을 찾고 업데이트 방식을 바꿨습니다.",
        "배포: GitHub Releases로 버전별 배포와 릴리스 노트를 관리했습니다.",
      ],
      stack: ["Claude Code", "Python", "pywebview", "yt-dlp", "FFmpeg", "PyInstaller"],
      image: "images/reclip-1.png",
      screenshots: ["images/reclip-1.png", "images/reclip-2.png"],
      youtube: "",
      github: "https://github.com/echidna08/reclip",
      demo: "https://github.com/echidna08/reclip/releases/latest",
      description: [
        "유튜브·인스타·스레드·틱톡·X 영상을 링크만 붙여넣어 받는 무료 Windows 프로그램입니다. 구간만 잘라 받기와 프리미어 호환 mp4 저장을 지원합니다.",
      ],
      features: [
        "링크와 구간 목록을 통째로 붙여넣으면 입력칸이 자동으로 채워짐",
        "구간을 여러 개 넣어도 영상은 한 번만 받고 구간마다 파일을 따로 생성",
        "최대 4K, MP3 추출, 자막(SRT), 재생목록·채널 일괄 받기",
        "다운로드 엔진 자동 업데이트, FFmpeg는 첫 실행 때 자동 설치",
      ],
      troubles: [
        {
          problem: "켜 둔 채 다운로드 엔진(yt-dlp)이 자동 업데이트되면 X 등에서 'bad local file header'로 다운로드 실패",
          solution: "실행 중 읽고 있던 zip을 같은 이름으로 덮어쓴 게 원인(zipimport가 처음 연 목차를 기억) → 새 이름으로 받아 두고 다음 실행 때 적용, 쓰는 중인 파일은 지우지 않게 바꿈 (v1.0.3)",
        },
        { problem: "잘못된 저장 경로를 입력하면 앱이 멈춤", solution: "경로 직접 입력 대신 폴더 선택 창 방식으로 바꿔 해결" },
        { problem: "유튜브 다운로드가 403으로 실패", solution: "yt-dlp 최신화 + 오류 메시지를 한국어로 풀어 안내" },
      ],
    },
    {
      id: "miyaplayer",
      title: "MiyaPlayer",
      summary: "광고 없는 가벼운 Windows 동영상 플레이어",
      category: "App",
      period: "2026.11",
      team: "1인 개발",
      role: "기획 · 설계 · 디자인 · 성능 측정 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "구조: 재생 엔진 mpv를 WPF 창에 붙이고 named pipe JSON IPC로 제어하는 방식을 정했습니다.",
        "측정: 메모리(225MB → 101MB)와 창 크기 조절 시간(약 13ms → 5ms)을 같은 PC · 같은 날 기준으로 전후 측정했습니다.",
        "디버깅: 특정 녹화 영상만 멈추는 문제를 H.264 Baseline 영상과 디코더 조합으로 좁혀, 그 파일만 디코더를 바꾸게 했습니다.",
      ],
      stack: ["Claude Code", "C#", "WPF", ".NET 10", "mpv", "Win32 Interop", "ReadyToRun"],
      image: "images/miyaplayer-2.png",
      screenshots: ["images/miyaplayer-1.png", "images/miyaplayer-2.png"],
      youtube: "",
      github: "https://github.com/echidna08/miyaplayer",
      demo: "",
      docs: { label: "다운로드", url: "https://github.com/echidna08/miyaplayer/releases/latest" },
      description: [
        "늘 쓰던 동영상 플레이어의 광고가 불편해서, 자주 쓰던 기능과 단축키를 기준 삼아 광고 없이 직접 만든 플레이어입니다.",
        "재생 엔진은 mpv를 WPF 창 안에 붙이고 JSON IPC로 제어합니다. 화면·메뉴·설정은 전부 직접 만들었고, 메모리와 창 반응 속도를 수치로 재며 다듬었습니다.",
      ],
      features: [
        "mpv를 --wid로 WPF 창에 임베드, named pipe JSON IPC로 재생·속성 제어",
        "익숙한 기본 단축키 체계 — 메뉴와 환경 설정이 단축키 목록 하나에서 자동 생성",
        "오디오 이퀄라이저 · 음량 평준화 · 피치, 영상 반전 · 선명하게 · 노이즈 제거 · 360° 보기, A-B 구간 반복, 화면 캡처",
        "한 번만 실행 + 이미 켜진 창으로 파일 전달, Windows '연결 프로그램' 등록",
        "720p 재생 중 메모리 UI 5.5MB · 재생 엔진 83MB (작업 관리자 기준, 개선 전 전체 225MB → 101MB)",
        "글자 대비 · 키보드 포커스 표시 · 간격 규칙 기준으로 화면 전체를 점검하고, 지적된 항목을 모두 고침",
      ],
      troubles: [
        {
          problem: "창 크기를 조절할 때 한 단계에 약 13ms씩 걸려 버벅임",
          solution: "직접 그린 제목 표시줄과 GPU 렌더링 대신 기본 제목 표시줄 + 소프트웨어 렌더링으로 바꿔 약 5ms로 단축 (같은 날 같은 PC 기준 측정)",
        },
        {
          problem: "oCam으로 녹화한 영상이 NVIDIA 그래픽에서 같은 화면만 반복되며 멈춘 것처럼 보임",
          solution: "원인을 H.264 Baseline(프레임당 slice 약 35개) 영상과 d3d11va 디코더 조합으로 좁힘. 평소엔 메모리가 적은 d3d11va를 쓰고, Lua 스크립트가 Baseline 영상을 감지하면 그 파일만 NVDEC으로 전환",
        },
        {
          problem: "SMI 자막 한글이 깨짐",
          solution: "자막 기본 인코딩을 CP949로 두고 UTF-8 자막은 그대로 자동 감지되게 처리",
        },
      ],
    },
    {
      id: "miyarec",
      title: "miyaRec",
      summary: "단축키 하나로 쓰는 가벼운 화면 녹화기 (Windows)",
      category: "App",
      period: "2026.11",
      team: "1인 개발",
      role: "기획 · 설계 · 디자인 · 배포 v1.0.2 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "검증: 직접 녹화해 소리가 화면보다 80~190ms 빠른 것을 실측하고, 영상과 소리의 시작 기준이 다르다는 원인을 찾았습니다.",
        "검증: 120fps 설정에서 실제 65fps만 나오는 것을 확인하고 고정 프레임레이트로 맞췄습니다.",
        "배포: 설치 프로그램(Setup.exe)과 새 버전 알림까지 배포 흐름을 만들었습니다.",
      ],
      stack: ["Claude Code", "Python", "pywebview", "FFmpeg", "Windows Graphics Capture", "soundcard"],
      image: "images/miyarec-2.png",
      screenshots: ["images/miyarec-1.png", "images/miyarec-2.png"],
      youtube: "",
      github: "https://github.com/echidna08/miyarec",
      demo: "",
      docs: { label: "다운로드", url: "https://github.com/echidna08/miyarec/releases/latest" },
      description: [
        "전체 화면 · 영역 · 특정 창을 골라 바로 녹화하는 개인용 화면 녹화기입니다. 대기 중엔 무엇을 녹화할지 크게 보여 주고, 녹화를 시작하면 같은 자리가 타이머가 됩니다.",
        "설치 프로그램(Setup.exe)을 만들었고, 작업 폴더에서 설치한 판은 고친 뒤 release 스크립트 한 번이면 '새 버전이 나왔어요' 알림이 가도록 했습니다.",
      ],
      features: [
        "모니터별 전체 화면 / 드래그 영역 / 창 녹화, 녹화 중 빨간 테두리",
        "시스템 소리 + 마이크 동시 녹음, 각각 볼륨 조절과 실시간 레벨 표시",
        "GPU 캡처 + 하드웨어 인코딩(NVIDIA · AMD · Intel), 안 되면 CPU 방식으로 자동 전환",
        "일시정지 · 재개 후 하나의 MP4로 합치기, PNG 캡처, 카운트다운, 자동 정지",
        "단축키 F9 / Shift+F9 / F10 (변경 가능), 녹화 화면에서 녹화기 창 자동 숨김",
        "설치판(Setup.exe) · 시작 메뉴 등록, 작업 폴더 설치판은 5분 주기 새 버전 확인",
      ],
      troubles: [
        {
          problem: "녹화한 영상에서 소리가 화면보다 80~190ms 빠름 (실측)",
          solution: "영상의 0초는 ffmpeg가 입력을 연 순간, 소리의 0초는 TCP 연결 순간이라 기준이 달랐음 → ffmpeg 로그의 입력 시작 시점을 재서 그만큼 소리 앞에 무음을 넣어 맞춤",
        },
        {
          problem: "120fps로 설정해도 실제로는 65fps 정도만 나옴",
          solution: "화면 변화가 적으면 캡처(ddagrab)가 프레임을 덜 보내는 것이 원인 → fps 필터로 고정 프레임레이트를 강제",
        },
        {
          problem: "창 녹화 중 다른 창이 위를 덮으면 그 창까지 같이 찍힘",
          solution: "ffmpeg 8의 Windows Graphics Capture(gfxcapture)로 고른 창 내용만 녹화. 지원 안 되는 환경은 GDI 방식으로 자동 대체",
        },
      ],
    },
    {
      id: "p3r-portfolio",
      title: "P3R UI Portfolio",
      summary: "게임 메뉴 UI를 웹으로 옮긴 인터랙티브 포트폴리오",
      category: "Web",
      period: "2026.10",
      team: "1인 개발",
      role: "기획 · 디자인 · 검증 (코드 작성은 Claude Code)",
      myWork: [
        "구현: Claude Code(AI 에이전트)가 코드를 작성하고, 저는 아래 판단과 검증을 맡았습니다.",
        "접근성 기준: 모든 메뉴 키보드 조작, 움직임 줄이기 설정 대응, 연출 없는 Simple View를 기준으로 정하고 확인했습니다.",
        "성능: 첫 로딩이 무거운 원인이 글꼴임을 찾아 서브셋으로 12.8MB → 0.4MB로 줄였습니다.",
      ],
      stack: ["Claude Code", "HTML", "CSS clip-path", "WebGL", "Web Audio", "i18n", "Cloudflare Pages"],
      image: "images/p3r-1.webp",
      screenshots: ["images/p3r-1.webp", "images/p3r-2.webp", "images/p3r-3.webp"],
      youtube: "",
      github: "",
      demo: "",
      description: [
        "게임 일시정지 메뉴 UI를 프레임워크 없이 HTML/CSS/JS로 옮기면서 접근성과 성능을 지키는 실험이었습니다.",
      ],
      features: [
        "회전·겹침 메뉴, 맥동하는 선택 커서, SVG 마스크 글자를 픽셀 단위로 맞춤",
        "누끼·깊이맵·WebGL로 영상 없이 2.5D 배경",
        "모든 메뉴 키보드 조작, prefers-reduced-motion 대응, 연출 없는 Simple View",
        "한국어/영어 콘텐츠 분리(JSON), 효과음 Web Audio 재생",
      ],
      troubles: [
        { problem: "글꼴 파일 때문에 첫 로딩이 무거움 (12.8MB)", solution: "사용 글자만 남기는 서브셋으로 0.4MB까지 축소" },
      ],
    },
  ],

  // ---------- 기술 스택 ----------
  skills: [
    {
      group: "AI 개발",
      items: [
        { name: "Claude Code", level: 5, note: "작업을 단계로 쪼개 지시하고, 결과를 직접 띄워 확인하며 반복. 모든 프로젝트를 이 방식으로 완성" },
        { name: "컨텍스트 설계", level: 4, note: "PRD·README·작업 요약 문서를 먼저 써서 AI가 맥락을 잃지 않게 관리" },
        { name: "AI 결과 검증", level: 4, note: "브라우저·에디터에서 직접 열어 깨진 곳을 찾고, 원인을 설명해 다시 지시" },
        { name: "AI 기능 통합", level: 4, note: "사용자 PC의 Claude Code CLI를 앱에서 호출 (KANEW)" },
      ],
    },
    {
      group: "제품 · 배포",
      items: [
        { name: "GitHub Releases", level: 4, note: "버전별 릴리스 노트와 다운로드 배포 (KANEW v1.0.5, ReClip v1.0.3)" },
        { name: "Electron / PyInstaller", level: 3, note: "설치 없는 포터블 exe 빌드" },
        { name: "Cloudflare Pages", level: 3, note: "정적 사이트 배포, 글꼴 서브셋 최적화" },
        { name: "VPS 운영", level: 3, note: "Flask 서비스와 정기 수집기 운영, 환경변수·시크릿 관리" },
      ],
    },
    {
      group: "웹",
      items: [
        { name: "HTML / CSS", level: 3, note: "clip-path·애니메이션 레이아웃" },
        { name: "React + Vite", level: 3, note: "컴포넌트 구조와 상태 흐름을 읽고 고칠 수 있는 수준" },
        { name: "Tailwind · shadcn/ui", level: 3, note: "대시보드 UI 구성과 차트(Recharts) 배치" },
        { name: "WebGL", level: 2, note: "깊이맵 패럴랙스, 물빛 셰이더 (입문)" },
      ],
    },
    {
      group: "데스크톱 앱",
      items: [
        { name: "C# / WPF (.NET 10)", level: 3, note: "MiyaPlayer 화면·설정·단일 실행·파일 연결 등록" },
        { name: "mpv 임베드 · IPC", level: 3, note: "외부 엔진을 창에 붙이고 named pipe JSON IPC로 제어" },
        { name: "pywebview", level: 3, note: "HTML 화면 + Python 백엔드 데스크톱 앱 (miyaRec)" },
        { name: "FFmpeg", level: 3, note: "화면 캡처·하드웨어 인코딩·구간 합치기, 영상 자르기" },
      ],
    },
    {
      group: "게임",
      items: [
        { name: "Unity 6 / C#", level: 3, note: "1:1 결투 게임 클라이언트, 직업 스킬 구현" },
        { name: "UI Toolkit", level: 3, note: "메인 메뉴·설정·캐릭터 선택 화면 전체 구축" },
        { name: "Netcode for GameObjects", level: 2, note: "온라인 대전 맵 이벤트 동기화" },
        { name: "URP · VFX", level: 3, note: "스킬 이펙트, 재질 URP 변환, 조명" },
      ],
    },
    {
      group: "데이터 · 백엔드",
      items: [
        { name: "YouTube Data API", level: 3, note: "쿼터 안에서 수집 쿼리 로테이션, 캐시로 호출 최소화" },
        { name: "데이터 정제", level: 3, note: "국가별 오염 판정, 소재 클러스터링, 멱법칙 추정 모델" },
        { name: "Flask", level: 3, note: "API 서버와 관리자 기능" },
      ],
    },
    {
      group: "미디어 AI",
      items: [
        { name: "ComfyUI", level: 3, note: "로컬 GPU 이미지·영상 생성 워크플로우, API 자동화" },
        { name: "LoRA 학습", level: 3, note: "캐릭터 LoRA 데이터셋 구성과 결과 비교" },
        { name: "Remotion", level: 3, note: "코드로 쇼츠 영상 렌더링 (3D·자막·내레이션)" },
      ],
    },
  ],

  social: {
    github: "https://github.com/echidna08",
    blog: "",
    linkedin: "",
  },
};
