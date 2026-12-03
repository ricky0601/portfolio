const skills = [
  { area: "Frontend", items: ["Vue 3", "React 19", "TypeScript", "Quasar", "Pinia", "Tailwind CSS", "React Router", "Vite", "Workbox (PWA)", "Axios", "Vitest", "React Testing Library"] },
  { area: "Backend", items: ["Java", "C#", "Node.js", "Vercel Functions"] },
  { area: "Infra / CI", items: ["Azure", "Azure Functions", "Vercel", "Netlify", "GitHub Actions"] },
  { area: "AI", items: ["Codex", "Claude Code", "Pi Agent", "Hermes Agent", "MCP"] },
];

export default function SkillsSection() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <h2 className="section-label" id="skills-title">기술</h2>
      <dl className="skill-list">
        {skills.map((group) => (
          <div key={group.area}>
            <dt>{group.area}</dt>
            {/* 항목은 한 줄로 유지하고, 줄바꿈은 구분점 뒤에서만 일어나게 한다. */}
            <dd>{group.items.map((item, index) => <span key={item}>{index > 0 && "\u00a0· "}<span className="skill-item">{item}</span></span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
