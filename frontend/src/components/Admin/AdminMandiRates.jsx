export default function AdminMandiRates() {
  const rates = [
    { crop: 'गेहूं (शरबती)', mandi: 'इंदौर, MP', price: '₹2,420 / क्विंटल' },
    { crop: 'बासमती चावल', mandi: 'करनाल, HR', price: '₹3,980 / क्विंटल' },
    { crop: 'सरसों', mandi: 'अलवर, RJ', price: '₹5,450 / क्विंटल' },
  ];
  return (
    <div>
      <h1 style={{ margin: '0 0 18px', fontSize: 24, fontWeight: 900, color: '#122e22' }}>Mandi Rates</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {rates.map((r) => (
          <div key={r.crop} style={{ background: '#fff', borderRadius: 16, padding: 18, border: '1px solid #dfe8dd' }}>
            <strong style={{ fontSize: 15 }}>{r.crop}</strong>
            <div style={{ fontSize: 20, fontWeight: 900, color: '#087d28', margin: '6px 0' }}>{r.price}</div>
            <div style={{ fontSize: 12.5, color: '#64748b' }}>{r.mandi}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

