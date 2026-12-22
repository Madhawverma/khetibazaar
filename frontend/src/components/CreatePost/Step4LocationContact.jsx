export default function Step4LocationContact({ form, setForm }) {
  const inputStyle = { padding: '11px 14px', borderRadius: 12, border: '1px solid #cddacd', fontFamily: 'inherit', fontSize: 14, width: '100%', boxSizing: 'border-box' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>4. स्थान और संपर्क</h3>
      <input style={inputStyle} value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} placeholder="शहर / जिला, राज्य (जैसे: सीहोर, मध्य प्रदेश)" />
      <input style={inputStyle} value={form.seller} onChange={(e) => setForm((f) => ({ ...f, seller: e.target.value }))} placeholder="आपका नाम" />
      <input style={inputStyle} value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="मोबाइल नंबर (+91 ...)" />
    </div>
  );
}

