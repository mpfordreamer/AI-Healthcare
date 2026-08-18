import React from 'react';
import { Save, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WhatsappSettingsModal = ({ form, setForm, onSave, onClose }) => {
  const { t } = useTranslation();
  return (
    <div className="card animate-fade-in" style={{ marginTop: '2rem', border: '1px solid var(--primary-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)' }}>{t('chatbot.settings.modalTitle')}</h3>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>
      </div>

      {[
        { key: 'clinic_name', label: t('chatbot.settings.clinicName') },
        { key: 'whatsapp_number', label: t('chatbot.settings.whatsappNumber') },
        { key: 'whatsapp_label', label: t('chatbot.settings.serviceLabel') },
      ].map(({ key, label }) => (
        <div key={key} style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            {label}
          </label>
          <input
            type="text"
            value={form[key] || ''}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              fontSize: '0.95rem'
            }}
          />
        </div>
      ))}

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
          {t('chatbot.settings.promoMessage')}
        </label>
        <textarea
          value={form.promo_message || ''}
          onChange={(e) => setForm({ ...form, promo_message: e.target.value })}
          style={{
            width: '100%',
            minHeight: '120px',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            resize: 'vertical',
            fontFamily: 'inherit',
            fontSize: '0.95rem'
          }}
        />
      </div>

      <button className="btn-primary" onClick={onSave} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
        <Save size={18} /> {t('chatbot.settings.saveBtn')}
      </button>
    </div>
  );
};

export default WhatsappSettingsModal;
