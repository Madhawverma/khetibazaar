import Footer from '../../pages/files/Footer.jsx';

export default function PromoFooterSection({
  t,
  ex,
  lang,
  empoweringFarmers,
  KhetiLogo,
  onCreatePost,
  onAbout,
  onCategories,
  notify,
}) {
  return (
    <>
      <section className="kb-section">
        <div className="kb-cta-banner">
          <div>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaDesc}</p>
          </div>
          <button type="button" className="kb-cta-banner-btn" onClick={onCreatePost}>
            {t.ctaBtn} &rarr;
          </button>
        </div>
      </section>

      <section className="kb-promo-section" id="machinery">
        <div className="kb-promo-grid">
          <article className="kb-promo-card kb-promo-farmers">
            <img src={empoweringFarmers} alt="तीन भारतीय किसान खेत में मोबाइल देखते हुए" />
            <div className="kb-promo-farmers-badge">
              <KhetiLogo size={34} />
              <strong>
                {t.empower1}
                <br />
                {t.empower2}
              </strong>
            </div>
          </article>

          <article className="kb-promo-card kb-promo-platform" id="services">
            <h3>{t.platformTitle}</h3>
            <div className="kb-platform-body">
              <ul className="kb-checklist">
                <li><span className="kb-check-dot">✓</span>{t.check1}</li>
                <li><span className="kb-check-dot">✓</span>{t.check2}</li>
                <li><span className="kb-check-dot">✓</span>{t.check3}</li>
              </ul>
              <svg className="kb-growth-chart" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <rect x="8" y="86" width="14" height="28" rx="3" fill="#b7e1a1" />
                <rect x="28" y="72" width="14" height="42" rx="3" fill="#90d270" />
                <rect x="48" y="56" width="14" height="58" rx="3" fill="#63bc43" />
                <rect x="68" y="42" width="14" height="72" rx="3" fill="#3da329" />
                <rect x="88" y="28" width="14" height="86" rx="3" fill="#087D28" />
                <path d="M10 66 L36 48 L56 54 L96 14" stroke="#087D28" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M82 14 H96 V28" stroke="#087D28" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </article>

          <article className="kb-promo-card kb-promo-machinery">
            <div>
              <h3>
                {ex.rentCardTitle1}
                <br />
                {ex.rentCardTitle2}
              </h3>
              <p>{ex.rentCardSub}</p>
            </div>
            <button className="kb-promo-btn" type="button" onClick={() => notify(ex.rentCardBtn)}>
              {ex.rentCardBtn} <span>&rarr;</span>
            </button>
          </article>

          <article className="kb-promo-card kb-promo-app" id="download-app">
            <div className="kb-phone-mock">
              <div className="kb-phone-screen">
                <KhetiLogo size={30} />
                <strong>{ex.phoneBrand}</strong>
                <span>{ex.phoneTag}</span>
                <div className="kb-phone-cta">{ex.phoneCta} &rarr;</div>
              </div>
            </div>
            <div className="kb-app-copy">
              <h3>
                {ex.appCardTitle1}
                <br />
                {ex.appCardTitle2}
              </h3>
              <button type="button" className="kb-store-btn" onClick={() => notify('Google Play link not configured yet')}>
                <span className="kb-store-text">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </button>
              <button type="button" className="kb-store-btn" onClick={() => notify('App Store link not configured yet')}>
                <span className="kb-store-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </button>
            </div>
          </article>
        </div>
      </section>

      <Footer
        lang={lang}
        onAbout={onAbout}
        onCategories={onCategories}
        onCreatePost={onCreatePost}
        onNotify={notify}
      />
    </>
  );
}

