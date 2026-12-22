export default function Step1Category({ categories, form, setForm }) {
  const currentCat = categories.find((c) => c.title === form.category);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>1. श्रेणी और प्रकार चुनें</h3>
      <div style={{ display: 'flex', gap: 10 }}>
        {['sale', 'rent'].map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setForm((f) => ({ ...f, listingType: type }))}
            style={{
              flex: 1,
              padding: 12,
              borderRadius: 12,
              border: form.listingType === type ? '2px solid #087d28' : '1px solid #d5e0d4',
              background: form.listingType === type ? '#eaf5e9' : '#fff',
              fontWeight: 800,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {type === 'sale' ? '🏷️ बिक्री के लिए' : '🚜 किराए के लिए'}
          </button>
        ))}
      </div>
      <select
        value={form.category}
        onChange={(e) => setForm((f) => ({ ...f, category: e.target.value, subcategory: '' }))}
        style={{ padding: '11px 14px', borderRadius: 12, border: '1px solid #cddacd', fontFamily: 'inherit', fontSize: 14 }}
      >
        <option value="">श्रेणी चुनें</option>
        {categories.map((c) => (
          <option key={c.title} value={c.title}>{c.title}</option>
        ))}
      </select>
      {currentCat?.subcategories?.length > 0 && (
        <select
          value={form.subcategory}
          onChange={(e) => setForm((f) => ({ ...f, subcategory: e.target.value }))}
          style={{ padding: '11px 14px', borderRadius: 12, border: '1px solid #cddacd', fontFamily: 'inherit', fontSize: 14 }}
        >
          <option value="">उप-श्रेणी चुनें</option>
          {currentCat.subcategories.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      )}
    </div>
  );
}

