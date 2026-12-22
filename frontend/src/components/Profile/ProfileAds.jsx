export default function ProfileAds({ isHi, notify }) {
  const plans = [
    { title: isHi ? 'बेसिक बूस्ट (7 दिन)' : 'Basic Boost (7 Days)', price: '₹99', desc: isHi ? 'आपकी पोस्ट को 3x ज़्यादा किसान देखेंगे' : 'Get 3x more views from farmers' },
    { title: isHi ? 'प्रीमियम टॉप लिस्टिंग (30 दिन)' : 'Premium Top Listing (30 Days)', price: '₹299', desc: isHi ? 'कैटेगरी में सबसे ऊपर दिखेगी' : 'Appear at the top of your category' },
  ];
  return (
    <div>
      <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'मेरे विज्ञापन' : 'My Ads'}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {plans.map((plan) => (
          <div key={plan.title} style={{ padding: 18, borderRadius: 16, border: '1px solid #e7ddd1', background: '#faf8f5' }}>
            <strong style={{ fontSize: 15.5 }}>{plan.title}</strong>
            <div style={{ fontSize: 24, fontWeight: 900, color: '#087d28', margin: '8px 0' }}>{plan.price}</div>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#556457' }}>{plan.desc}</p>
            <button type="button" onClick={() => notify(isHi ? 'विज्ञापन अनुरोध भेजा गया!' : 'Ad request sent!')} style={{ background: '#087d28', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
              {isHi ? 'चुनें' : 'Select'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

