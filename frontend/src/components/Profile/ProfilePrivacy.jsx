export default function ProfilePrivacy({ isHi, notify }) {
  const items = [
    { label: isHi ? 'खरीदारों को फ़ोन नंबर दिखाएं' : 'Show phone number to buyers', checked: true },
    { label: isHi ? 'WhatsApp संपर्क की अनुमति दें' : 'Allow WhatsApp contact', checked: true },
    { label: isHi ? 'मंडी भाव व ऑफ़र अलर्ट' : 'Mandi rate & offer alerts', checked: true },
  ];
  return (
    <div>
      <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'गोपनीयता और विज्ञापन' : 'Privacy & Ads'}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((item) => (
          <label key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            <span>{item.label}</span>
            <input type="checkbox" defaultChecked={item.checked} onChange={() => notify(isHi ? 'सेटिंग अपडेट हुई' : 'Setting updated')} style={{ width: 18, height: 18, accentColor: '#087d28' }} />
          </label>
        ))}
      </div>
    </div>
  );
}

