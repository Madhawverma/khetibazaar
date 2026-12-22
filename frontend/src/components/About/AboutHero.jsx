export default function AboutHero({ heroFarmer }) {
  return (
    <section
      style={{
        background: '#ffffff',
        borderRadius: 20,
        padding: 28,
        border: '1px solid #e4eae2',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 24,
        alignItems: 'center',
      }}
    >
      <div>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: '#0e3814', marginBottom: 12 }}>
          भारत के किसानों का अपना डिजिटल बाज़ार
        </h1>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: '#3b4d3e', marginBottom: 14 }}>
          <strong>खेती बाज़ार</strong> एक ऐसा मंच है जो भारत भर के किसानों, थोक खरीदारों और कृषि मशीनरी मालिकों को बिना किसी बिचौलिए के सीधे जोड़ता है। हमारा उद्देश्य किसानों को उनकी उपज का सही दाम और खरीदारों को सीधी व भरोसेमंद गुणवत्ता दिलाना है।
        </p>
        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#4c5f4f' }}>
          खरीदें &bull; बेचें &bull; किराए पर लें &bull; आगे बढ़ें &mdash; सब कुछ एक ही आसान और सुरक्षित प्लेटफॉर्म पर।
        </p>
      </div>
      <img
        src={heroFarmer}
        alt="भारतीय किसान हरे गेहूं के खेत में"
        style={{ width: '100%', height: 280, objectFit: 'cover', borderRadius: 16 }}
      />
    </section>
  );
}

