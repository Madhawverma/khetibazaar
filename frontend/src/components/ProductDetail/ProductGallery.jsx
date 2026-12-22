export default function ProductGallery({ product, title, isRent, isHi, onFullScreen }) {
  return (
    <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden', background: '#eaf5e9', border: '1px solid #e2ebe1' }}>
      <img src={product.image} alt={title} style={{ width: '100%', height: 370, objectFit: 'cover', display: 'block' }} />
      <button
        type="button"
        onClick={onFullScreen}
        style={{
          position: 'absolute',
          top: 12,
          right: 12,
          background: 'rgba(255,255,255,0.94)',
          border: '1px solid #d5e0d4',
          borderRadius: 999,
          padding: '6px 12px',
          fontSize: 12,
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'inherit',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}
      >
        ⛶ {isHi ? 'पूरी स्क्रीन पर खोलें' : 'Fullscreen'}
      </button>
      <span
        style={{
          position: 'absolute',
          bottom: 12,
          left: 12,
          background: isRent ? '#1d4ed8' : '#087d28',
          color: '#ffffff',
          fontSize: 12.5,
          fontWeight: 800,
          padding: '6px 13px',
          borderRadius: 999,
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
        }}
      >
        {isRent ? (isHi ? '🚜 किराये पर' : '🚜 For Rent') : isHi ? '🏷️ बिक्री के लिए' : '🏷️ For Sale'}
      </span>
    </div>
  );
}

