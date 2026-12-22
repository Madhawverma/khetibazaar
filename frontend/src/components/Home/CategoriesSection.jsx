export default function CategoriesSection({
  t,
  categories,
  catGridRef,
  listings,
  onOpenCategory,
  onSelectListing,
}) {
  return (
    <>
      <section className="kb-categories-section" id="categories">
        <div className="kb-categories-layout">
          <div className="kb-cat-intro">
            <h2>
              {t.catIntroTitle1}
              <br />
              {t.catIntroTitle2}
            </h2>
            <p>{t.catIntroDesc}</p>
            <button
              className="kb-cat-intro-btn"
              type="button"
              onClick={() => onOpenCategory({ title: 'Vegetables & Fruits' })}
            >
              {t.catIntroBtn} <span>&rarr;</span>
            </button>
          </div>

          <div className="kb-cat-grid" ref={catGridRef}>
            {categories.map((cat) => (
              <button
                key={cat.title}
                type="button"
                className="kb-cat-card"
                onClick={() => onOpenCategory({ title: cat.title })}
              >
                <img src={cat.image} alt={cat.title} />
                <span className="kb-cat-overlay">
                  <span className="kb-cat-label">{cat.title}</span>
                  <span className="kb-cat-arrow">&rarr;</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.trendingTitle}</h2>
            <p>{t.trendingDesc}</p>
          </div>
          <button
            type="button"
            className="kb-cat-intro-btn"
            onClick={() => onOpenCategory({ title: 'All Categories' })}
          >
            {t.trendingBtn} <span>&rarr;</span>
          </button>
        </div>
        <div className="kb-listings-grid">
          {listings.map((item) => (
            <article
              key={item.title}
              className="kb-listing-card"
              onClick={() => onSelectListing(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="kb-listing-media">
                <img src={item.image} alt={item.title} />
                <span className="kb-verified-pill">✓ {item.badge}</span>
              </div>
              <div className="kb-listing-body">
                <h3>{item.title}</h3>
                <div className="kb-listing-price">{item.price}</div>
                <div className="kb-listing-loc">{item.location}</div>
                <button
                  type="button"
                  className="kb-outline-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectListing(item);
                  }}
                >
                  {item.action}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

