import React, { useState } from 'react';
import { Mic, Stethoscope, AlertCircle } from 'lucide-react';
import { uploadAudioScribe, generateSoapFromText } from '../services/scribeService';
import RealtimeAudioModal from '../components/scribe/RealtimeAudioModal';
import SoapFormView from '../components/scribe/SoapFormView';

const MedicalScribe = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  // Result state
  const [transcription, setTranscription] = useState('');
  const [soapNote, setSoapNote] = useState('');

  const handleStartRecording = () => {
    setError(null);
    setIsModalOpen(true);
  };

  const handleFinishRecording = async (audioBlob, liveText) => {
    setIsProcessing(true);
    setError(null);

    try {
      if (audioBlob && audioBlob.size > 500) {
        try {
          // 1. Send recorded audio to backend Whisper Large v3 Turbo & Groq LLM
          const response = await uploadAudioScribe(audioBlob, 'recording.webm');
          setTranscription(response.transcription || liveText || '');
          setSoapNote(response.soap_note || '');
          setIsModalOpen(false);
          setIsProcessing(false);
          return;
        } catch (uploadErr) {
          console.warn('Audio upload/Whisper failed, attempting Smart Fallback with liveText:', uploadErr);
        }
      }

      // 2. Smart Fallback: if audio upload failed or blob is too small, use liveText from Web Speech API
      if (liveText && liveText.trim().length > 0) {
        const fallbackResponse = await generateSoapFromText(liveText);
        setTranscription(liveText);
        setSoapNote(fallbackResponse.soap_note || '');
        setIsModalOpen(false);
      } else {
        throw new Error('Rekaman audio kosong atau tidak dapat dikenali. Silakan coba lagi dan pastikan berbicara di dekat mikrofon.');
      }
    } catch (err) {
      console.error('Audio scribe error:', err);
      setError(err.message || 'Terjadi kesalahan saat memproses audio dengan AI.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setTranscription('');
    setSoapNote('');
    setError(null);
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header Page */}
      <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
          <Stethoscope size={28} color="var(--primary-color)" />
          <span>Asisten AI Medis</span>
        </h1>
        {/* <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '700px', margin: '0 auto' }}>
          Merekam percakapan konsultasi dokter-pasien secara live dan mengonversinya menjadi rekam medis CPPT dengan format SOAP berakurasi tinggi.
        </p> */}
      </div>

      {/* Error Alert */}
      {error && (
        <div
          style={{
            backgroundColor: '#fef2f2',
            color: '#991b1b',
            padding: '1rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem',
            border: '1px solid #fecaca'
          }}
        >
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Conditional Display: Recording CTA or SOAP Form Result */}
      {!soapNote && !transcription ? (
        <div
          className="card"
          style={{
            padding: '4rem 2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px dashed var(--border-color)',
            backgroundColor: '#fcfcfd',
            borderRadius: 'var(--radius-lg)'
          }}
        >
          <div
            onClick={handleStartRecording}
            style={{
              width: '110px',
              height: '110px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              marginBottom: '1.5rem',
              boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.4)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Mic size={48} color="#ffffff" />
          </div>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            Mulai Merekam Konsultasi Medis
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 0 2rem', lineHeight: '1.6' }}>
            Tekan tombol mikrofon di atas untuk merekam pembicaraan secara langsung. Teks transkripsi akan muncul secara real-time pada pop-up layar.
          </p>

          <button
            type="button"
            onClick={handleStartRecording}
            className="btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.75rem 2rem',
              fontSize: '1rem'
            }}
          >
            <Mic size={20} />
            <span>Aktifkan Mikrofon</span>
          </button>
        </div>
      ) : (
        /* Result Section: SOAP Form View */
        <SoapFormView
          soapNote={soapNote}
          transcription={transcription}
          onReset={handleReset}
        />
      )}

      {/* Realtime Pop-up Modal */}
      <RealtimeAudioModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onFinishRecording={handleFinishRecording}
        isProcessing={isProcessing}
      />
    </div>
  );
};

export default MedicalScribe;
