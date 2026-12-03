import HeroSection from "./components/HeroSection";
import ApproachSection from "./components/ApproachSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import "./App.css";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <header className="site-header">
        <div className="page header-inner">
          <a className="wordmark" href="#top">한동건</a>
          <nav aria-label="주요 메뉴">
            <a href="#work">프로젝트</a>
            <a href="#skills">기술</a>
            <a href="#about">소개</a>
            <a href="#contact">연락</a>
          </nav>
        </div>
      </header>
      <main id="main-content" className="page" tabIndex={-1}>
        <HeroSection />
        <ApproachSection />
        <SkillsSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <footer className="page site-footer">
        <span>© {new Date().getFullYear()} 한동건</span>
        <span>프로젝트 화면은 캡처 시점 기준이며 현재 서비스와 다를 수 있습니다.</span>
      </footer>
    </>
  );
}
