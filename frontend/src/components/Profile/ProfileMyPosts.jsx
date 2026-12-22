export default function ProfileMyPosts({ posts, isHi }) {
  return (
    <div>
      <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'मेरी पोस्ट' : 'My Posts'}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {posts.map((p) => (
          <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 14, border: '1px solid #ebe3da', background: '#faf8f5' }}>
            <div>
              <strong style={{ fontSize: 15 }}>{p.title}</strong>
              <div style={{ fontSize: 13, color: '#087d28', fontWeight: 700 }}>{p.price}</div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12.5 }}>
              <span>👁 {p.views}</span>
              <span style={{ background: '#eaf5e9', color: '#087d28', padding: '4px 10px', borderRadius: 999, fontWeight: 700 }}>{p.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

