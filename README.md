# 개발자 포트폴리오 사이트

## 파일 구성
- `data.js` — **내용은 여기만 고치면 됩니다** (프로필, 연혁, 프로젝트, 기술 스택)
- `style.css` — 색·글꼴·크기 (맨 위 `--accent` 가 포인트 색)
- `app.js` — 동작 코드 (건드릴 필요 없음)
- `images/` — 스크린샷·로고 넣는 폴더

## 페이지
- `#/` 메인: 대표 프로젝트 배너 + 프로필 + 연도별 연혁
- `#/projects` 프로젝트 목록 (Web / Game / Tool 분류, 더보기)
- `#/projects/<id>` 프로젝트 상세 (기간·인원·역할·기술, 소개, 주요 기능, 트러블슈팅, 스크린샷)
- `#/skills` 기술 스택 (숙련도 점 5개)
- `#/contact` 연락처

## 프로젝트 추가
`data.js` 의 `projects` 에 항목 하나를 복사해서 붙여넣고 내용만 바꾸면 됩니다.
`id` 는 영어 소문자·하이픈으로 (주소에 쓰임, 예: `my-game`).
분류를 늘리려면 `projectFilters` 에 이름을 추가하고 `category` 를 같은 이름으로 적으세요.

## 이미지 · 영상
- 스크린샷을 `images/` 에 넣고 `image: "images/kartsim.png"` 처럼 적기
- 비워 둔 칸은 임시 코드창 이미지가 대신 나옴
- `youtube` 에 시연 영상 주소를 넣으면 상세 페이지 대표 이미지 자리에 영상이 들어감

## 인터넷에 올리기 (무료)
- **GitHub Pages**: 저장소에 올리고 Settings → Pages 에서 켜기 (개발자라면 이게 제일 자연스러움)
- **Netlify Drop** (app.netlify.com/drop): `portfolio` 폴더를 끌어다 놓기
- **Vercel**: GitHub 저장소 연결
