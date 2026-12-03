import portrait from "../assets/donggeon-han-portrait.jpg";

const history = [
  { period: "2025.09 — 현재", title: "㈜와이드 · 우리관리 주식회사 정보화추진팀", detail: "사내 그룹웨어 우리 Buddy 프론트엔드 개발·운영" },
  { period: "졸업", title: "한국공학대학교 IT경영학과", detail: "이커머스 부전공" },
  { period: "수료", title: "프로그래머스", detail: "TypeScript 풀 사이클 과정" },
];

export default function AboutSection() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <h2 className="section-label" id="about-title">소개</h2>
      <div className="about">
        <img className="about-photo" src={portrait} width={551} height={709} loading="lazy" alt="프론트엔드 개발자 한동건의 프로필 사진" />
        <p>Vue로 사내 서비스를, React로 개인 서비스를 만들며 화면 구현부터 운영 대응과 테스트까지 경험을 넓혀가고 있습니다. 작업하며 배운 것은 <a href="https://ricky0601.github.io/" target="_blank" rel="noopener noreferrer">블로그 ↗<span className="sr-only"> (새 탭)</span></a>에 기록합니다.</p>
      </div>
      <ul className="history">
        {history.map((item) => (
          <li key={item.title}>
            <span className="history-period">{item.period}</span>
            <div><strong>{item.title}</strong><span>{item.detail}</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
