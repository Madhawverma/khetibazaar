export default function AboutMission({ empoweringFarmers }) {
  return (
    <section
      style={{
        background: '#eaf5e9',
        borderRadius: 20,
        padding: 24,
        border: '1px solid #cbe4c9',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 20,
        alignItems: 'center',
      }}
    >
      <img
        src={empoweringFarmers}
        alt="भारतीय किसान मोबाइल तकनीक का उपयोग करते हुए"
        style={{ width: '100%', height: 220, objectFit: 'cover', objectPosition: 'center top', borderRadius: 14 }}
      />
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: '#0e3814', marginBottom: 8 }}>हमारा मिशन</h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#2b472e' }}>
          हर भारतीय किसान तक आधुनिक बाज़ार, सही मंडी जानकारी, और किफ़ायती कृषि मशीनरी पहुंचाकर उनकी आय को दोगुना करने में सहयोग देना।
        </p>
      </div>
    </section>
  );
}

