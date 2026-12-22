export default function ProductDescriptionInfo({ description, details, isHi }) {
  return (
    <>
      <div style={{ background: '#f7faf6', border: '1px solid #e1eae0', borderRadius: 16, padding: '14px 16px' }}>
        <h2 style={{ fontSize: 15, fontWeight: 800, margin: '0 0 8px', color: '#152417' }}>
          📝 {isHi ? 'पोस्ट का विवरण' : 'Description'}
        </h2>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: '#334536' }}>{description}</p>
      </div>

      <div>
        <h2 style={{ fontSize: 15.5, fontWeight: 800, margin: '0 0 10px', color: '#152417' }}>
          📄 {isHi ? 'जानकारी देखें' : 'Details'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 10 }}>
          {details.map((info) => (
            <div key={info.label} style={{ background: '#f7faf6', border: '1px solid #e1eae0', borderRadius: 12, padding: '10px 12px' }}>
              <div style={{ fontSize: 11.5, color: '#617163', marginBottom: 2 }}>{info.label}</div>
              <strong style={{ fontSize: 13.5, color: '#141d15' }}>{info.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

