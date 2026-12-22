export default function CategoryHeader({
  activeCatTitle,
  activeSubcat,
  categories,
  currentCategory,
  getSubIcon,
  onSelectCategory,
  onSelectSubcategory,
  onWheel,
  onBack,
}) {
  return (
    <>
      <div className="kb-catpage-header">
        <div className="kb-cp-breadcrumb">
          <button type="button" onClick={onBack}>होम</button>
          <span>&gt;</span>
          <span>श्रेणियां</span>
          <span>&gt;</span>
          <span>{activeCatTitle}</span>
          {activeSubcat && (
            <>
              <span>&gt;</span>
              <strong>{activeSubcat}</strong>
            </>
          )}
        </div>
        {onBack && (
          <button type="button" className="kb-filter-apply" style={{ width: 'auto', padding: '8px 16px' }} onClick={onBack}>
            &larr; होम पर वापस जाएं
          </button>
        )}
      </div>

      {categories.length > 0 && (
        <div className="kb-cp-cats-bar">
          <div className="kb-cp-cat-tabs" onWheel={onWheel}>
            <button
              type="button"
              className={`kb-cp-cat-tab ${activeCatTitle === 'All Categories' ? 'active' : ''}`}
              onClick={() => onSelectCategory('All Categories')}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.title}
                type="button"
                className={`kb-cp-cat-tab ${activeCatTitle === cat.title ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat.title)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentCategory?.subcategories?.length > 0 && (
        <div className="kb-cp-subcat-wrap">
          <div className="kb-cp-subcat-row" onWheel={onWheel}>
            <button
              type="button"
              className={`kb-cp-sub-pill ${activeSubcat === '' ? 'active' : ''}`}
              onClick={() => onSelectSubcategory('')}
            >
              <span>✨</span> All {activeCatTitle}
            </button>
            {currentCategory.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                className={`kb-cp-sub-pill ${activeSubcat === sub ? 'active' : ''}`}
                onClick={() => onSelectSubcategory(sub)}
              >
                <span>{getSubIcon(sub)}</span> {sub}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

