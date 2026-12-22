import { useState } from 'react';
import AdminLogin from './AdminLogin.jsx';
import AdminSidebar from '../../components/Admin/AdminSidebar.jsx';
import AdminDashboard from '../../components/Admin/AdminDashboard.jsx';
import AdminUsers from '../../components/Admin/AdminUsers.jsx';
import AdminListings from '../../components/Admin/AdminListings.jsx';
import AdminMandiRates from '../../components/Admin/AdminMandiRates.jsx';
import AdminReports from '../../components/Admin/AdminReports.jsx';
import AdminSettings from '../../components/Admin/AdminSettings.jsx';

export default function AdminPage({ onBack }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState('dashboard');

  if (!loggedIn) {
    return <AdminLogin onLogin={() => setLoggedIn(true)} onBack={onBack} />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f3f7f2', fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif" }}>
      <AdminSidebar active={active} onSelect={setActive} onLogout={() => setLoggedIn(false)} />
      <main style={{ flex: 1, padding: 28 }}>
        {active === 'dashboard' && <AdminDashboard />}
        {active === 'users' && <AdminUsers />}
        {active === 'listings' && <AdminListings />}
        {active === 'mandi' && <AdminMandiRates />}
        {active === 'reports' && <AdminReports />}
        {active === 'settings' && <AdminSettings />}
      </main>
    </div>
  );
}
