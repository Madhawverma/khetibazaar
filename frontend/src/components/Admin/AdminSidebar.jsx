export default function AdminSidebar({ active, onSelect, onLogout }) {
  const items = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'users', icon: '👥', label: 'Users & Farmers' },
    { id: 'listings', icon: '📦', label: 'Listings Approval' },
    { id: 'mandi', icon: '📈', label: 'Mandi Rates' },
    { id: 'reports', icon: '🚩', label: 'Reports' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <aside
      style={{
        width: 240,
        background: '#122e22',
        color: '#e6f2e8',
        minHeight: '100vh',
        padding: '20px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}
    >
      <div>
        <div style={{ padding: '4px 10px 20px', borderBottom: '1px solid rgba(255,255,255,0.12)', marginBottom: 14 }}>
          <strong style={{ fontSize: 18, color: '#f4d58d' }}>खेती बाज़ार</strong>
          <div style={{ fontSize: 11.5, color: 'rgba(230,242,232,0.75)' }}>Admin Panel</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {items.map((item) => {
            const isAct = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: 'none',
                  background: isAct ? '#2d6a4f' : 'transparent',
                  color: isAct ? '#ffffff' : 'rgba(230,242,232,0.85)',
                  fontSize: 13.5,
                  fontWeight: isAct ? 800 : 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          width: '100%',
          padding: '10px 14px',
          borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.15)',
          background: 'rgba(255,255,255,0.06)',
          color: '#fecaca',
          fontWeight: 700,
          fontSize: 13.5,
          cursor: 'pointer',
          fontFamily: 'inherit',
        }}
      >
        <span>↪</span>
        <span>Logout</span>
      </button>
    </aside>
  );
}

