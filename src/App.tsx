import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ComplaintWizard from './pages/ComplaintWizard';
import ComplaintTracker from './pages/ComplaintTracker';
import InvestigatorDashboard from './pages/InvestigatorDashboard';
import CaseWorkbench from './pages/CaseWorkbench';
import ThreatIntel from './pages/ThreatIntel';
import AdminDashboard from './pages/AdminDashboard';
import ReportBuilder from './pages/ReportBuilder';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public / Citizen Portal */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/report" element={<ComplaintWizard />} />
        <Route path="/track" element={<ComplaintTracker />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Investigator Portal */}
        <Route path="/investigator" element={<InvestigatorDashboard />} />
        <Route path="/investigator/cases/:caseId" element={<CaseWorkbench />} />
        <Route path="/investigator/threat-intel" element={<ThreatIntel />} />
        <Route path="/investigator/reports" element={<ReportBuilder />} />

        {/* Admin Portal */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
