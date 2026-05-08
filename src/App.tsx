import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import CookieConsent from './components/CookieConsent';

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-dark-950 text-dark-50 overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacidade" element={<PrivacyPolicy />} />
          <Route path="/termos" element={<TermsOfUse />} />
        </Routes>
        <CookieConsent />
      </div>
    </HashRouter>
  );
}
