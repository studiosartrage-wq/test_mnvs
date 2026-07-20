import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PrototypeNav from './components/PrototypeNav';

/* Pages */
import HomePage from './pages/HomePage';
import LanguageSelect from './pages/LanguageSelect';
import RegStep1Pledge from './pages/RegStep1Pledge';
import RegStep2OTP from './pages/RegStep2OTP';
import RegStep3Personal from './pages/RegStep3Personal';
import RegStepPhoto from './pages/RegStepPhoto';
import RegStep4Address from './pages/RegStep4Address';
import RegStep5Success from './pages/RegStep5Success';
import WhatsAppIDCard from './pages/WhatsAppIDCard';
import ShareableStory from './pages/ShareableStory';
import DropoffRecovery from './pages/DropoffRecovery';
import AdminDashboard from './pages/AdminDashboard';

import './App.css';
import './styles/homepage.css';

export default function App() {
  const location = useLocation();

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/language" element={<LanguageSelect />} />
          <Route path="/register/step-1" element={<RegStep1Pledge />} />
          <Route path="/register/step-2" element={<RegStep2OTP />} />
          <Route path="/register/step-3" element={<RegStep3Personal />} />
          <Route path="/register/step-photo" element={<RegStepPhoto />} />
          <Route path="/register/step-4" element={<RegStep4Address />} />
          <Route path="/register/step-5" element={<RegStep5Success />} />
          <Route path="/whatsapp-card" element={<WhatsAppIDCard />} />
          <Route path="/share" element={<ShareableStory />} />
          <Route path="/recovery" element={<DropoffRecovery />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </AnimatePresence>

      {/* Always visible prototype navigation */}
      <PrototypeNav />
    </div>
  );
}
