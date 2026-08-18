import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, FileCheck, Stethoscope, Activity, BookOpen, Settings, HelpCircle, LogOut, MessageCircle, ArrowLeft, User, ChevronDown, FileText, Menu, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout = () => {

  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const mainFeatures = ['/app/pengecekan-dokumen', '/app/asisten-medis', '/app/pengingat-whatsapp'];

  React.useEffect(() => {
    if (location.pathname.startsWith('/app/asisten-medis')) {
      localStorage.setItem('activeFeature', '/app/asisten-medis');
    } else if (mainFeatures.includes(location.pathname)) {
      localStorage.setItem('activeFeature', location.pathname);
    }
  }, [location.pathname]);


  const activeFeature = localStorage.getItem('activeFeature') || '/app/pengecekan-dokumen';

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? '' : 'sidebar-closed'}`}>
        <div className="sidebar-header">
          <img src="/logo-black.webp" alt="Ternak Automation Logo" style={{ height: '28px' }} />
          <h2>AI Healthcare Automation</h2>
        </div>

        <nav className="sidebar-nav">
          <button
            onClick={() => navigate('/options')}
            className="nav-link"
            style={{ marginBottom: '1rem', background: '#f8fafc', border: '1px solid #e2e8f0', cursor: 'pointer', textAlign: 'left', width: '100%', color: 'var(--text-color)' }}
          >
            <ArrowLeft size={20} />
            {t('layout.back')}
          </button>

          {activeFeature === '/app/pengecekan-dokumen' && (
            <NavLink to="/app/pengecekan-dokumen" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <FileCheck size={20} />
              {t('layout.nav.bpjs')}
            </NavLink>
          )}

          {(activeFeature === '/app/asisten-medis' || location.pathname.startsWith('/app/asisten-medis')) && (
            <>
              <NavLink to="/app/asisten-medis" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Stethoscope size={20} />
                {t('layout.nav.scribe')}
              </NavLink>
              <NavLink to="/app/asisten-medis/riwayat" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <FileText size={20} />
                {t('layout.nav.scribeHistory')}
              </NavLink>
            </>
          )}


          {activeFeature === '/app/pengingat-whatsapp' && (
            <NavLink to="/app/pengingat-whatsapp" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <MessageCircle size={20} />
              {t('layout.nav.chatbot')}
            </NavLink>
          )}

          {(activeFeature === '/app/pengecekan-dokumen' || location.pathname.startsWith('/app/basis-pengetahuan')) && (
            <NavLink to="/app/basis-pengetahuan" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <BookOpen size={20} />
              {t('layout.nav.knowledge')}
            </NavLink>
          )}

          <div style={{ marginTop: 'auto' }}>
            <NavLink to="/app/panduan" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <HelpCircle size={20} />
              {t('layout.nav.guide')}
            </NavLink>
            <NavLink to="/app/pengaturan" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Settings size={20} />
              {t('layout.nav.settings')}
            </NavLink>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className={`main-content ${isSidebarOpen ? '' : 'sidebar-closed'}`}>
        <header className="top-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              title={t('layout.header.toggleSidebar')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'white',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '0.5rem',
                cursor: 'pointer',
                color: 'var(--text-main)',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary-color)'}
              onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
            >
              <Menu size={20} />
            </button>
            <div className="search-bar">
              {/* Can add search here later */}
            </div>
          </div>
          <div className="user-profile" style={{ position: 'relative' }} ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: 'white', border: '1px solid var(--border-color)',
                padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)',
                cursor: 'pointer', fontWeight: 500, color: 'var(--text-main)',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
              }}
            >
              <div style={{ background: 'var(--primary-color)', color: 'white', padding: '0.25rem', borderRadius: '50%', display: 'flex' }}>
                <User size={16} />
              </div>
              <span>{user?.name || user?.email?.split('@')[0] || t('layout.header.userDefault')}</span>
              <ChevronDown size={16} color="var(--text-muted)" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>

            {isDropdownOpen && (
              <div style={{
                position: 'absolute', top: '120%', right: 0,
                background: 'white', border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)', padding: '0.5rem',
                minWidth: '200px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                zIndex: 100
              }}>
                <div style={{ padding: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
                  <p style={{ fontWeight: 600, margin: 0, fontSize: '0.875rem' }}>{user?.name || t('layout.header.userDefault')}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email || 'admin@rs.com'}</p>
                </div>
                <button
                  onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'id' : 'en')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    background: 'none', border: 'none', color: 'var(--text-main)',
                    cursor: 'pointer', fontWeight: 500, width: '100%',
                    padding: '0.5rem', borderRadius: 'var(--radius-sm)',
                    textAlign: 'left', marginBottom: '0.25rem'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <Globe size={16} />
                  {t('options.language')}: {i18n.language === 'en' ? 'EN' : 'ID'}
                </button>
                <button
                  onClick={handleLogout}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    background: 'none', border: 'none', color: '#ef4444',
                    cursor: 'pointer', fontWeight: 500, width: '100%',
                    padding: '0.5rem', borderRadius: 'var(--radius-sm)',
                    textAlign: 'left'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <LogOut size={16} />
                  {t('options.logout')}
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="page-content animate-fade-in">
          <Outlet />
        </div>

        {/* Global Footer */}
        <footer className="global-footer">
          {t('layout.footer')}
        </footer>
      </main>
    </div>
  );
};

export default Layout;
