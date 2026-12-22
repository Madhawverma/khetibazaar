export default function ProfileInfo({ profile, setProfile, editing, setEditing, isHi, notify }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 900 }}>{isHi ? 'प्रोफ़ाइल जानकारी' : 'Profile Details'}</h2>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          style={{ background: '#f7e5d8', color: '#4a2109', border: 'none', padding: '8px 16px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' }}
        >
          {editing ? (isHi ? 'बंद करें' : 'Close') : isHi ? '✏️ एडिट करें' : '✏️ Edit'}
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { key: 'name', label: isHi ? 'नाम' : 'Full Name' },
          { key: 'phone', label: isHi ? 'फ़ोन नंबर' : 'Phone' },
          { key: 'email', label: isHi ? 'ईमेल' : 'Email' },
          { key: 'location', label: isHi ? 'शहर / राज्य' : 'Location' },
        ].map((field) => (
          <label key={field.key} style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 13, fontWeight: 700, color: '#4d463e' }}>
            {field.label}
            {editing ? (
              <input
                value={profile[field.key]}
                onChange={(e) => setProfile((p) => ({ ...p, [field.key]: e.target.value }))}
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #d5cbc0', fontFamily: 'inherit', fontSize: 14 }}
              />
            ) : (
              <div style={{ padding: '10px 12px', borderRadius: 10, background: '#f8f5f1', fontSize: 14.5, color: '#141d15' }}>
                {profile[field.key]}
              </div>
            )}
          </label>
        ))}
      </div>
      {editing && (
        <button
          type="button"
          onClick={() => {
            setEditing(false);
            notify(isHi ? 'प्रोफ़ाइल सेव हो गई!' : 'Profile saved!');
          }}
          style={{ marginTop: 16, background: '#087d28', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' }}
        >
          {isHi ? 'बदलाव सेव करें' : 'Save Changes'}
        </button>
      )}
    </div>
  );
}

