import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServiceSoftware from './pages/ServiceSoftware';
import ServiceMarketing from './pages/ServiceMarketing';
import ServiceMobileApps from './pages/ServiceMobileApps';
import ServiceCybersecurity from './pages/ServiceCybersecurity';
import ServiceInfoSecurity from './pages/ServiceInfoSecurity';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Reset scroll on route change
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  return (
    <div className=" bg-[#fafafa] selection:bg-accent-500 selection:text-white">
      <Navbar scrolled={scrolled} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/software" element={<ServiceSoftware />} />
        <Route path="/services/marketing" element={<ServiceMarketing />} />
        <Route path="/services/mobile-apps" element={<ServiceMobileApps />} />
        <Route path="/services/cybersecurity" element={<ServiceCybersecurity />} />
        <Route path="/services/info-security" element={<ServiceInfoSecurity />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
      <Footer />
    </div>
  );
}
export default App;