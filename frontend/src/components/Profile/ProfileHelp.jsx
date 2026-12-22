export default function ProfileHelp({ isHi }) {
  const faqs = [
    { q: isHi ? 'नई पोस्ट कैसे डालें?' : 'How to create a post?', a: isHi ? 'ऊपर "+ पोस्ट बनाएं" बटन पर क्लिक करके फोटो, दाम और स्थान भरें।' : 'Click "+ Create Post" at the top and add photos, price, and location.' },
    { q: isHi ? 'सुरक्षित सौदा कैसे करें?' : 'How to trade safely?', a: isHi ? 'पैसे देने से पहले माल या मशीनरी की अच्छी तरह जांच जरूर करें।' : 'Always inspect produce or machinery before making any payment.' },
  ];
  return (
    <div>
      <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'मदद केंद्र' : 'Help Center'}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
        {faqs.map((faq) => (
          <div key={faq.q} style={{ padding: '14px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5' }}>
            <strong style={{ display: 'block', fontSize: 14.5, marginBottom: 4 }}>{faq.q}</strong>
            <span style={{ fontSize: 13.5, color: '#4d5d4f' }}>{faq.a}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <a href="tel:+919307679353" style={{ background: '#087d28', color: '#fff', padding: '10px 18px', borderRadius: 10, textDecoration: 'none', fontWeight: 800, fontSize: 13.5 }}>📞 +91 93076 79353</a>
        <a href="mailto:support@khetibazar.in" style={{ background: '#eaf5e9', color: '#087d28', padding: '10px 18px', borderRadius: 10, textDecoration: 'none', fontWeight: 800, fontSize: 13.5 }}>✉️ support@khetibazar.in</a>
      </div>
    </div>
  );
}

