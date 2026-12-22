export default function AdminUsers() {
  const users = [
    { name: 'Madhaw Verma', phone: '+91 87701 52422', city: 'Indore, MP', status: 'Verified' },
    { name: 'Mahesh Nagar', phone: '+91 98765 43210', city: 'Sehore, MP', status: 'Verified' },
    { name: 'Harpreet Singh', phone: '+91 98123 45678', city: 'Ludhiana, PB', status: 'Verified' },
  ];
  return (
    <div>
      <h1 style={{ margin: '0 0 18px', fontSize: 24, fontWeight: 900, color: '#122e22' }}>Users & Farmers</h1>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #dfe8dd', overflow: 'hidden' }}>
        {users.map((u) => (
          <div key={u.phone} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid #edf2ec' }}>
            <div>
              <strong style={{ fontSize: 14.5 }}>{u.name}</strong>
              <div style={{ fontSize: 12.5, color: '#64748b' }}>{u.phone} • {u.city}</div>
            </div>
            <span style={{ background: '#eaf5e9', color: '#087d28', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 700 }}>{u.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

