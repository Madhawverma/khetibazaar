export default function ProfileSavedPosts({ posts, isHi }) {
  return (
    <div>
      <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'सेव की हुई पोस्ट' : 'Saved Posts'}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {posts.map((p) => (
          <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 14, border: '1px solid #ebe3da', background: '#faf8f5' }}>
            <div>
              <strong style={{ fontSize: 15 }}>{p.title}</strong>
              <div style={{ fontSize: 12.5, color: '#556457' }}>📍 {p.location}</div>
            </div>
            <strong style={{ color: '#087d28', fontSize: 14 }}>{p.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

