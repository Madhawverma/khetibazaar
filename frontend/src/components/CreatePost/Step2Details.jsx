export default function Step2Details({ form, setForm }) {
  const inputStyle = { padding: '11px 14px', borderRadius: 12, border: '1px solid #cddacd', fontFamily: 'inherit', fontSize: 14, width: '100%', boxSizing: 'border-box' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>2. उत्पाद की जानकारी</h3>
      <input style={inputStyle} value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="शीर्षक (जैसे: शरबती गेहूं ग्रेड A)" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <input style={inputStyle} value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} placeholder="दाम (जैसे: 2450)" />
        <input style={inputStyle} value={form.unit} onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))} placeholder="इकाई (जैसे: / क्विंटल)" />
      </div>
      <textarea rows={4} style={inputStyle} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="उपज या मशीनरी के बारे में विस्तार से लिखें..." />
    </div>
  );
}

