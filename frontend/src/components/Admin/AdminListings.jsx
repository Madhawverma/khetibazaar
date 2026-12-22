export default function AdminListings() {
  const listings = [
    { title: 'शरबती गेहूं (ग्रेड A)', seller: 'Mahesh Nagar', price: '₹2,450 / क्विंटल', status: 'Pending' },
    { title: 'महिंद्रा 575 DI ट्रैक्टर', seller: 'Harpreet Singh', price: '₹800 / घंटा', status: 'Approved' },
  ];
  return (
    <div>
      <h1 style={{ margin: '0 0 18px', fontSize: 24, fontWeight: 900, color: '#122e22' }}>Listings Approval</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {listings.map((l) => (
          <div key={l.title} style={{ background: '#fff', borderRadius: 16, padding: '16px 18px', border: '1px solid #dfe8dd', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <strong style={{ fontSize: 15 }}>{l.title}</strong>
              <div style={{ fontSize: 12.5, color: '#64748b' }}>{l.seller} • {l.price}</div>
            </div>
            <span style={{ background: l.status === 'Approved' ? '#eaf5e9' : '#fef3c7', color: l.status === 'Approved' ? '#087d28' : '#b45309', padding: '4px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700 }}>{l.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

