import React, { useEffect, useState } from 'react';
import { MessageCircle, Send, QrCode, Edit2, AlertCircle, CheckCircle } from 'lucide-react';
import { getWhatsappSettings, updateWhatsappSettings } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import WhatsappSettingsModal from '../components/chatbot/WhatsappSettingsModal';

const WhatsappPromo = () => {
  const { user } = useAuth();
  const { showToast, confirmAction } = useNotification();
  const isAdmin = user?.role === 'admin';

  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 5000);
  };

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getWhatsappSettings();
        setSettings(data);
        setForm(data);
      } catch (err) {
        showMessage('error', err.message || 'Gagal memuat pengaturan WhatsApp.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const waLink = settings?.whatsapp_number
    ? `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(settings.promo_message || '')}`
    : null;

  const qrSrc = waLink
    ? `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(waLink)}`
    : null;

  const handleSave = async () => {
    try {
      const updated = await updateWhatsappSettings({
        clinic_name: form.clinic_name,
        whatsapp_number: form.whatsapp_number,
        whatsapp_label: form.whatsapp_label,
        promo_message: form.promo_message,
      });
      setSettings(updated);
      setForm(updated);
      setEditing(false);
      showToast({
        type: 'success',
        title: 'Pengaturan Disimpan',
        message: 'Pengaturan WhatsApp berhasil diperbarui.',
      });
    } catch (err) {
      showToast({
        type: 'error',
        title: 'Gagal Menyimpan',
        message: err.message || 'Gagal menyimpan pengaturan.',
      });
    }
  };

  if (loading) {
    return (
      <div>
        <h1 className="page-title">Pengingat WhatsApp</h1>
        <div className="card" style={{ color: 'var(--text-muted)' }}>Memuat...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Pengingat &amp; Reservasi WhatsApp</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Bagikan nomor layanan WhatsApp agar pasien dapat menerima pengingat jadwal kontrol dan melakukan reservasi mandiri.
      </p>

      {message.text && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          padding: '1rem', marginBottom: '1.5rem', borderRadius: 'var(--radius-md)',
          backgroundColor: message.type === 'success' ? '#ecfdf5' : '#fef2f2',
          color: message.type === 'success' ? '#065f46' : '#991b1b',
          border: `1px solid ${message.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
        }}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span style={{ fontWeight: 500 }}>{message.text}</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {/* Promo / Connect card */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#ecfdf5', borderRadius: '50%', color: '#16a34a' }}>
              <MessageCircle size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{settings?.clinic_name || 'Klinik'}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{settings?.whatsapp_label}</p>
            </div>
          </div>

          <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Nomor WhatsApp</p>
            <p style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.5px' }}>
              {settings?.whatsapp_number ? `+${settings.whatsapp_number}` : 'Belum diatur'}
            </p>
          </div>

          <p style={{ color: 'var(--text-main)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            {settings?.promo_message}
          </p>

          {waLink && (
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}>
              <Send size={18} /> Hubungkan / Chat Sekarang
            </a>
          )}

          {isAdmin && !editing && (
            <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }} onClick={() => { setForm(settings); setEditing(true); }}>
              <Edit2 size={16} /> Ubah Pengaturan
            </button>
          )}
        </div>

        {/* QR card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>
            <QrCode size={18} />
            <span style={{ fontWeight: 600 }}>Pindai untuk Memulai</span>
          </div>
          {qrSrc ? (
            <img src={qrSrc} alt="QR WhatsApp" width={220} height={220} style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }} />
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>Nomor WhatsApp belum diatur.</p>
          )}
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '1rem' }}>
            Pasien dapat memindai kode QR ini dengan kamera ponsel untuk langsung membuka percakapan WhatsApp.
          </p>
        </div>
      </div>

      {/* Admin edit form */}
      {isAdmin && editing && (
        <WhatsappSettingsModal
          form={form}
          setForm={setForm}
          onSave={handleSave}
          onClose={() => setEditing(false)}
        />
      )}
    </div>
  );
};

export default WhatsappPromo;
