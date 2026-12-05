import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Instagram, Linkedin, ArrowDownRight, Play } from 'lucide-react';
import CVModal from './CVModal';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const navigate = useNavigate();
  const [isCVOpen, setIsCVOpen] = useState(false);

  const handlePlayReel = () => {
    onClose();
    navigate('/work/showreel', { state: { autoplayTrailer: true } });
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-white/60 backdrop-blur-3xl"
            />

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="relative w-full max-w-2xl max-h-[95vh] bg-[#f2f2f2] shadow-2xl overflow-hidden p-4 md:p-12 lg:p-16 flex flex-col justify-center"
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white transition-all group bg-white shadow-lg z-50"
              >
                <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
              </button>

              <div className="flex flex-col items-center space-y-4 md:space-y-10 py-2 md:py-4 overflow-y-auto no-scrollbar">
                {/* Showreel Button */}
                <div className="flex flex-col items-center gap-2 md:gap-4">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold">( SHOWREEL )</span>
                  <button
                    onClick={handlePlayReel}
                    className="group flex flex-col items-center gap-2 md:gap-4"
                  >
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500 bg-white shadow-sm">
                      <Play size={16} fill="currentColor" className="ml-1" />
                    </div>
                    <span className="text-lg md:text-3xl font-black uppercase tracking-tight text-center">PLAY REEL</span>
                  </button>
                </div>

                {/* Email */}
                <div className="space-y-1 md:space-y-3 text-center">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold">EMAIL</p>
                  <a
                    href="mailto:Emily.kirby00@gmail.com"
                    className="text-base md:text-3xl font-black uppercase tracking-tight hover:opacity-50 transition-opacity block"
                  >
                    EMILY.KIRBY00@GMAIL.COM
                  </a>
                </div>

                {/* Phone */}
                <div className="space-y-1 md:space-y-3 text-center">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold">PHONE</p>
                  <a
                    href="tel:+447570110999"
                    className="text-base md:text-3xl font-black uppercase tracking-tight hover:opacity-50 transition-opacity flex items-center justify-center gap-2 md:gap-3"
                  >
                    +44 7570 110999 <ArrowDownRight size={16} className="opacity-20" />
                  </a>
                </div>

                {/* Socials */}
                <div className="space-y-4 md:space-y-6 pt-2 md:pt-4 w-full">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold">( SOCIALS )</span>
                  </div>
                  <div className="flex items-center justify-center gap-4 md:gap-12">
                    <a href="https://www.instagram.com/emzykirby/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 md:gap-3 group">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-white flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all shadow-sm border border-black/5">
                        <Instagram size={18} />
                      </div>
                      <span className="text-[9px] uppercase tracking-widest font-bold opacity-40 group-hover:opacity-100">INSTAGRAM</span>
                    </a>
                    <a href="https://www.linkedin.com/in/emily-kirby-705b39155/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 md:gap-3 group">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-white flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all shadow-sm border border-black/5">
                        <Linkedin size={18} />
                      </div>
                      <span className="text-[9px] uppercase tracking-widest font-bold opacity-40 group-hover:opacity-100">LINKEDIN</span>
                    </a>
                    <a href="https://www.imdb.com/name/nm17004841/?ref_=nv_sr_srsg_6_tt_0_nm_8_in_0_q_emily%20kirby" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 md:gap-3 group">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-white flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all shadow-sm border border-black/5">
                        <span className="font-black text-[10px]">IMDb</span>
                      </div>
                      <span className="text-[9px] uppercase tracking-widest font-bold opacity-40 group-hover:opacity-100">IMDb</span>
                    </a>
                  </div>

                  {/* CV Buttons */}
                  <div className="flex justify-center pt-4 md:pt-8">
                    <div className="flex gap-2 md:gap-4">
                      <button 
                        onClick={() => setIsCVOpen(true)}
                        className="px-6 md:px-10 py-3 md:py-4 border border-black text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-black hover:text-white transition-all bg-transparent"
                      >
                        View CV
                      </button>
                      <a 
                        href="/media/CV_EmilyKirby.pdf" 
                        download
                        className="px-6 md:px-10 py-3 md:py-4 bg-black text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:opacity-90 transition-all flex items-center gap-2 md:gap-3"
                      >
                        <Download size={14} /> Download CV
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CVModal
        isOpen={isCVOpen}
        onClose={() => setIsCVOpen(false)}
        onShowreelNavigate={onClose}
      />
    </>
  );
}
