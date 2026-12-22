export default function AdminDashboard() {
  const stats = [
    { label: 'Total Farmers', value: '50,420' },
    { label: 'Active Listings', value: '12,180' },
    { label: 'Pending Approvals', value: '34' },
    { label: 'Open Reports', value: '5' },
  ];
  return (
    <div>
      <h1 style={{ margin: '0 0 18px', fontSize: 24, fontWeight: 900, color: '#122e22' }}>Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #dfe8dd' }}>
            <div style={{ fontSize: 12.5, color: '#64748b', fontWeight: 600 }}>{s.label}</div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#087d28', marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

