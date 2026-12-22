export default function MandiRentalsSection({ t, mandiRates, rentals, notify }) {
  return (
    <>
      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.mandiTitle}</h2>
            <p>{t.mandiDesc}</p>
          </div>
        </div>
        <div className="kb-mandi-grid">
          {mandiRates.map((rate) => (
            <div key={rate.crop} className="kb-mandi-card">
              <div className="kb-mandi-top">
                <strong>{rate.crop}</strong>
                <span className={`kb-trend ${rate.up ? 'up' : 'down'}`}>{rate.change}</span>
              </div>
              <div className="kb-mandi-price">
                {rate.price} <span>{rate.unit}</span>
              </div>
              <small>{rate.mandi}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.rentalTitle}</h2>
            <p>{t.rentalDesc}</p>
          </div>
        </div>
        <div className="kb-rental-grid">
          {rentals.map((r) => (
            <article key={r.name} className="kb-rental-card">
              <img src={r.image} alt={r.name} />
              <div className="kb-rental-info">
                <h3>{r.name}</h3>
                <p>{r.location}</p>
                <div className="kb-rental-foot">
                  <strong>{r.rate}</strong>
                  <button type="button" className="kb-promo-btn" onClick={() => notify(r.name)}>
                    {t.bookNow}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

