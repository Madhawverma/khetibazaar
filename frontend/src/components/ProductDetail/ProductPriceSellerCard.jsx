export default function ProductPriceSellerCard({
  categoryLabel,
  title,
  location,
  minOrder,
  priceText,
  unitText,
  isRent,
  isHi,
  sellerName,
  sellerPhone,
  sellerInitials,
  onCall,
}) {
  return (
    <>
      <div>
        <div style={{ fontSize: 12, fontWeight: 800, color: '#087d28', marginBottom: 4 }}>{categoryLabel}</div>
        <h1 style={{ fontSize: 27, fontWeight: 900, color: '#111b12', margin: '0 0 8px', lineHeight: 1.25 }}>{title}</h1>
        <div style={{ fontSize: 13.5, color: '#475949', marginBottom: 6 }}>
          📍 {location} &bull; {isHi ? 'आपसे 12 km • पोस्ट किया आज' : '12 km away • Posted Today'}
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 12.5, color: '#5c6e5e', fontWeight: 600 }}>
          <span>👁 {isHi ? '34 व्यू' : '34 Views'}</span>
          <span>📞 {isHi ? '1 कॉल' : '1 Call'}</span>
          <span>💬 {isHi ? '0 संदेश' : '0 Messages'}</span>
        </div>
      </div>

      <div style={{ background: 'linear-gradient(135deg, #f1faf0 0%, #e5f4e4 100%)', border: '1px solid #c5e1c3', borderRadius: 16, padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <strong style={{ fontSize: 13.5, color: '#1a381d' }}>🏷️ {isHi ? 'भाव' : 'Price'}</strong>
          <span style={{ background: '#fff', color: '#087d28', fontSize: 11.5, fontWeight: 800, padding: '3px 10px', borderRadius: 999, border: '1px solid #b8dbb5' }}>
            ✓ {isHi ? 'मोलभाव हो सकता है' : 'Negotiable'}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#3b573e' }}>{minOrder}</span>
          <strong style={{ fontSize: 26, fontWeight: 900, color: '#075b20' }}>
            {priceText} <span style={{ fontSize: 13, fontWeight: 600, color: '#445e47' }}>{unitText}</span>
          </strong>
        </div>
      </div>

      <div style={{ background: '#fff', border: '1px solid #dce6db', borderRadius: 16, padding: 16, boxShadow: '0 4px 14px rgba(15,45,20,0.04)' }}>
        <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1d2e20', marginBottom: 12 }}>
          {isRent ? (isHi ? 'मालिक से संपर्क करें' : 'Contact Owner') : isHi ? 'बेचने वाले से संपर्क करें' : 'Contact Seller'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 999, background: 'linear-gradient(135deg, #087d28, #075b20)', color: '#fff', fontWeight: 900, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {sellerInitials}
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: 15, color: '#151515' }}>{sellerName}</strong>
              <span style={{ fontSize: 12, color: '#087d28', fontWeight: 700 }}>✓ {isHi ? 'सत्यापित सदस्य' : 'Verified Member'}</span>
            </div>
          </div>
          <span style={{ fontSize: 12.5, fontWeight: 800, color: '#152417', background: '#f2f6f1', padding: '6px 10px', borderRadius: 8 }}>{sellerPhone}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <a href={`tel:${sellerPhone.replace(/\s+/g, '')}`} onClick={onCall} style={{ height: 44, borderRadius: 12, background: '#087d28', color: '#fff', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
            📞 {isHi ? 'कॉल करें' : 'Call'}
          </a>
          <a href={`https://wa.me/${sellerPhone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(isHi ? `नमस्ते, मुझे "${title}" के बारे में जानकारी चाहिए।` : `Hi, I am interested in "${title}".`)}`} target="_blank" rel="noreferrer" style={{ height: 44, borderRadius: 12, background: '#0f7a3d', color: '#fff', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
            💬 WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

