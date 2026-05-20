import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  onContactClick: () => void;
}

export default function Header({ onContactClick }: HeaderProps) {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  const isProjectPage = pathname.startsWith('/work/') && pathname !== '/work';
  // Use transparent header for home and project detail pages as they start with full-screen media
  const isTransparentHeader = isHomePage || isProjectPage;

  return (
    <header className={`fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 pt-[calc(1.5rem+env(safe-area-inset-top))] ${isTransparentHeader ? 'mix-blend-difference text-white' : 'bg-[#f0f2f1] text-black'}`}>
      <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `pill-btn ${isTransparentHeader ? 'border-white/20 text-white hover:bg-white/10' : 'border-black/20 text-black hover:bg-black/10'} ${isActive ? (isTransparentHeader ? 'bg-white/20' : 'bg-black/10') : ''}`
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/work" 
            className={({ isActive }) => 
              `pill-btn ${isTransparentHeader ? 'border-white/20 text-white hover:bg-white/10' : 'border-black/20 text-black hover:bg-black/10'} ${isActive ? (isTransparentHeader ? 'bg-white/20' : 'bg-black/10') : ''}`
            }
          >
            Work
          </NavLink>
        </nav>

        {/* Title Section */}
        <div className="flex flex-col items-center">
          <Link to="/" className="font-bold uppercase tracking-tighter hover:opacity-70 transition-opacity text-center">
            <div className="flex flex-col items-center">
              <span className="text-2xl md:text-2xl">Emily Kirby</span>
              <span className="text-[10px] md:text-sm opacity-60 tracking-[0.2em] mt-1">Director / Producer</span>
            </div>
          </Link>
        </div>

        {/* Mobile Navigation Buttons & Desktop Contact */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Mobile Navigation Buttons (Visible only on mobile) */}
          <div className="md:hidden flex items-center gap-2">
            <NavLink to="/about" className={`pill-btn ${isTransparentHeader ? 'border-white/20 text-white' : 'border-black/20 text-black'}`}>About</NavLink>
            <NavLink to="/work" className={`pill-btn ${isTransparentHeader ? 'border-white/20 text-white' : 'border-black/20 text-black'}`}>Work</NavLink>
          </div>
          
          <button 
            onClick={onContactClick} 
            className={`pill-btn ${isTransparentHeader ? 'border-white/20 text-white hover:bg-white/10' : 'border-black/20 text-black hover:bg-black/10'}`}
          >
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}
