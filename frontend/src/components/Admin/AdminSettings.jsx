export default function AdminSettings() {
  return (
    <div>
      <h1 style={{ margin: '0 0 18px', fontSize: 24, fontWeight: 900, color: '#122e22' }}>Settings</h1>
      <div style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #dfe8dd', display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 480 }}>
        <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14 }}>
          <span>Auto-approve verified farmers</span>
          <input type="checkbox" defaultChecked style={{ accentColor: '#087d28' }} />
        </label>
        <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14 }}>
          <span>Enable mandi rate notifications</span>
          <input type="checkbox" defaultChecked style={{ accentColor: '#087d28' }} />
        </label>
      </div>
    </div>
  );
}

