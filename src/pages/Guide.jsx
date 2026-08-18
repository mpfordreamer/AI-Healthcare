import React from 'react';
import { HelpCircle, FileCheck, Stethoscope, Mic, BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Guide = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h1 className="page-title">{t('guide.title')}</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        {t('guide.subtitle')}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* Pengecekan Dokumen */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <FileCheck size={24} color="var(--primary-color)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{t('guide.features.bpjs.title')}</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.6' }}>
            {t('guide.features.bpjs.desc')}
          </p>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            {t('guide.features.bpjs.steps', { returnObjects: true }).map((step, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: step }} />
            ))}
          </ul>
        </div>

        {/* Asisten Medis */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Stethoscope size={24} color="var(--primary-color)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{t('guide.features.scribe.title')}</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.6' }}>
            {t('guide.features.scribe.desc')}
          </p>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            {t('guide.features.scribe.steps', { returnObjects: true }).map((step, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: step }} />
            ))}
          </ul>
        </div>

        {/* ASR Radiologi */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Mic size={24} color="var(--primary-color)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{t('guide.features.radiology.title')}</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.6' }}>
            {t('guide.features.radiology.desc')}
          </p>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            {t('guide.features.radiology.steps', { returnObjects: true }).map((step, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: step }} />
            ))}
          </ul>
        </div>

        {/* Basis Pengetahuan */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <BookOpen size={24} color="var(--primary-color)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{t('guide.features.knowledge.title')}</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.6' }}>
            {t('guide.features.knowledge.desc')}
          </p>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            {t('guide.features.knowledge.steps', { returnObjects: true }).map((step, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: step }} />
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Guide;

