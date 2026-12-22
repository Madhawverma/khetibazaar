export default function ProfileWallet({ points, isHi }) {
  return (
    <div>
      <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'वॉलेट' : 'Wallet'}</h2>
      <div style={{ background: '#eaf5e9', border: '1px solid #cbe4c9', borderRadius: 16, padding: 24, textAlign: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#2f5d34' }}>{isHi ? 'उपलब्ध बैलेंस' : 'Available Balance'}</div>
        <div style={{ fontSize: 36, fontWeight: 900, color: '#087d28', marginTop: 6 }}>{points} {isHi ? 'पॉइंट' : 'Points'}</div>
      </div>
    </div>
  );
}

