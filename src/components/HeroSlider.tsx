import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import VideoBackground from './VideoBackground';

const SLIDE_DURATION_MS = 6000;

export default function HeroSlider() {
  const navigate = useNavigate();
  const landingProjects = [
    PROJECTS.find(p => p.title === 'Showreel'),
    PROJECTS.find(p => p.title === 'Crack On'),
    PROJECTS.find(p => p.title === 'Fathoms'),
    PROJECTS.find(p => p.title === 'Lobby'),
  ].filter((p): p is typeof PROJECTS[0] => p !== undefined);

  const [activeSection, setActiveSection] = useState(0);
  // The slide we just left stays visible underneath while the new one fades in on top
  const [previousSection, setPreviousSection] = useState<number | null>(null);
  const slideCount = landingProjects.length;
  const nextSection = (activeSection + 1) % slideCount;

  const goTo = (index: number) => {
    if (index === activeSection) return;
    setPreviousSection(activeSection);
    setActiveSection(index);
  };

  const nextSlide = () => goTo(nextSection);

  // Auto-advance every SLIDE_DURATION_MS
  useEffect(() => {
    const id = setTimeout(nextSlide, SLIDE_DURATION_MS);
    return () => clearTimeout(id);
  }, [activeSection]);

  const handleSlideChange = (index: number) => goTo(index);

  const currentProject = landingProjects[activeSection];

  const handleVideoClick = () => {
    navigate(`/player/${currentProject.slug}`, { state: { project: currentProject } });
  };

  return (
    <section className="relative h-screen h-[100svh] w-screen top-0 left-0 overflow-hidden bg-black">
      {/*
        Crossfade without black gaps:
        - the next slide's video is loaded and playing (invisible) before it's needed
        - the previous slide stays fully visible underneath while the new one fades in on top
        - each slide's still image sits behind its video, so a video that's still loading never shows black
      */}
      {landingProjects.map((project, index) => {
        const isActive = index === activeSection;
        const isPrevious = index === previousSection;
        const isNext = index === nextSection;
        if (!isActive && !isPrevious && !isNext) return null;

        // Landing page uses landingVideo if available (Showreel project has a separate hero clip)
        const videoSrc = project.landingVideo ?? project.trailer ?? project.video;

        return (
          <div
            key={project.id}
            className="absolute inset-0 cursor-pointer transition-opacity duration-1000 ease-in-out"
            style={{
              opacity: isActive || isPrevious ? 1 : 0,
              zIndex: isActive ? 2 : isPrevious ? 1 : 0,
              pointerEvents: isActive ? 'auto' : 'none',
            }}
            data-cursor="play"
            onClick={handleVideoClick}
          >
            <img
              src={project.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
            <VideoBackground
              src={videoSrc}
              poster={project.image}
              className="absolute inset-0 w-full h-full object-cover opacity-90"
              startTime={3}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/5" />
          </div>
        );
      })}

      {/* Pagination */}
      <div className="absolute bottom-12 left-0 w-full px-6 md:px-12 z-10">
        <div className="max-w-[1800px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {landingProjects.map((project, index) => (
            <div key={project.id} className="group relative text-left">
              <button
                onClick={() => handleSlideChange(index)}
                className="w-full text-left"
              >
                <div className="h-[1px] w-full bg-white/20 mb-4 overflow-hidden relative">
                  {index === activeSection && (
                    <motion.div
                      key={activeSection}
                      className="absolute inset-0 bg-white"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </div>
              </button>

              <div className="flex gap-4">
                <span className="font-medium text-white/40 text-sm">{project.number}</span>
                <div>
                  <Link
                    to={`/work/${project.slug}`}
                    className={`block text-xs md:text-sm font-bold uppercase tracking-tight text-white transition-opacity ${activeSection === index ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}
                  >
                    {project.title}
                  </Link>
                  <p className="text-[10px] uppercase tracking-widest text-white/30 mt-1 hidden md:block">
                    {project.director}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
