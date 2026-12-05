import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { X, Download, Play } from 'lucide-react';
import CVPdfViewer from './CVPdfViewer';

const CV_PDF_URL = '/media/CV_EmilyKirby.pdf';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowreelNavigate?: () => void;
}

export default function CVModal({ isOpen, onClose, onShowreelNavigate }: CVModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex justify-center overflow-y-auto bg-black/20 backdrop-blur-[40px] p-4 md:p-12"
        >
          {/* Backdrop click to close */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="relative w-full max-w-4xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-30 px-4 md:px-8 py-4 md:py-6 flex items-center gap-3 md:gap-4">
              <button
                onClick={onClose}
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white bg-black hover:opacity-80 transition-all rounded-full shadow-lg"
              >
                <X size={20} strokeWidth={2} />
              </button>

              <Link
                to="/work/showreel"
                onClick={() => { onClose(); onShowreelNavigate?.(); }}
                className="flex items-center gap-2 md:gap-3 px-4 md:px-8 py-2 md:py-3 bg-white text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-all shadow-xl"
              >
                <Play size={12} fill="currentColor" /> Showreel
              </Link>

              <a
                href={CV_PDF_URL}
                download="Emily-Kirby-CV.pdf"
                className="hidden md:flex items-center gap-3 px-8 py-3 bg-white text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-all shadow-xl"
              >
                <Download size={16} /> Download CV
              </a>
            </div>

            {/* CV Content — embedded PDF */}
            <div className="relative flex flex-col items-center gap-8 p-4 md:p-16">
              <div className="w-full bg-white shadow-2xl">
                <CVPdfViewer />
              </div>

              {/* Mobile Download Button */}
              <a
                href={CV_PDF_URL}
                download="Emily-Kirby-CV.pdf"
                className="md:hidden w-full flex items-center justify-center gap-3 px-8 py-4 bg-black text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black/80 transition-all shadow-xl mt-4"
              >
                <Download size={16} /> Download CV
              </a>
            </div>

            {/* Footer */}
            <div className="px-6 py-12 md:p-16 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0 text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/40">
              <span className="order-2 md:order-1">emily.kirby00@gmail.com</span>
              <span className="order-1 md:order-2 font-bold text-white/60">© emily kirby 2026</span>
              <span className="order-3">+44 7570 110999</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
