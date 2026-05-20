import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CursorFollower() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isGloballyHidden, setIsGloballyHidden] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsGloballyHidden(document.body.classList.contains('hide-cursor'));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor]');
      setIsHovering(!!isClickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
      animate={{
        x: mousePosition.x,
        y: mousePosition.y,
        opacity: isVisible && !isGloballyHidden ? 1 : 0
      }}
      transition={{
        type: "spring",
        damping: 35,
        stiffness: 1000,
        mass: 0.1,
      }}
    >
      <motion.div 
        className="relative -translate-x-1/2 -translate-y-1/2"
        animate={{
          scale: isHovering ? 1.2 : 1,
          rotate: isHovering ? 90 : 0
        }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="w-7 h-7 relative">
          {/* Top Left */}
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-l-[1.5px] border-t-[1.5px] border-white" />
          {/* Top Right */}
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-r-[1.5px] border-t-[1.5px] border-white" />
          {/* Bottom Left */}
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-l-[1.5px] border-b-[1.5px] border-white" />
          {/* Bottom Right */}
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-r-[1.5px] border-b-[1.5px] border-white" />
        </div>
      </motion.div>
    </motion.div>
  );
}
