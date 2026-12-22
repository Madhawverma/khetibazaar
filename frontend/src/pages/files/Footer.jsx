import { FOOTER_TEXT } from '../../i18n.js';

function KhetiLogo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 42C24 42 8 34 8 20C14 20 20 24 24 31C28 24 34 20 40 20C40 34 24 42 24 42Z" fill="#087D28" />
      <path d="M24 30V10" stroke="#76b947" strokeWidth="4" strokeLinecap="round" />
      <path d="M24 18C19 16 16 12 16 7C21 8 24 12 24 18Z" fill="#76b947" />
      <path d="M24 18C29 16 32 12 32 7C27 8 24 12 24 18Z" fill="#46a32e" />
      <circle cx="24" cy="6" r="2.6" fill="#F1C94A" />
    </svg>
  );
}

export default function Footer({ lang = 'hi', onAbout, onCategories, onCreatePost, onNotify }) {
  const f = FOOTER_TEXT[lang] || FOOTER_TEXT.hi;
  const notify = (msg) => (onNotify ? onNotify(msg) : undefined);

  return (
    <footer className="kb-footer" id="contact">
      <div className="kb-footer-grid">
        <div className="kb-footer-brand">
          <a href="#home" className="kb-brand kb-footer-logo">
            <KhetiLogo size={34} />
            <span className="kb-brand-name">
              <span className="kb-footer-green">खेती</span> बाज़ार
            </span>
          </a>
          <p>{f.brandDesc}</p>
          <div className="kb-footer-apps">
            <button type="button" className="kb-store-btn" onClick={() => notify(f.playBtn)}>
              <svg className="kb-store-icon" width="16" height="18" viewBox="0 0 24 26" aria-hidden="true">
                <path d="M1.2 1.1C0.8 1.5 0.6 2.1 0.6 2.9v20.2c0 0.8 0.2 1.4 0.6 1.8l0.1 0.1 11.3-11.3v-0.3L1.3 1l-0.1 0.1z" fill="#00D2FF" />
                <path d="M16.4 17.5l-3.8-3.8v-0.3l3.8-3.8 0.1 0.1 4.5 2.6c1.3 0.7 1.3 1.9 0 2.6l-4.5 2.6h-0.1z" fill="#FFCE00" />
                <path d="M16.5 17.4L12.6 13.5 1.2 24.9c0.4 0.4 1.1 0.5 1.9 0l13.4-7.5z" fill="#FF3A44" />
                <path d="M16.5 9.6L3.1 2.1C2.3 1.6 1.6 1.7 1.2 2.1l11.4 11.4 3.9-3.9z" fill="#00F076" />
              </svg>
              <span className="kb-store-text">
                <strong>{f.playBtn}</strong>
              </span>
            </button>
          </div>
        </div>

        <div className="kb-footer-col">
          <h4>{f.col1}</h4>
          <ul>
            <li><button type="button" onClick={() => onAbout?.()}>{f.about}</button></li>
            <li><button type="button" onClick={() => onCategories?.()}>{f.allCats}</button></li>
            <li><a href="#machinery">{f.rent}</a></li>
            <li><button type="button" onClick={() => onCreatePost?.()}>{f.advertise}</button></li>
          </ul>
        </div>

        <div className="kb-footer-col">
          <h4>{f.col2}</h4>
          <ul>
            <li><button type="button" onClick={() => notify(f.help)}>{f.help}</button></li>
            <li><button type="button" onClick={() => notify(f.faq)}>{f.faq}</button></li>
            <li><button type="button" onClick={() => notify(f.safety)}>{f.safety}</button></li>
            <li><button type="button" onClick={() => notify(f.deleteAcc)}>{f.deleteAcc}</button></li>
          </ul>
        </div>

        <div className="kb-footer-col">
          <h4>{f.col3}</h4>
          <ul>
            <li><button type="button" onClick={() => notify(f.privacy)}>{f.privacy}</button></li>
            <li><button type="button" onClick={() => notify(f.dataRights)}>{f.dataRights}</button></li>
            <li><button type="button" onClick={() => notify(f.terms)}>{f.terms}</button></li>
            <li><button type="button" onClick={() => notify(f.refund)}>{f.refund}</button></li>
            <li><button type="button" onClick={() => notify(f.rules)}>{f.rules}</button></li>
          </ul>
        </div>

        <div className="kb-footer-col">
          <h4>{f.col4}</h4>
          <ul>
            <li>support@khetibazar.in</li>
            <li>+91 93076 79353</li>
            <li><button type="button" onClick={() => notify(f.grievance)}>{f.grievance}</button></li>
          </ul>
        </div>
      </div>

      <div className="kb-footer-bottom">
        <span>&copy; 2026 {f.col1}</span>
        <button
          type="button"
          onClick={() => notify(f.cookie)}
          style={{ background: 'transparent', border: 'none', color: 'rgba(230,242,232,0.8)', fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit' }}
        >
          🔒 {f.cookie}
        </button>
        <span>{f.madeIn}</span>
      </div>
    </footer>
  );
}

