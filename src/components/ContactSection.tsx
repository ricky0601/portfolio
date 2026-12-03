export default function ContactSection() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <h2 className="section-label" id="contact-title">연락</h2>
      <p>채용이나 협업 제안은 메일로 편하게 보내 주세요.</p>
      <a className="contact-email" href="mailto:movegun0601@gmail.com">movegun0601@gmail.com</a>
      <p className="intro-links">
        <a href="/han-donggeon-resume.pdf" target="_blank" rel="noopener noreferrer">이력서 PDF ↗<span className="sr-only"> (새 탭)</span></a>
        <a href="https://github.com/ricky0601" target="_blank" rel="noopener noreferrer">GitHub ↗<span className="sr-only"> (새 탭)</span></a>
        <a href="https://ricky0601.github.io/" target="_blank" rel="noopener noreferrer">블로그 ↗<span className="sr-only"> (새 탭)</span></a>
      </p>
    </section>
  );
}
