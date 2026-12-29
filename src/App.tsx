import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { MainLayout } from './layouts/MainLayout';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { FindBloodPage } from './pages/FindBloodPage';
import { BecomeDonorPage } from './pages/BecomeDonorPage';
import { RequestBloodPage } from './pages/RequestBloodPage';
import { HealthcareAssistancePage } from './pages/HealthcareAssistancePage';
import { DonateEquipmentPage } from './pages/DonateEquipmentPage';
import { HospitalsPage } from './pages/HospitalsPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { ForgotPasswordPage, ResetPasswordPage } from './pages/PasswordPages';
import { UserDashboard } from './dashboard/UserDashboard';
import { AdminDashboard } from './admin/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/find-blood" element={<FindBloodPage />} />
            <Route path="/become-donor" element={<BecomeDonorPage />} />
            <Route path="/request-blood" element={<RequestBloodPage />} />
            <Route path="/healthcare-assistance" element={<HealthcareAssistancePage />} />
            <Route path="/donate-equipment" element={<DonateEquipmentPage />} />
            <Route path="/hospitals" element={<HospitalsPage />} />
          </Route>

          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
