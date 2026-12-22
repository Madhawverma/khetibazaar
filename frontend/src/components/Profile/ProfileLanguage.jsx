export default function ProfileLanguage({ languages, lang, onLangChange, isHi, notify }) {
  return (
    <div>
      <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'भाषा चुनें' : 'Select Language'}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
        {languages.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => {
              onLangChange?.(l.code);
              notify(`🌐 ${l.label}`);
            }}
            style={{
              padding: '12px 16px',
              borderRadius: 12,
              border: lang === l.code ? '2px solid #087d28' : '1px solid #d9d0c6',
              background: lang === l.code ? '#eaf5e9' : '#ffffff',
              fontWeight: 800,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            🌐 {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}

