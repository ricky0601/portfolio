import type { ReactNode } from "react";

export type CaseStep = { label: string; title: string; body: ReactNode; visual?: ReactNode };

type CaseStudyProps = {
  id: string;
  title: string;
  subtitle: string;
  meta: readonly string[];
  summary: ReactNode;
  links?: ReactNode;
  shot: ReactNode;
  steps: readonly CaseStep[];
  retro: ReactNode;
  note?: string;
};

/** 프로젝트 사례: 개요 → 대표 화면 → 경로(단계) → 회고. */
export default function CaseStudy({ id, title, subtitle, meta, summary, links, shot, steps, retro, note }: CaseStudyProps) {
  return (
    <article className="case" id={id} aria-labelledby={`${id}-title`}>
      <header className="case-head">
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="case-subtitle">{subtitle}</p>
        <p className="case-meta">{meta.join(" · ")}</p>
        <p>{summary}</p>
        {links && <p className="case-links">{links}</p>}
      </header>
      {shot}
      <ol className="case-path">
        {steps.map((step) => (
          <li key={step.label} className="case-step">
            <span className="case-step-label">{step.label}</span>
            <h4>{step.title}</h4>
            <p>{step.body}</p>
            {step.visual}
          </li>
        ))}
      </ol>
      <div className="case-retro">
        <h4>돌아보며</h4>
        {retro}
      </div>
      {note && <p className="case-note">{note}</p>}
    </article>
  );
}
