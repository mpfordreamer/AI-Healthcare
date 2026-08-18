import React, { useEffect, useState } from 'react';
import { Activity, Users, FileText, CheckCircle } from 'lucide-react';
import { getDashboardStats } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    dokumen_diperiksa: 0,
    akurasi_ai: 0,
    sesi_medis: 0,
    dokter_aktif: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats({
          dokumen_diperiksa: data.dokumen_diperiksa || 0,
          akurasi_ai: data.akurasi_ai || 0,
          sesi_medis: data.sesi_medis || 0,
          dokter_aktif: data.dokter_aktif || 0
        });
      } catch (err) {
        // Biarkan di angka 0 jika gagal memuat
        console.log('Gagal memuat statistik dasbor, angka disetel ke 0.');
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="page-title">Dasbor Utama</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Ringkasan operasi layanan kesehatan berbasis AI.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#ecfdf5', borderRadius: '50%', color: 'var(--primary-color)' }}>
            <FileText size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.dokumen_diperiksa.toLocaleString('id-ID')}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Dokumen Diperiksa</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#ecfdf5', borderRadius: '50%', color: 'var(--primary-color)' }}>
            <CheckCircle size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.akurasi_ai}%</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Akurasi AI</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#ecfdf5', borderRadius: '50%', color: 'var(--primary-color)' }}>
            <Activity size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.sesi_medis.toLocaleString('id-ID')}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Sesi Medis (CPPT)</p>
          </div>
        </div>
        
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', borderRadius: '50%', color: 'var(--text-muted)' }}>
            <Users size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.dokter_aktif}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Dokter Aktif</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Aktivitas Terbaru</h2>
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>Belum ada aktivitas hari ini.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
