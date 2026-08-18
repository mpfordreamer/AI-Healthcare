import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, AlertTriangle, CheckCircle, TrendingDown, ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, i18n } = useTranslation();

  const handleCobaGratis = () => {
    if (user) {
      navigate('/options');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="landing-navbar">
        <div className="landing-logo">
          <img src="/logo-black.webp" alt="Ternak Automation Logo" style={{ height: '32px' }} />
          <h2>AI Healthcare Automation</h2>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'id' : 'en')}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '0.4rem 0.8rem',
              fontWeight: 600,
              fontSize: '0.875rem',
              color: 'var(--text-main)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease'
            }}
          >
            {i18n.language === 'en' ? 'EN' : 'ID'}
          </button>
          <button className="btn-primary" onClick={handleCobaGratis}>
            {t('landing.nav.tryFree')}
          </button>
        </div>
      </nav>

      <main className="landing-content-wrapper">
        {/* Figure/Ground: Hero Section pops out with dark gradient */}
        <section className="hero-section text-center">
          <div className="hero-content">
            <h1>{t('landing.hero.title')}</h1>
            <p className="subtitle">
              {t('landing.hero.subtitle')}
            </p>
            {/* <div className="hero-shapes">
              <div className="css-shape shape-circle"></div>
              <div className="css-shape shape-square"></div>
              <div className="css-shape shape-pill"></div>
            </div> */}
          </div>
          {/* Continuity: Wave divider leading down */}
          <div className="wave-divider">
            <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="shape-fill"></path>
            </svg>
          </div>
        </section>

        <div className="main-container">
          {/* Proximity & Symmetry: Challenges Grid */}
          <div className="challenges-container">
            <div className="challenges-grid">
              {/* Problem Card (Red accents) */}
              <section className="pas-card problem-card">
                <div className="pas-icon-wrapper red-icon" style={{ backgroundColor: 'transparent' }}>
                  <img src="/administrative.svg" alt="Administrative Burden" style={{ width: '70px', height: '70px' }} />
                </div>
                <h2>{t('landing.problem.card1.title')}</h2>
                <p>{t('landing.problem.card1.desc')}</p>
                <div className="card-decoration red-decoration"></div>
              </section>

              {/* Agitation Card (Red accents) */}
              <section className="pas-card agitation-card">
                <div className="pas-icon-wrapper red-icon" style={{ backgroundColor: 'transparent' }}>
                  <img src="/pending.svg" alt="Pending Risk" style={{ width: '60px', height: '60px' }} />
                </div>
                <h2>{t('landing.problem.card2.title')}</h2>
                <p dangerouslySetInnerHTML={{ __html: t('landing.problem.card2.desc').replace('(pending)', '<strong>(pending)</strong>') }}></p>
                <div className="card-decoration red-decoration"></div>
              </section>
            </div>

            {/* Continuity arrow connecting Problem to Solution */}
            <div className="continuity-arrow">
              <ArrowDown size={32} color="var(--primary-color)" />
            </div>
          </div>

          {/* Solution Section (Figure breaking the Similarity of the red cards) */}
          <section className="solution-section">
            <div className="solution-header text-center">
              <div className="pas-icon-wrapper green-icon" style={{ margin: '0 auto 1rem' }}>
                <CheckCircle size={40} />
              </div>
              <h2>{t('landing.solution.title')}</h2>
              <p>{t('landing.solution.subtitle')}</p>
            </div>

            <div className="solution-grid">
              <div className="solution-item">
                <div className="solution-indicator">1</div>
                <div>
                  <strong>{t('landing.solution.point1.title')}</strong>
                  <p>{t('landing.solution.point1.desc')}</p>
                </div>
              </div>
              <div className="solution-item">
                <div className="solution-indicator">2</div>
                <div>
                  <strong>{t('landing.solution.point2.title')}</strong>
                  <p>{t('landing.solution.point2.desc')}</p>
                </div>
              </div>
              <div className="solution-item">
                <div className="solution-indicator">3</div>
                <div>
                  <strong>{t('landing.solution.point3.title')}</strong>
                  <p>{t('landing.solution.point3.desc')}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="cta-section text-center">
            <div className="cta-content">
              <h2>{t('landing.cta.title')}</h2>
              <p>{t('landing.cta.subtitle')}</p>
              <button className="btn-primary btn-large cta-btn-inverted" onClick={handleCobaGratis}>
                {t('landing.cta.button')}
              </button>
            </div>
            <div className="cta-shapes">
              <div className="css-shape shape-circle-small"></div>
              <div className="css-shape shape-circle-large"></div>
            </div>
          </section>
        </div>
      </main>

      <footer className="landing-footer">
        <p>{t('landing.footer.copyright')}</p>
      </footer>
    </div>
  );
};

export default Landing;
