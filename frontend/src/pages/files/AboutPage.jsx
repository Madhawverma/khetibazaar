import heroFarmer from '../../assets/hero-farmer.jpg';
import empoweringFarmers from '../../assets/empowering-farmers.jpg';
import Footer from './Footer.jsx';
import AboutHero from '../../components/About/AboutHero.jsx';
import AboutStats from '../../components/About/AboutStats.jsx';
import AboutMission from '../../components/About/AboutMission.jsx';
import '../style/AboutPage.css';

export default function AboutPage({ onBack, lang = 'hi' }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f5f7f3', color: '#151515', fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif" }}>
      <div style={{ background: '#ffffff', borderBottom: '1px solid #e4eae2', padding: '14px 4%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong style={{ fontSize: 18, color: '#087d28' }}>खेती बाज़ार &mdash; हमारे बारे में</strong>
        <button
          type="button"
          onClick={onBack}
          style={{ padding: '8px 16px', borderRadius: 999, border: 'none', background: '#087d28', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
        >
          &larr; होम पर वापस जाएं
        </button>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px', display: 'grid', gap: 28 }}>
        <AboutHero heroFarmer={heroFarmer} />
        <AboutStats />
        <AboutMission empoweringFarmers={empoweringFarmers} />
      </div>

      <Footer lang={lang} onAbout={() => window.scrollTo({ top: 0, behavior: 'smooth' })} onCategories={onBack} onCreatePost={onBack} />
    </div>
  );
}
