export default function ProfileBlocked({ isHi }) {
  return (
    <div>
      <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'ब्लॉक किए गए लोग' : 'Blocked Users'}</h2>
      <p style={{ color: '#5b534b', fontSize: 14, background: '#faf8f5', padding: 18, borderRadius: 14, border: '1px solid #ebe3da' }}>
        {isHi ? 'अभी आपने किसी भी उपयोगकर्ता को ब्लॉक नहीं किया है।' : 'You have not blocked any users yet.'}
      </p>
    </div>
  );
}

