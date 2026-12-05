import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Play } from 'lucide-react';
import CVPdfViewer from './CVPdfViewer';

const CV_PDF_URL = '/media/CV_EmilyKirby.pdf';

export default function CVSection() {
  const [isOpen, setIsOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div 
            key="trigger"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-20 px-6 md:px-12 cursor-pointer group bg-white"
            onClick={() => {
              setIsOpen(true);
              // Small delay to allow height to start animating before scrolling
              setTimeout(() => {
                sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 50);
            }}
          >
            <div className="max-w-[1800px] mx-auto flex items-center justify-center relative">
              <div className="absolute left-0 text-4xl font-light opacity-20 group-hover:opacity-100 transition-opacity">+</div>
              <div className="text-[7.5vw] md:text-[5vw] font-bold uppercase tracking-tighter flex items-center gap-8 group-hover:scale-105 transition-transform">
                <span className="text-black/20">[</span>
                cv
                <span className="text-black/20">]</span>
              </div>
              <div className="absolute right-0 text-4xl font-light opacity-20 group-hover:opacity-100 transition-opacity">+</div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="bg-gray-50 relative"
          >
            {/* Sticky Header - Sticks to the top of the viewport */}
            <div className="sticky top-0 z-[100] w-full px-6 md:px-12 py-6 bg-white/90 backdrop-blur-xl border-b border-black/5 shadow-sm">
              <div className="max-w-[1800px] mx-auto flex items-center justify-between">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all rounded-full border border-black/10 bg-white"
                  aria-label="Close CV"
                >
                  <X size={20} strokeWidth={2} />
                </button>
                
                <div className="flex items-center gap-3">
                  <Link
                    to="/work/showreel"
                    className="flex items-center gap-2 px-6 py-3 border border-black/10 text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-all rounded-full"
                  >
                    <Play size={12} fill="currentColor" /> Showreel
                  </Link>
                  <a
                    href={CV_PDF_URL}
                    download="Emily-Kirby-CV.pdf"
                    className="flex items-center gap-2 px-6 py-3 bg-black text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black/80 transition-all rounded-full"
                  >
                    <Download size={14} /> Download CV
                  </a>
                </div>
              </div>
            </div>

            {/* CV Content */}
            <div className="max-w-4xl mx-auto py-24 px-6 flex flex-col gap-16">
              <div className="w-full bg-white shadow-2xl">
                <CVPdfViewer />
              </div>

              {/* Showreel Button */}
              <div className="flex justify-center">
                <Link
                  to="/work/showreel"
                  className="flex items-center gap-4 bg-black text-white rounded-full px-8 py-4 shadow-2xl transition-all hover:bg-black/80"
                >
                  <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center">
                    <Play size={14} fill="currentColor" className="ml-1" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em]">View Showreel</span>
                </Link>
              </div>
            </div>

            {/* CV Footer */}
            <div className="max-w-[1800px] mx-auto px-6 py-12 md:px-12 md:py-24 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-black/40 border-t border-black/5">
              <span className="order-2 md:order-1">emily.kirby00@gmail.com</span>
              <span className="order-1 md:order-2 text-black font-bold">© emily kirby 2026</span>
              <span className="order-3">+44 7570 110999</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
