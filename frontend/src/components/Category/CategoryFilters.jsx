export default function CategoryFilters({
  listingType,
  setListingType,
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  onReset,
}) {
  return (
    <aside className="kb-filters-card">
      <div className="kb-filters-head">Filters</div>
      <div className="kb-filters-body">
        <div className="kb-filter-group">
          <h4>Listing Type</h4>
          {[
            { id: 'all', label: 'All (Buy & Rent)' },
            { id: 'buy', label: 'Buy (Bulk / Own)' },
            { id: 'rent', label: 'Rent (Hourly / Lease)' },
          ].map((opt) => (
            <label key={opt.id} className="kb-filter-opt">
              <input
                type="radio"
                name="listingType"
                checked={listingType === opt.id}
                onChange={() => setListingType(opt.id)}
              />
              {opt.label}
            </label>
          ))}
        </div>

        <div className="kb-filter-group">
          <h4>Price Range (₹ / quintal)</h4>
          {[
            { id: 'all', label: 'All Prices' },
            { id: 'under1500', label: 'Under ₹1,500' },
            { id: '1500to3000', label: '₹1,500 – ₹3,000' },
            { id: '3000plus', label: '₹3,000+' },
          ].map((opt) => (
            <label key={opt.id} className="kb-filter-opt">
              <input
                type="radio"
                name="price"
                checked={priceRange === opt.id}
                onChange={() => setPriceRange(opt.id)}
              />
              {opt.label}
            </label>
          ))}
        </div>

        <div className="kb-filter-group">
          <h4>Seller Rating</h4>
          {[
            { id: 'all', label: 'All Ratings' },
            { id: '4.5', label: '★ 4.5 & above' },
            { id: '4.0', label: '★ 4.0 & above' },
            { id: '3.5', label: '★ 3.5 & above' },
          ].map((opt) => (
            <label key={opt.id} className="kb-filter-opt">
              <input
                type="radio"
                name="rating"
                checked={minRating === opt.id}
                onChange={() => setMinRating(opt.id)}
              />
              {opt.label}
            </label>
          ))}
        </div>

        <button type="button" className="kb-filter-apply" onClick={onReset}>
          Reset Filters
        </button>
      </div>
    </aside>
  );
}

