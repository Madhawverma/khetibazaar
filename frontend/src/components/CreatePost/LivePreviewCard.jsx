export default function LivePreviewCard({ form }) {
  return (
    <aside
      style={{
        background: '#ffffff',
        borderRadius: 20,
        border: '1px solid #dfe8dd',
        overflow: 'hidden',
        boxShadow: '0 8px 26px rgba(15,55,22,0.06)',
        position: 'sticky',
        top: 84,
      }}
    >
      <div style={{ padding: '10px 16px', background: '#eaf5e9', color: '#087d28', fontWeight: 800, fontSize: 12.5 }}>
        👁 लाइव प्रीव्यू (ऐसी दिखेगी आपकी पोस्ट)
      </div>
      {form.image ? (
        <img src={form.image} alt={form.title || 'Preview'} style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
      ) : (
        <div style={{ height: 200, background: '#f2f7f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7e6d', fontWeight: 700, fontSize: 13 }}>
          📷 फ़ोटो यहाँ दिखेगी
        </div>
      )}
      <div style={{ padding: 16 }}>
        <span style={{ display: 'inline-block', background: form.listingType === 'rent' ? '#e0e7ff' : '#eaf5e9', color: form.listingType === 'rent' ? '#1e40af' : '#087d28', fontSize: 11.5, fontWeight: 800, padding: '3px 10px', borderRadius: 999, marginBottom: 8 }}>
          {form.listingType === 'rent' ? 'किराए के लिए' : 'बिक्री के लिए'}
        </span>
        <h4 style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 800, color: '#141d15' }}>
          {form.title || 'आपकी पोस्ट का शीर्षक'}
        </h4>
        <div style={{ fontSize: 18, fontWeight: 900, color: '#087d28', marginBottom: 6 }}>
          {form.price ? `₹${form.price}` : '₹—'} <span style={{ fontSize: 12, fontWeight: 600, color: '#556457' }}>{form.unit || '/ क्विंटल'}</span>
        </div>
        <div style={{ fontSize: 12.5, color: '#556457', marginBottom: 8 }}>
          📍 {form.location || 'स्थान चुनें'}
        </div>
        <p style={{ margin: 0, fontSize: 13, color: '#455647', lineHeight: 1.5 }}>
          {form.description || 'यहाँ आपकी पोस्ट का विवरण दिखेगा।'}
        </p>
      </div>
    </aside>
  );
}

