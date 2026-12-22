export default function TrustStoriesSection({ t, stats, testimonials, notify }) {
  return (
    <>
      <section className="kb-section">
        <div className="kb-stats-bar">
          {stats.map((s) => (
            <div key={s.label} className="kb-stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.testTitle}</h2>
            <p>{t.testDesc}</p>
          </div>
          <button type="button" className="kb-cat-intro-btn" onClick={() => notify(t.viewAll)}>
            {t.viewAll} <span>&rarr;</span>
          </button>
        </div>
        <div className="kb-testimonials-grid">
          {testimonials.map((item) => (
            <article key={item.name} className="kb-testimonial-card">
              <p className="kb-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="kb-testimonial-author">
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.district}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

