# 한동건 — 프론트엔드 포트폴리오

복잡한 업무 흐름을 이해하기 쉽고 안정적인 화면으로 만드는 프론트엔드 개발자의 한국어 포트폴리오입니다.

- 배포 도메인: https://1dg-portfolio.netlify.app/
- 이메일: movegun0601@gmail.com
- GitHub: https://github.com/ricky0601
- 블로그: https://ricky0601.github.io/

## 구성

소개 → 일하는 방식 → 기술 → 프로젝트 → 소개(경력·학력·교육) → 연락으로 이어지는 단일 페이지입니다. 밝은 배경 하나, 강조색 하나, Pretendard 글꼴과 13/16/20/28px 글자 크기만 쓰는 680px 단일 컬럼으로 구성합니다.

각 프로젝트는 개요 → 대표 화면 → 5단계 경로 → 돌아보며 순서로 설명합니다. 인터랙션은 스크롤에만 연결되며(CSS scroll-driven animation), 다시 올리면 되돌아갑니다.

- 사례 경로선이 읽는 위치까지 채워지고, 단계 점이 차례로 켜집니다.
- 대표 화면이 화면에 들어오며 펼쳐집니다.
- ‘일하는 방식’ 문단이 단어 단위로 채워집니다.
- Buddy: 배포 후 인증 요청 실패가 반복된 관찰 흐름, 별도 통합 로그인 개선 사례, WebP 용량 막대와 바이트 카운터.
- Lokki: 브라우저 → 프록시 → Open API 요청 경로, CI 단계 체크.

기본 스타일이 최종 상태이므로, `animation-timeline`을 지원하지 않는 브라우저(예: Firefox)와 모션 축소 설정에서는 완성된 정적 화면이 표시됩니다. 스크롤 감지 JavaScript는 사용하지 않습니다.

- **우리 Buddy**: 사내 그룹웨어 PWA의 프론트엔드 개발·운영 기여. 공개 가능한 업무 범위만 설명하며 내부 소스, 상세 아키텍처, 비공개 지표는 포함하지 않습니다. 단독 개발을 의미하지 않습니다.
- **Lokki**: 로스트아크 조회·비교·시뮬레이션·계획 도구를 제공하는 공개 개인 프로젝트. [서비스](https://lokki.vercel.app/) · [소스](https://github.com/ricky0601/React_LostArk)

- **이 사이트**: 장식을 덜어내고 스크롤 인터랙션으로 사례를 읽게 만든 웹 프로젝트. 성능·접근성 점수 측정과 자동화 테스트는 다음 과제로 남겨둡니다. [소스](https://github.com/ricky0601/portfolio)

## 실행 및 검증

Node.js 22.12 이상 권장(Vite 7 요구사항).

```sh
npm ci
npm run dev
npm run build
npm run lint
npm run preview
```

React 19, TypeScript, Vite와 plain CSS로 구성하며, 글꼴(`pretendard`) 외에 추가 UI·애니메이션 라이브러리를 사용하지 않습니다.

## 파일 구조

- `src/App.tsx`: 페이지 구조, 헤더, 푸터
- `src/components/*Section.tsx`: 소개, 일하는 방식, 기술, 프로젝트, 경력, 연락
- `src/components/CaseStudy.tsx`: 프로젝트 사례 공용 컴포넌트(개요·대표 화면·단계 경로·회고)
- `src/index.css`: 디자인 토큰, 전역 스타일, 접근성 기본값
- `src/App.css`: 레이아웃과 스크롤 인터랙션(`@supports (animation-timeline: view())` 블록)
- `src/assets/`: 실제 프로젝트 화면과 프로필 사진
- `index.html`: 한국어 SEO, Open Graph·Twitter 카드, canonical, Person 구조화 데이터
- `public/favicon.svg`, `public/favicon.ico`: 브라우저 파비콘
- `public/apple-touch-icon.png`, `public/icon-*.png`, `public/site.webmanifest`: 모바일·설치 아이콘
- `public/og-image.png`: 링크 공유용 1200×630 미리보기 이미지
- `public/han-donggeon-resume.pdf`: 웹에서 열람하는 공개 이력서
- `public/sitemap.xml`, `public/robots.txt`: 기존 배포 도메인 유지

## 접근성 및 공개 범위

본문 바로가기, 키보드 포커스, 섹션 제목, 이미지 대체 텍스트, 새 탭 링크 안내와 reduced-motion을 지원합니다. 애니메이션되는 바이트 숫자는 화면 낭독기에 최종 값만 제공합니다. 글꼴은 npm `pretendard` 패키지의 동적 서브셋을 자체 호스팅하며, 로드할 수 없으면 시스템 글꼴로 표시합니다.

수치와 경력 내용은 이번 콘텐츠 작업에 제공된 사실 범위를 사용했습니다. 원본 내부 자료나 외부 서비스 분석 데이터에 대한 독립적인 재검증을 의미하지 않습니다.

- Buddy의 84.66% 감소는 PNG 3개(합계 109,235 bytes)를 WebP(합계 16,758 bytes)로 변환한 파일 용량 사례만 의미합니다. 제품 전체 성능 지표가 아닙니다.
- Lokki 검색 지표는 2026-09-18 내보내기 자료를 기준으로 표시합니다: Naver Search Advisor 최근 30일 노출 1,971회·클릭 49회, Google Search Console 최근 28일 노출 55회·클릭 6회. 검색 엔진별 집계 기준과 기간이 달라 합산하지 않습니다.
- 회고의 관점과 ‘개선 제안’은 사례를 설명하기 위한 편집적 해석 및 향후 방향입니다. 완료된 작업이나 확정된 로드맵을 뜻하지 않으며, 본인이 문구를 검토할 대상입니다.
- 경력은 ㈜와이드 · 우리관리 주식회사 정보화추진팀(2025.09 — 현재), 학력은 한국공학대학교 IT경영학과 졸업·이커머스 부전공, 교육은 프로그래머스 TypeScript 풀 사이클 과정 수료만 공개합니다.

프로필 사진은 소개 영역에서만 사용합니다. 프로젝트 화면은 캡처 시점의 모습이며 현재 서비스와 다를 수 있습니다. 사용자가 공개용으로 지정한 이력서 PDF는 Hero와 Contact 영역에서 새 탭으로 열 수 있습니다.
