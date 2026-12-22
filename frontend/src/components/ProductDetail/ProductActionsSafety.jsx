export default function ProductActionsSafety({ saved, isHi, onToggleSave, onShare, onReport, onBlock }) {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button
          type="button"
          onClick={onToggleSave}
          style={{
            padding: '10px 14px',
            borderRadius: 12,
            border: '1px solid #c5dfc2',
            background: saved ? '#eaf5e9' : '#ffffff',
            color: '#087d28',
            fontWeight: 800,
            fontSize: 13.5,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          {saved ? (isHi ? '♥ सेव हो गया' : '♥ Saved') : isHi ? '♡ सेव करें' : '♡ Save'}
        </button>
        <button
          type="button"
          onClick={onShare}
          style={{
            padding: '10px 14px',
            borderRadius: 12,
            border: '1px solid #d5e0d4',
            background: '#ffffff',
            color: '#222222',
            fontWeight: 700,
            fontSize: 13.5,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          ↗ {isHi ? 'शेयर करें' : 'Share'}
        </button>
      </div>

      <div style={{ background: '#eef5fc', border: '1px solid #d1e2f4', borderRadius: 12, padding: '11px 14px', fontSize: 12.5, color: '#1b3550', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span><strong>🛡️ {isHi ? 'पैसे देने से पहले माल जांचें।' : 'Inspect goods before paying.'}</strong></span>
        <span style={{ fontWeight: 700, color: '#087d28', whiteSpace: 'nowrap' }}>{isHi ? 'नियम पढ़ें' : 'Safety Tips'} &rsaquo;</span>
      </div>

      <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#617163' }}>
        <button type="button" onClick={onReport} style={{ background: 'none', border: 'none', color: '#617163', cursor: 'pointer', fontFamily: 'inherit' }}>
          🚩 {isHi ? 'शिकायत करें' : 'Report'}
        </button>
        <button type="button" onClick={onBlock} style={{ background: 'none', border: 'none', color: '#617163', cursor: 'pointer', fontFamily: 'inherit' }}>
          ⊘ {isHi ? 'ब्लॉक करें' : 'Block'}
        </button>
      </div>
    </>
  );
}

