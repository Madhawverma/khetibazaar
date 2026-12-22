import { useState } from 'react';

export default function AdminLogin({ onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(155deg, #122e22 0%, #1b4332 50%, #2d6a4f 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onLogin?.({ email });
        }}
        style={{
          background: '#ffffff',
          borderRadius: 24,
          padding: 32,
          width: '100%',
          maxWidth: 400,
          boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div>
          <strong style={{ fontSize: 22, color: '#122e22' }}>Admin Login</strong>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b' }}>खेती बाज़ार प्रबंधन पैनल</p>
        </div>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@khetibazar.in"
          style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid #d5e0d4', fontSize: 14, outline: 'none' }}
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid #d5e0d4', fontSize: 14, outline: 'none' }}
        />
        <button
          type="submit"
          style={{ padding: 13, borderRadius: 12, border: 'none', background: '#1b4332', color: '#fff', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}
        >
          Sign In to Admin Panel →
        </button>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            style={{ background: 'none', border: 'none', color: '#2d6a4f', fontWeight: 700, cursor: 'pointer', fontSize: 13 }}
          >
            ← Back to Website
          </button>
        )}
      </form>
    </div>
  );
}

