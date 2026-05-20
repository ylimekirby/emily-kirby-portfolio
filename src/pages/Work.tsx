import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { PROJECTS, ARCHIVED_PROJECTS } from '../constants';
import { ArrowDownRight } from 'lucide-react';
import { animate } from 'motion/react';
import CVModal from '../components/CVModal';
import { WreathAward } from '../components/WreathAward';

const HOVER_COLORS = [
  '#93c6d1', // light blue
  '#c88212', // mustard
  '#5f94e0', // sky blue
  '#8b0a04', // maroon
  '#a62b90', // magenta
  '#fad212', // yellow
  '#fb0706', // red
  '#066ea9', // blue
  '#106b34', // green
];

export default function Work() {
  const [view, setView] = useState<'list' | 'grid'>('grid');
  const [filter, setFilter] = useState<'All' | 'Director' | 'Producer'>('All');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showCV, setShowCV] = useState(false);
  
  // Mouse tracking for preview
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mouseSpeed, setMouseSpeed] = useState(0);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const lastTime = useRef(Date.now());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      const now = Date.now();
      const dt = now - lastTime.current;
      if (dt > 0) {
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const speed = dist / dt;
        const rotation = Math.min(speed * 2, 10) * (dx > 0 ? 1 : -1);
        setMouseSpeed(rotation);
      }
      lastMousePos.current = { x: e.clientX, y: e.clientY };
      lastTime.current = now;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Archive auto-scroll logic
  const archiveRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isArchiveHovered, setIsArchiveHovered] = useState(false);
  const [isArchiveReady, setIsArchiveReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsArchiveReady(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const scrollContainer = archiveRef.current;
    if (!scrollContainer || isArchiveHovered || !isArchiveReady) return;

    let animationFrameId: number;
    const scroll = () => {
      // For infinite feel: When we've scrolled past the first set, jump back
      const firstSetWidth = scrollContainer.scrollWidth / 2;
      if (scrollContainer.scrollLeft >= firstSetWidth) {
        scrollContainer.scrollLeft -= firstSetWidth;
      } else {
        scrollContainer.scrollLeft += 0.5;
      }
      
      const progress = (scrollContainer.scrollLeft % firstSetWidth) / (firstSetWidth);
      setScrollProgress(progress);
      
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isArchiveHovered, isArchiveReady]);

  // Update progress on manual scroll
  useEffect(() => {
    const scrollContainer = archiveRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const progress = scrollContainer.scrollLeft / (scrollContainer.scrollWidth - scrollContainer.clientWidth);
      setScrollProgress(progress);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToArchiveIndex = (index: number) => {
    const container = archiveRef.current;
    if (!container) return;
    const firstSetWidth = container.scrollWidth / 2;
    const targetScroll = (index / ARCHIVED_PROJECTS.length) * firstSetWidth;
    
    animate(container.scrollLeft, targetScroll, {
      duration: 1.2,
      ease: [0.19, 1, 0.22, 1],
      onUpdate: (latest) => {
        container.scrollLeft = latest;
      }
    });
  };

  const filteredProjects = PROJECTS.filter(project => {
    if (filter === 'All') return true;
    const roles = Array.isArray(project.role) ? project.role : [project.role];
    if (filter === 'Director') {
      return roles.some(r => r.includes('Director') || r.includes('Writer'));
    }
    if (filter === 'Producer') {
      return roles.some(r => r.includes('Producer'));
    }
    return false;
  });

  const [isDraggingScroller, setIsDraggingScroller] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const handleScrollerDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDraggingScroller || !scrollerRef.current || !archiveRef.current) return;
    const rect = scrollerRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const progress = x / rect.width;
    const container = archiveRef.current;
    const firstSetWidth = container.scrollWidth / 2;
    container.scrollLeft = progress * firstSetWidth;
  };

  return (
    <div className="pt-48 pb-24 min-h-screen">
      {/* Work Header */}
      <div className="px-6 md:px-12 mb-12">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between relative h-20 md:h-32">
          {/* Left: Toggle */}
          <div className="flex items-center gap-2 md:gap-4 text-[8px] md:text-[10px] uppercase tracking-widest font-bold">
            <span className={view === 'list' ? 'text-black' : 'text-black/30'}>List</span>
            <button 
              onClick={() => setView(view === 'list' ? 'grid' : 'list')}
              className="w-8 h-4 md:w-10 md:h-5 bg-black/10 relative p-1"
            >
              <motion.div 
                animate={{ x: view === 'list' ? 0 : (window.innerWidth < 768 ? 16 : 20) }}
                className="w-2 h-2 md:w-3 md:h-3 bg-black"
              />
            </button>
            <span className={view === 'grid' ? 'text-black' : 'text-black/30'}>Grid</span>
          </div>

          {/* Center: Title */}
          <h1 className="text-4xl md:text-9xl font-bold uppercase tracking-tighter absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
            Work
          </h1>

          {/* Right: Filters */}
          <div className="relative">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 text-[8px] md:text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity ${showFilters ? 'text-black' : 'text-black/60'}`}
            >
              Filters <span className="text-lg md:text-xl font-light">+</span>
            </button>
            <AnimatePresence>
              {showFilters && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-4 bg-black text-white p-6 z-50 w-64 space-y-4"
                >
                  <p className="text-[10px] uppercase tracking-widest opacity-40 mb-4">(Filters)</p>
                  {['All', 'Director', 'Producer'].map((f) => (
                    <button
                      key={f}
                      onClick={() => {
                        setFilter(f as any);
                        setShowFilters(false);
                      }}
                      className={`block w-full text-left text-xs uppercase tracking-widest hover:opacity-100 transition-opacity ${filter === f ? 'opacity-100' : 'opacity-40'}`}
                    >
                      {f} {filter === f ? '(X)' : '( )'}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="divider-line my-12" />
      
      <div className="px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <AnimatePresence mode="wait">
          {view === 'list' ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative"
            >
              {/* List Header */}
              <div className="grid grid-cols-[1.5fr_1fr] md:grid-cols-[60px_1.5fr_1fr_1fr_1fr] gap-4 md:gap-8 pb-4 text-[10px] tracking-widest uppercase font-bold text-black/40">
                <div className="hidden md:block">No</div>
                <div>Project</div>
                <div>Role</div>
                <div className="hidden md:block">Year</div>
                <div className="hidden md:block text-right">Type</div>
              </div>
              <div className="h-[1px] bg-black/10 w-full" />

              {/* List Items */}
              <div className="divide-y divide-black/10">
                {filteredProjects.map((project, index) => {
                  const hoverColor = HOVER_COLORS[index % HOVER_COLORS.length];
                  return (
                    <motion.div
                      key={project.id}
                      onMouseEnter={() => setHoveredProject(project.id)}
                      onMouseLeave={() => setHoveredProject(null)}
                      className="relative"
                    >
                      <Link
                        to={`/work/${project.slug}`}
                        className="grid grid-cols-[1.5fr_1fr] md:grid-cols-[60px_1.5fr_1fr_1fr_1fr] gap-4 md:gap-8 py-8 group relative z-10"
                        data-cursor="play"
                      >
                        <div className="hidden md:block font-medium text-xs opacity-40 group-hover:opacity-100">{project.number}</div>
                        <div className="font-bold text-lg md:text-2xl uppercase tracking-tight">{project.title}</div>
                        <div className="text-[10px] md:text-xs self-center opacity-60 group-hover:opacity-100 uppercase tracking-widest">
                          {Array.isArray(project.role) ? project.role.join(' / ') : project.role}
                        </div>
                        <div className="hidden md:block text-xs self-center opacity-60 group-hover:opacity-100 uppercase tracking-widest">{project.year}</div>
                        <div className="hidden md:block text-[10px] md:text-xs self-center opacity-40 group-hover:opacity-100 uppercase tracking-widest text-right">{project.type}</div>
                      </Link>
                      
                      {/* Hover Highlight Color */}
                      <motion.div 
                        initial={false}
                        animate={{ 
                          backgroundColor: hoveredProject === project.id ? hoverColor : 'rgba(255, 255, 255, 0)',
                        }}
                        transition={{ 
                          duration: hoveredProject === project.id ? 0.1 : 1.5,
                          ease: "easeOut"
                        }}
                        className="absolute inset-0 -mx-12 px-12 pointer-events-none"
                      />
                    </motion.div>
                  );
                })}
              </div>

              {/* Hover Preview (Floating Image) */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      rotate: mouseSpeed,
                      x: mousePos.x,
                      y: mousePos.y
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="fixed pointer-events-none z-50 w-64 md:w-96 aspect-video overflow-hidden shadow-2xl"
                    style={{
                      left: 0,
                      top: 0,
                      translateX: '-50%',
                      translateY: '-50%',
                    }}
                  >
                    <img
                      className="w-full h-full object-cover"
                      src={PROJECTS.find(p => p.id === hoveredProject)?.image}
                      alt="Preview"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-1 gap-y-12"
            >
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/work/${project.slug}`}
                  className="group"
                  data-cursor="play"
                >
                  <div className="aspect-video overflow-hidden mb-4 bg-black/5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-medium opacity-40">{project.year}</span>
                      <h3 className="text-xs font-bold uppercase tracking-tight">{project.title}</h3>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-black/40">{project.type}</p>
                    
                    {/* iPhone only details */}
                    <div className="md:hidden space-y-1 pt-1">
                      <p className="text-[9px] uppercase tracking-widest text-black/60 font-bold">
                        {Array.isArray(project.role) ? project.role.join(' / ') : project.role}
                      </p>
                      {!project.hideAwards && (
                        <p className="text-[9px] uppercase tracking-widest text-black/60 font-bold font-mono">
                          Awards: {project.awardCount > 0 ? project.awardCount : '…'}
                        </p>
                      )}
                      {project.links && project.links.length > 0 && (
                        <div className="flex gap-2 pt-1">
                          {project.links.slice(0, 2).map((link, i) => (
                            <span key={i} className="text-[8px] uppercase tracking-widest font-bold underline opacity-40">Link</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>

      {/* CV Section */}
      <div className="h-[1px] w-full bg-black/10" />

      {/* CV Trigger Section */}
      <section className="py-20 px-6 md:px-12 cursor-pointer group" onClick={() => setShowCV(true)}>
        <div className="max-w-[1800px] mx-auto flex items-center justify-center relative">
          <div className="absolute left-0 text-4xl font-light opacity-20 group-hover:opacity-100 transition-opacity">+</div>
          <div className="text-[7.5vw] md:text-[5vw] font-bold uppercase tracking-tighter flex items-center gap-8 group-hover:scale-105 transition-transform">
            <span className="text-black/20">[</span>
            cv
            <span className="text-black/20">]</span>
          </div>
          <div className="absolute right-0 text-4xl font-light opacity-20 group-hover:opacity-100 transition-opacity">+</div>
        </div>
      </section>

      <div className="h-[1px] w-full bg-black/10" />

      {/* Archive Section */}
      <section className="pt-32 pb-8 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex items-baseline justify-between mb-16">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter">Archived</h2>
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter opacity-10">Works</h2>
          </div>

          <div 
            ref={archiveRef}
            onMouseEnter={() => setIsArchiveHovered(true)}
            onMouseLeave={() => setIsArchiveHovered(false)}
            className="flex gap-12 overflow-x-auto pb-12 no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Double the projects for infinite scroll */}
            {[...ARCHIVED_PROJECTS, ...ARCHIVED_PROJECTS].map((project, idx) => (
              <div key={`${project.id}-${idx}`} className="min-w-[300px] md:min-w-[600px] flex flex-col gap-4 relative group/archive">
                <div className="aspect-video overflow-hidden bg-black/5 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/archive:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Awards Overlay */}
                  <AnimatePresence>
                    {project.awards && project.awards.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-black/80 flex items-center justify-center p-6 text-center z-20"
                      >
                        <div className="flex items-center justify-center gap-6 md:gap-8 scale-[0.8] transition-transform origin-center">
                          {project.awards.map((award, i) => (
                            <WreathAward 
                              key={i} 
                              label={award.name} 
                              year={award.year}
                              className="w-[120px] md:w-[160px]"
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                {/* Info Below Image */}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex flex-col">
                    <h3 className="text-sm md:text-base font-bold uppercase tracking-tight leading-tight">{project.title}</h3>
                    <p className="text-[10px] md:text-[12px] uppercase font-bold text-black/60 tracking-tight">
                      {Array.isArray(project.role) ? project.role.join(' / ') : project.role}
                    </p>
                    {project.awards && project.awards.length > 0 && (
                      <div className="mt-1">
                        {project.awards.map((award, i) => (
                          <p key={i} className="text-[10px] md:text-[12px] uppercase font-bold text-black/60 tracking-tight">
                            {award.name} {award.year && `(${award.year})`}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <a 
                    href={project.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1 text-[10px] md:text-[12px] font-bold uppercase tracking-tight hover:opacity-50 transition-opacity whitespace-nowrap pt-1"
                  >
                    Link <ArrowDownRight size={14} className="rotate-[225deg]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          {/* Bottom indicator lines */}
          <div className="flex flex-col items-center mt-16">
            <div className="relative w-full max-w-[600px]">
              {/* Arrow Indicator */}
              <motion.div 
                className="absolute -top-8 text-[12px] z-10 text-black font-bold"
                animate={{ 
                  left: `${scrollProgress * 100}%`,
                  x: '-50%'
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <div className="flex flex-col items-center">
                  <span className="text-[10px] mb-1">{String(Math.round(scrollProgress * (ARCHIVED_PROJECTS.length - 1)) + 1).padStart(2, '0')}</span>
                  <span>▼</span>
                </div>
              </motion.div>

              {/* Clickable & Draggable Area */}
              <div 
                ref={scrollerRef}
                className="flex gap-2 items-end h-16 cursor-pointer relative group"
                onMouseDown={(e) => {
                  setIsDraggingScroller(true);
                  handleScrollerDrag(e);
                }}
                onMouseMove={handleScrollerDrag}
                onMouseUp={() => setIsDraggingScroller(false)}
                onMouseLeave={() => setIsDraggingScroller(false)}
                onTouchStart={(e) => {
                  setIsDraggingScroller(true);
                  handleScrollerDrag(e);
                }}
                onTouchMove={handleScrollerDrag}
                onTouchEnd={() => setIsDraggingScroller(false)}
              >
                {/* Background Bar */}
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-black/10 -translate-y-1/2" />
                
                {/* Ticks and Numbers */}
                <div className="w-full flex justify-between items-end h-full relative">
                  {ARCHIVED_PROJECTS.map((_, i) => {
                    const isActive = Math.round(scrollProgress * (ARCHIVED_PROJECTS.length - 1)) === i;
                    return (
                      <div 
                        key={i} 
                        className="flex flex-col items-center group/tick"
                        onClick={(e) => {
                          e.stopPropagation();
                          scrollToArchiveIndex(i);
                        }}
                      >
                        <span className={`text-[10px] mb-2 font-bold transition-all duration-300 ${isActive ? 'text-black opacity-100 scale-110' : 'text-black/20 opacity-40 group-hover/tick:opacity-100'}`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div 
                          className={`w-[2px] transition-all duration-500 ${isActive ? 'bg-black h-12' : 'bg-black/20 h-6 group-hover/tick:bg-black/40'}`} 
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CV Modal */}
      <CVModal 
        isOpen={showCV} 
        onClose={() => setShowCV(false)} 
      />
    </div>
  );
}
