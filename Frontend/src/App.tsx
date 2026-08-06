import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import Services from './pages/Services'
import Solutions from './pages/Solutions'
import MobileRecharge from './pages/MobileRecharge'
import BillPayments from './pages/BillPayments'
import Investments from './pages/Investments'
import Insurance from './pages/Insurance'
import PrivacyPolicy from './pages/PrivacyPolicy'
import RefundPolicy from './pages/RefundPolicy'
import Security from './pages/Security'
import TermsAndConditions from './pages/TermsAndConditions'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/services" element={<Services />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/services/mobile-recharge" element={<MobileRecharge />} />
      <Route path="/services/bill-payments" element={<BillPayments />} />
      <Route path="/services/investments" element={<Investments />} />
      <Route path="/services/insurance" element={<Insurance />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      <Route path="/security" element={<Security />} />
      <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
    </Routes>
  )
}
