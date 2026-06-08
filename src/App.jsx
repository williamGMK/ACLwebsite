import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { AdminProvider } from './context/AdminContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Audience from './components/Audience';
import ProductCarousel from './components/ProductCarousel';
import Goals from './components/Goals';
import Team from './components/Team';
import ZoneMap from './components/ZoneMap';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Chatbot from './components/Chatbot';
import CompanyProfile from './pages/CompanyProfile';
import Quotations from './pages/Quotations';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <ProductCarousel />
      <HowItWorks />
      <Audience />
      <Goals />
      <Team />
      <ZoneMap />
      <FAQ />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <ThemeProvider>
          <LanguageProvider>
            <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
              <Routes>
                {/* Public routes — show Navbar/Footer */}
                <Route path="/" element={<><Navbar /><HomePage /><Footer /><WhatsAppFloat /><Chatbot /></>} />
                <Route path="/company-profile" element={<><Navbar /><CompanyProfile /><Footer /></>} />
                <Route path="/quotations" element={<><Navbar /><Quotations /><Footer /></>} />

                {/* Admin routes — no public Navbar/Footer */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </AdminProvider>
    </BrowserRouter>
  );
}
