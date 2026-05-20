import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Preloader from './components/Preloader';
import CursorFollower from './components/CursorFollower';
import Header from './components/Header';
import ContactModal from './components/ContactModal';

// Pages
import Home from './pages/Home';
import Work from './pages/Work';
import About from './pages/About';
import ProjectDetail from './pages/ProjectDetail';
import Player from './pages/Player';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Disable browser's native scroll restoration so it doesn't fight our resets
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    // Target both the viewport and the document root to cover split-scroll-root cases
    // (body overflow-x:hidden can promote body as its own scroll container in some browsers)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}

function AppContent() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="relative min-h-screen">
      <ScrollToTop />
      <Preloader />
      <CursorFollower />

      <Header onContactClick={() => setIsContactOpen(true)} />

      <main className="relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectDetail key={pathname} onContactClick={() => setIsContactOpen(true)} />} />
          <Route path="/player/:slug" element={<Player />} />
          <Route path="/about" element={<About onContactClick={() => setIsContactOpen(true)} />} />
        </Routes>

        {/* Footer */}
        {pathname !== '/' && <footer className="py-8 md:py-4 px-6 md:px-12">
          <div className="max-w-[1800px] mx-auto flex flex-col md:grid md:grid-cols-3 items-center gap-6 md:gap-0">
            {/* Left */}
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 md:opacity-100">
              © 2026 EMILY KIRBY · EK
            </p>

            {/* Middle */}
            <div className="flex justify-center">
              <button
                onClick={() => setIsContactOpen(true)}
                className="text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity"
              >
                Contact
              </button>
            </div>

            {/* Right */}
            <div className="flex justify-end">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                  document.documentElement.scrollTop = 0;
                  document.body.scrollTop = 0;
                }}
                className="text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity flex items-center gap-2"
              >
                <span className="text-sm">↑</span> Back to top
              </button>
            </div>
          </div>
        </footer>}
      </main>

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
