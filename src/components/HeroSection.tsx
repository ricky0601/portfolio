export default function HeroSection() {
  return (
    <section className="intro" id="top" aria-labelledby="intro-title">
      <h1 id="intro-title">한동건</h1>
      <p className="intro-role">프론트엔드 개발자</p>
      <p>
        ㈜와이드 · 우리관리 정보화추진팀에서 사내 PWA를 개발·운영하며, 개인 프로젝트로 React 서비스를 개발하고 배포합니다.
      </p>
      <ul className="intro-projects" aria-label="대표 프로젝트">
        <li><a href="#work-buddy">우리 Buddy — 사내 PWA 로그인 흐름 개선</a></li>
        <li><a href="#work-lokki">Lokki — 공개 React 서비스 단독 개발</a></li>
      </ul>
      <p className="intro-links">
        <a href="/han-donggeon-resume.pdf" target="_blank" rel="noopener noreferrer">이력서 ↗<span className="sr-only"> (PDF, 새 탭)</span></a>
        <a href="https://github.com/ricky0601" target="_blank" rel="noopener noreferrer">GitHub ↗<span className="sr-only"> (새 탭)</span></a>
        <a href="mailto:movegun0601@gmail.com">이메일</a>
      </p>
    </section>
  );
}
