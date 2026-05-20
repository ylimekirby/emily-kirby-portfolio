import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface RotatePhoneHintProps {
  onRotationComplete?: () => void;
}

export default function RotatePhoneHint({ onRotationComplete }: RotatePhoneHintProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // If we're on desktop, we don't show the hint, so we can complete immediately
    if (window.innerWidth >= 768) {
      setIsVisible(true); // Still keep it true so AnimatePresence is happy if needed, but we call complete
      onRotationComplete?.();
      setIsVisible(false);
    }
  }, [onRotationComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onAnimationComplete={(definition) => {
            // When the entire overlay fades out or finishes
            if (definition === 'exit' || !isVisible) {
              // We'll handle this via the timer to keep it simple with existing logic
            }
          }}
          className="fixed inset-0 z-[7000] flex items-center justify-center bg-black/60 md:hidden pointer-events-none"
        >
          <motion.div
            initial={{ rotate: -90, scale: 0.72, opacity: 0 }}
            animate={{ rotate: 0, scale: 0.9, opacity: 1 }}
            onAnimationComplete={() => {
              // The rotation animation is done
              setTimeout(() => {
                setIsVisible(false);
                onRotationComplete?.();
              }, 1000); // Wait 1s as per original comment "1s stay"
            }}
            transition={{ 
              rotate: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
              scale: { duration: 0.5 },
              opacity: { duration: 0.5 }
            }}
            className="relative w-64 h-64"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <defs>
                {/* Path for the text - a circle arc with radius 65 */}
                <path
                  id="hintTextPath"
                  d="M 35, 100 A 65,65 0 1,1 165, 100"
                  fill="none"
                />
              </defs>
              
              {/* Circular Text */}
              <text className="fill-white text-[12px] font-bold uppercase tracking-[0.3em]">
                <textPath xlinkHref="#hintTextPath" startOffset="50%" textAnchor="middle">
                  Rotate Your Phone
                </textPath>
              </text>

              {/* Arrow Arc with radius 55 (5px gap from text) */}
              <path
                d="M 155, 100 A 55,55 0 0,1 45, 100"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                className="opacity-80"
              />
              
              {/* Arrow Head - Rotated 90 degrees to point up */}
              <path
                d="M 38, 108 L 45, 100 L 52, 108"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                className="opacity-80"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
