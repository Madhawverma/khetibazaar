export default function ProfileNotifications({ isHi }) {
  const items = [
    { title: isHi ? 'आपकी पोस्ट मंजूर हुई' : 'Your post is live', desc: isHi ? 'शरबती गेहूं (ग्रेड A) अब सभी को दिख रही है।' : 'Sharbati Wheat (Grade A) is now visible to buyers.', time: isHi ? '2 घंटे पहले' : '2h ago' },
    { title: isHi ? 'नया मंडी भाव अलर्ट' : 'New Mandi Rate Alert', desc: isHi ? 'इंदौर मंडी में गेहूं +2.4% बढ़ा है।' : 'Wheat rose +2.4% in Indore mandi today.', time: isHi ? 'आज सुबह' : 'Today' },
    { title: isHi ? 'वॉलेट बोनस मिला' : 'Wallet Bonus Added', desc: isHi ? 'आपने 50 पॉइंट कमाए हैं।' : 'You earned 50 reward points.', time: isHi ? 'कल' : 'Yesterday' },
  ];
  return (
    <div>
      <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'सूचनाएं' : 'Notifications'}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((n) => (
          <div key={n.title} style={{ padding: '12px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5', display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <div>
              <strong style={{ fontSize: 14.5 }}>{n.title}</strong>
              <div style={{ fontSize: 13, color: '#556457' }}>{n.desc}</div>
            </div>
            <span style={{ fontSize: 12, color: '#7a7066', fontWeight: 600 }}>{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

