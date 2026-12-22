const ABOUT_STATS = [
  { num: '50,000+', title: 'सक्रिय किसान', desc: 'देश के अलग-अलग जिलों से जुड़े सत्यापित किसान।' },
  { num: '12,000+', title: 'सत्यापित लिस्टिंग', desc: 'अनाज, सब्ज़ियां, फल, बीज, खाद और मशीनरी।' },
  { num: '500+', title: 'शहर व मंडियां', desc: 'दैनिक मंडी भाव और स्थानीय सौदे।' },
  { num: '0%', title: 'बिचौलिया कमीशन', desc: 'किसान और खरीदार के बीच सीधा और पारदर्शी सौदा।' },
];

export default function AboutStats() {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
      {ABOUT_STATS.map((item) => (
        <div key={item.title} style={{ background: '#ffffff', borderRadius: 16, padding: 20, border: '1px solid #e4eae2' }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: '#087d28' }}>{item.num}</div>
          <div style={{ fontSize: 15, fontWeight: 800, margin: '4px 0' }}>{item.title}</div>
          <div style={{ fontSize: 13, color: '#556457', lineHeight: 1.5 }}>{item.desc}</div>
        </div>
      ))}
    </section>
  );
}

