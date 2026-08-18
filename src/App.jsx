import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DocumentChecking from './pages/DocumentChecking';
import MedicalScribe from './pages/MedicalScribe';
import ScribeList from './components/scribe/ScribeList';
// import RadiologyASR from './pages/RadiologyASR';

import KnowledgeBase from './pages/KnowledgeBase';
import AddKnowledge from './pages/AddKnowledge';
import Quota from './pages/Quota';
import WhatsappPromo from './pages/WhatsappPromo';
import Login from './pages/Login';
import Register from './pages/Register';
import Guide from './pages/Guide';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastContainer } from './components/common/ToastContainer';
import { ConfirmDialogModal } from './components/common/ConfirmDialogModal';

import Landing from './pages/Landing';
import Options from './pages/Options';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <ToastContainer />
        <ConfirmDialogModal />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/options" element={<Options />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes (Bypassed) */}
            <Route path="/app" element={<Layout />}>
              <Route index element={<Navigate to="/options" replace />} />
              <Route path="pengecekan-dokumen" element={<DocumentChecking />} />
              <Route path="asisten-medis" element={<MedicalScribe />} />
              <Route path="asisten-medis/riwayat" element={<ScribeList />} />
              {/* <Route path="asr-radiologi" element={<RadiologyASR />} /> */}
              <Route path="basis-pengetahuan" element={<KnowledgeBase />} />
              <Route path="basis-pengetahuan/tambah" element={<AddKnowledge />} />
              <Route path="pengingat-whatsapp" element={<WhatsappPromo />} />
              <Route path="panduan" element={<Guide />} />
              <Route path="pengaturan" element={<Quota />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
