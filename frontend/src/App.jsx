import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Home from './pages/files/Home.jsx';
import AboutPage from './pages/files/AboutPage.jsx';
import CategoryPage from './pages/files/CategoryPage.jsx';
import CreatePostPage from './pages/files/CreatePostPage.jsx';
import LoginPage from './pages/files/LoginPage.jsx';
import ProductDetailPage from './pages/files/ProductDetailPage.jsx';
import ProfilePage from './pages/files/ProfilePage.jsx';
import AdminPage from './pages/files/AdminPage.jsx';

function RouteWrapper({ Component, ...props }) {
  const navigate = useNavigate();
  return (
    <Component
      {...props}
      onBack={() => navigate('/')}
      onCreatePost={() => navigate('/create-post')}
      onLogout={() => navigate('/login')}
      onSuccess={() => navigate('/')}
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<RouteWrapper Component={AboutPage} />} />
        <Route path="/login" element={<RouteWrapper Component={LoginPage} />} />
        <Route path="/profile" element={<RouteWrapper Component={ProfilePage} />} />
        <Route path="/categories" element={<RouteWrapper Component={CategoryPage} />} />
        <Route path="/create-post" element={<RouteWrapper Component={CreatePostPage} />} />
        <Route path="/product/:id" element={<RouteWrapper Component={ProductDetailPage} />} />
        <Route path="/admin" element={<RouteWrapper Component={AdminPage} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
