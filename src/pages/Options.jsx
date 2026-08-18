import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Stethoscope, FileCheck, MessageSquare, ArrowLeft, LogOut, User, ChevronDown, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Options.css';

const Options = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const options = [
    {
      id: 'medical-scribe',
      title: t('options.features.scribe.title'),
      description: t('options.features.scribe.desc'),
      icon: <img src="/medical-scribe.svg" alt={t('options.features.scribe.title')} style={{ width: '64px', height: '64px' }} />,
      path: '/app/asisten-medis'
    },
    {
      id: 'claim-bpjs',
      title: t('options.features.bpjs.title'),
      description: t('options.features.bpjs.desc'),
      icon: <img src="/claim-bpjs.svg" alt={t('options.features.bpjs.title')} style={{ width: '64px', height: '64px' }} />,
      path: '/app/pengecekan-dokumen'
    },
    {
      id: 'chatbot-reminder',
      title: t('options.features.chatbot.title'),
      description: t('options.features.chatbot.desc'),
      icon: <img src="/medical-chatbot.svg" alt={t('options.features.chatbot.title')} style={{ width: '64px', height: '64px' }} />,
      path: '/app/pengingat-whatsapp'
    }
  ];

  return (
    <div className="options-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 2rem 0', width: '100%', maxWidth: '1200px' }}>
        <button className="btn-back" style={{ margin: 0 }} onClick={() => navigate('/')}>
          <ArrowLeft size={20} /> {t('options.back')}
        </button>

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
            <span>{user?.name || user?.email?.split('@')[0] || 'Pengguna'}</span>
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
                <p style={{ fontWeight: 600, margin: 0, fontSize: '0.875rem' }}>{user?.name || 'Pengguna'}</p>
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
      </div>

      <div className="options-header" style={{ paddingTop: '2rem' }}>
        <h1>{t('options.title')}</h1>
        <p>{t('options.subtitle')}</p>
      </div>

      <div className="options-grid">
        {options.map((option) => (
          <div
            key={option.id}
            className="option-card"
            onClick={() => {
              localStorage.setItem('activeFeature', option.path);
              navigate(option.path);
            }}
          >
            <div className="option-icon">{option.icon}</div>
            <h2>{option.title}</h2>
            <p>{option.description}</p>
          </div>
        ))}
      </div>

      <footer className="global-footer" style={{ marginTop: 'auto', background: 'transparent' }}>
        &copy; 2026 Made by Ternak Automation
      </footer>
    </div>
  );
};

export default Options;
