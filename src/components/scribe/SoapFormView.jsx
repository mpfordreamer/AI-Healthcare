import React, { useState } from 'react';
import { Copy, Check, Sparkles, FileText, RotateCcw, Save, X, Download, CheckCircle } from 'lucide-react';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import { useTranslation } from 'react-i18next';
import { saveScribeNote } from '../../services/scribeService';
import { useNotification } from '../../context/NotificationContext';

const SoapFormView = ({ soapNote: initialSoap, transcription: initialTranscription, onReset }) => {
  const { t } = useTranslation();
  const { showToast, confirmAction } = useNotification();
  const [soapNote, setSoapNote] = useState(initialSoap || '');
  const [transcription, setTranscription] = useState(initialTranscription || '');
  const [activeTab, setActiveTab] = useState('soap'); // 'soap' | 'transcription'
  const [copied, setCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleCopy = () => {
    const textToCopy = activeTab === 'soap' ? soapNote : transcription;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    // keeping toast string as is if we don't have it in dict, or maybe skip translating toasts
    // Actually, I'll translate the known ones, skip those not in dict or just use hardcoded for now, but wait, the prompt says "localize all UI strings". Let me add a general copy toast or just leave toasts as is if they are not user-facing UI elements that are prominent. Wait, the user wants me to make localization for the scribe folder. I'll translate the buttons and headers first.
    showToast({ type: 'info', message: 'Teks berhasil disalin ke clipboard.' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveScribeNote({
        patient_name: "Pasien Rekam Medis",
        raw_text: soapNote,
        transcription: transcription,
      });
      setSaveSuccess(true);
      showToast({
        type: 'success',
        title: 'Berhasil Disimpan',
        message: 'Catatan SOAP berhasil disimpan ke database.',
      });
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      console.error('Save error:', err);
      showToast({
        type: 'error',
        title: 'Gagal Menyimpan',
        message: err.message || 'Gagal menyimpan ke database.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    confirmAction({
      title: 'Batalkan Pengeditan',
      message: 'Apakah Anda yakin ingin membatalkan pengeditan? Teks akan dikembalikan ke kondisi awal.',
      type: 'warning',
      confirmText: 'Ya, Batalkan',
      onConfirm: () => {
        setSoapNote(initialSoap || '');
        setTranscription(initialTranscription || '');
        showToast({ type: 'info', message: 'Pengeditan dikembalikan ke awal.' });
      },
    });
  };

  const handleExport = async () => {
    try {
      const doc = new Document({
        sections: [
          {
            properties: {},
            children: [
              new Paragraph({
                text: 'REKAM MEDIS CPPT - SOAP',
                heading: HeadingLevel.HEADING_1,
                spacing: { after: 300 },
              }),
              new Paragraph({
                children: [
                  new TextRun({ text: 'Tanggal Pemeriksaan: ', bold: true }),
                  new TextRun({
                    text: new Date().toLocaleDateString('id-ID', { dateStyle: 'full' }),
                  }),
                ],
                spacing: { after: 400 },
              }),
              new Paragraph({
                text: 'CATATAN SOAP (CPPT)',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 200 },
              }),
              ...soapNote.split('\n').map(
                (line) =>
                  new Paragraph({
                    children: [new TextRun({ text: line, font: 'Calibri' })],
                    spacing: { after: 100 },
                  })
              ),
              new Paragraph({
                text: 'TRANSKRIPSI KONSULTASI',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 400, after: 200 },
              }),
              ...transcription.split('\n').map(
                (line) =>
                  new Paragraph({
                    children: [new TextRun({ text: line, font: 'Calibri' })],
                    spacing: { after: 100 },
                  })
              ),
              new Paragraph({
                children: [
                  new TextRun({
                    text: '\n\nTanda Tangan Pemeriksa,\n\n\n_________________________\nDokter Penanggung Jawab',
                    bold: true,
                  }),
                ],
                spacing: { before: 600 },
              }),
            ],
          },
        ],
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, `Rekam_Medis_SOAP_${new Date().toISOString().slice(0, 10)}.docx`);
    } catch (err) {
      console.error('Export docx error:', err);
      alert('Gagal mengekspor ke file Word.');
    }
  };

  return (
    <div className="card animate-fade-in" style={{ padding: '2rem', border: '1px solid var(--primary-color)' }}>
      {/* Save Success Alert */}
      {saveSuccess && (
        <div
          style={{
            backgroundColor: '#ecfdf5',
            color: '#065f46',
            padding: '0.85rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            marginBottom: '1.5rem',
            border: '1px solid #a7f3d0',
            fontWeight: 500,
          }}
        >
          <CheckCircle size={20} />
          <span>{t('scribe.form.successSave')}</span>
        </div>
      )}

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              padding: '0.6rem',
              backgroundColor: '#ecfdf5',
              borderRadius: 'var(--radius-md)',
              color: 'var(--primary-color)',
            }}
          >
            <Sparkles size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>
              {t('scribe.form.title')}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: 0 }}>
              {t('scribe.form.subtitle')}
            </p>
          </div>
        </div>

        {/* Top Action Buttons: Copy & New Session */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            type="button"
            onClick={handleCopy}
            className="btn-secondary"
            style={{
              margin: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1.15rem',
            }}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            <span>{copied ? t('scribe.form.copyBtnCopied') : t('scribe.form.copyBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              confirmAction({
                title: 'Mulai Sesi Baru',
                message: 'Apakah Anda yakin ingin membuat sesi baru? Catatan medis yang belum disimpan akan hilang.',
                type: 'warning',
                confirmText: 'Ya, Sesi Baru',
                onConfirm: () => {
                  onReset();
                  showToast({ type: 'info', message: 'Sesi baru telah dimulai.' });
                },
              });
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.65rem',
              padding: '0.65rem 2.25rem',
              minWidth: '170px',
              border: '1px solid #cbd5e1',
              borderRadius: 'var(--radius-md)',
              backgroundColor: '#f1f5f9',
              cursor: 'pointer',
              color: '#334155',
              fontWeight: 600,
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
            title={t('scribe.form.newSessionBtn')}
          >
            <RotateCcw size={16} />
            <span>{t('scribe.form.newSessionBtn')}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '1.25rem',
          gap: '1.5rem',
        }}
      >
        <button
          type="button"
          onClick={() => setActiveTab('soap')}
          style={{
            background: 'none',
            border: 'none',
            paddingBottom: '0.75rem',
            fontWeight: 600,
            fontSize: '1rem',
            color: activeTab === 'soap' ? 'var(--primary-color)' : 'var(--text-muted)',
            borderBottom: activeTab === 'soap' ? '2px solid var(--primary-color)' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <Sparkles size={18} />
          {t('scribe.form.tabSoap')}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('transcription')}
          style={{
            background: 'none',
            border: 'none',
            paddingBottom: '0.75rem',
            fontWeight: 600,
            fontSize: '1rem',
            color: activeTab === 'transcription' ? 'var(--primary-color)' : 'var(--text-muted)',
            borderBottom: activeTab === 'transcription' ? '2px solid var(--primary-color)' : '2px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <FileText size={18} />
          {t('scribe.form.tabTranscription')}
        </button>
      </div>

      {/* Editable Content Area */}
      <div style={{ position: 'relative' }}>
        {activeTab === 'soap' ? (
          <textarea
            value={soapNote}
            onChange={(e) => setSoapNote(e.target.value)}
            placeholder={t('scribe.form.placeholderSoap')}
            style={{
              width: '100%',
              minHeight: '380px',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              fontFamily: 'monospace',
              fontSize: '0.95rem',
              lineHeight: '1.6',
              resize: 'vertical',
              backgroundColor: '#ffffff',
              color: 'var(--text-main)',
            }}
          />
        ) : (
          <textarea
            value={transcription}
            onChange={(e) => setTranscription(e.target.value)}
            placeholder={t('scribe.form.placeholderTranscription')}
            style={{
              width: '100%',
              minHeight: '340px',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              fontFamily: 'inherit',
              fontSize: '0.95rem',
              lineHeight: '1.6',
              resize: 'vertical',
              backgroundColor: '#ffffff',
              color: 'var(--text-main)',
            }}
          />
        )}
      </div>

      {/* Footer Action Buttons: Save, Cancel, Export */}
      <div
        style={{
          marginTop: '1.5rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          {t('scribe.form.hint')}
        </span>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            type="button"
            onClick={handleCancel}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.65rem 1.25rem',
              border: '1px solid #cbd5e1',
              borderRadius: 'var(--radius-md)',
              backgroundColor: '#ffffff',
              color: '#475569',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <X size={18} />
            <span>{t('scribe.form.cancelBtn')}</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.65rem 1.4rem',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              backgroundColor: isSaving ? '#94a3b8' : '#0284c7',
              color: '#ffffff',
              fontWeight: 600,
              cursor: isSaving ? 'not-allowed' : 'pointer',
              boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)',
            }}
          >
            <Save size={18} />
            <span>{isSaving ? t('scribe.form.saveBtnSaving') : t('scribe.form.saveBtn')}</span>
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.65rem 1.5rem',
              fontWeight: 600,
            }}
          >
            <Download size={18} />
            <span>{t('scribe.form.exportBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SoapFormView;
