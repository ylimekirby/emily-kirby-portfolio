import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, Project } from '../constants';
import { ArrowLeft, ArrowRight, X, Play, Mail, RotateCcw } from 'lucide-react';
import RotatePhoneHint from '../components/RotatePhoneHint';
import VideoBackground from '../components/VideoBackground';
import ControlledVideoPlayer, { VideoPlayerHandle } from '../components/ControlledVideoPlayer';
import { getVideoType } from '../utils/videoUtils';

interface ProjectDetailProps {
  onContactClick?: () => void;
}

export default function ProjectDetail({ onContactClick }: ProjectDetailProps) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[projectIndex];
  
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [trailerEnded, setTrailerEnded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasRotated, setHasRotated] = useState(false);
  const [isTrailerReady, setIsTrailerReady] = useState(false);
  const [isReadyToPlay, setIsReadyToPlay] = useState(false);
  const videoRef = useRef<VideoPlayerHandle>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const playbackDelayTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // requestAnimationFrame ensures this fires after the browser has painted the
    // new project content, so the reset wins over any native scroll-restoration
    // or layout-shift that happens during the React commit phase.
    const frame = requestAnimationFrame(() => {
      if (containerRef.current) {
        containerRef.current.scrollTop = 0;
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  // cleanup for playback delay timer
  useEffect(() => {
    return () => {
      if (playbackDelayTimerRef.current) clearTimeout(playbackDelayTimerRef.current);
    };
  }, []);

  // Auto-open trailer when navigated here with autoplayTrailer state (e.g. from contact modal)
  useEffect(() => {
    if ((location.state as { autoplayTrailer?: boolean })?.autoplayTrailer) {
      setIsTrailerOpen(true);
    }
  }, [location.state]);

  const resetControlsTimer = (milliSeconds = 3000) => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    
    // Only auto-hide if playing and not ended
    if (isPlaying && !trailerEnded) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, milliSeconds);
    }
  };

  useEffect(() => {
    if (!isTrailerOpen) return;

    resetControlsTimer();
    const handleInteraction = () => resetControlsTimer(3000);

    window.addEventListener('mousemove', handleInteraction);
    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);

    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isTrailerOpen, isPlaying, trailerEnded]);

  // Hide the custom cursor follower when fullscreen is playing and controls are hidden
  useEffect(() => {
    const shouldHide = isTrailerOpen && isPlaying && !showControls;
    document.body.classList.toggle('hide-cursor', shouldHide);
    return () => document.body.classList.remove('hide-cursor');
  }, [isTrailerOpen, isPlaying, showControls]);

  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [galleryProgress, setGalleryProgress] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isHeroTitleAnimated, setIsHeroTitleAnimated] = useState(false);
  const [isInfoExpanded, setIsInfoExpanded] = useState(false);
  const [isCrewExpanded, setIsCrewExpanded] = useState(false);
  const [isCastExpanded, setIsCastExpanded] = useState(false);
  const [isTechExpanded, setIsTechExpanded] = useState(false);

  const archiveRef = useRef<HTMLDivElement>(null);
  const [isArchiveHovered, setIsArchiveHovered] = useState(false);
  const [hoveredArchiveId, setHoveredArchiveId] = useState<string | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startProgress, setStartProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHeroTitleAnimated(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, [slug]);

  // Automated bar / dial logic - Infinite scroller
  useEffect(() => {
    if (!project?.btsGalleries || isGalleryPaused || selectedImage !== null) return;
    const numGalleries = project.btsGalleries.length;

    const interval = setInterval(() => {
      setGalleryProgress((prev) => {
        const next = prev + 0.04; // 3x slower (was 0.12)
        return next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [project, isGalleryPaused, selectedImage]);

  // Update current gallery index based on progress
  useEffect(() => {
    if (!project?.btsGalleries) return;
    const numGalleries = project.btsGalleries.length;
    const normalizedProgress = ((galleryProgress % 100) + 100) % 100;
    const newIndex = Math.floor((normalizedProgress / 100) * numGalleries);
    if (newIndex !== currentGalleryIndex) {
      setCurrentGalleryIndex(newIndex);
    }
  }, [galleryProgress, project, currentGalleryIndex]);

  const handleVolClick = (index: number) => {
    if (!project?.btsGalleries) return;
    const numGalleries = project.btsGalleries.length;
    // Find the closest "index" in the infinite scroller
    const currentBase = Math.floor(galleryProgress / 100) * 100;
    const targetProgress = currentBase + (index / numGalleries) * 100;
    setGalleryProgress(targetProgress);
    setCurrentGalleryIndex(index);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setStartProgress(galleryProgress);
    setIsGalleryPaused(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const sensitivity = 0.2; // Adjust for drag speed
    setGalleryProgress(startProgress - dx * sensitivity);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsGalleryPaused(false);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        setIsGalleryPaused(false);
      }
    };
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, [isDragging]);

  // Keyboard shortcuts for the trailer player
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videoRef.current || !isTrailerOpen) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        videoRef.current.seekTo(Math.min(videoRef.current.currentTime + 3, duration));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        videoRef.current.seekTo(Math.max(videoRef.current.currentTime - 3, 0));
      } else if (e.key === ' ' || e.key === 'k') {
        e.preventDefault();
        if (videoRef.current.paused) videoRef.current.play();
        else videoRef.current.pause();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTrailerOpen, duration]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      const gallery = project?.btsGalleries?.[currentGalleryIndex] || project?.btsImages || [];
      if (e.key === 'ArrowRight') {
        if (selectedImage === gallery.length - 1) {
          if (project?.btsGalleries && currentGalleryIndex < project.btsGalleries.length - 1) {
            const nextGalleryIndex = currentGalleryIndex + 1;
            setCurrentGalleryIndex(nextGalleryIndex);
            setSelectedImage(0);
            const numGalleries = project.btsGalleries.length;
            const currentBase = Math.floor(galleryProgress / 100) * 100;
            setGalleryProgress(currentBase + (nextGalleryIndex / numGalleries) * 100);
          } else {
            const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
            navigate(`/work/${nextProject.slug}`);
            setSelectedImage(null);
          }
        } else {
          setSelectedImage((prev) => (prev! + 1) % gallery.length);
        }
      } else if (e.key === 'ArrowLeft') {
        if (selectedImage === 0) {
          if (project?.btsGalleries && currentGalleryIndex > 0) {
            const prevGalleryIndex = currentGalleryIndex - 1;
            setCurrentGalleryIndex(prevGalleryIndex);
            const prevGallery = project.btsGalleries[prevGalleryIndex];
            setSelectedImage(prevGallery.length - 1);
            const numGalleries = project.btsGalleries.length;
            const currentBase = Math.floor(galleryProgress / 100) * 100;
            setGalleryProgress(currentBase + (prevGalleryIndex / numGalleries) * 100);
          } else {
            const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
            navigate(`/work/${prevProject.slug}`);
            setSelectedImage(null);
          }
        } else {
          setSelectedImage((prev) => (prev! - 1 + gallery.length) % gallery.length);
        }
      } else if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, project, currentGalleryIndex, galleryProgress, projectIndex, navigate]);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Horizontal scroll for bottom gallery
  useEffect(() => {
    const el = archiveRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      el.scrollTo({
        left: el.scrollLeft + e.deltaY,
        behavior: 'auto'
      });
    };

    el.addEventListener('wheel', onWheel);
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  if (!project) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-medium mb-4">Project not found</h1>
          <Link to="/work" className="pill-btn">Back to Work</Link>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/work/showreel`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Emily Kirby — Showreel 2026',
          text: "Check out Emily Kirby's showreel",
          url: shareUrl,
        });
      } catch (_) {}
    } else {
      await navigator.clipboard.writeText(shareUrl);
    }
  };

  const handleRequestFilm = () => {
    if (slug === 'showreel') {
      handleShare();
      return;
    }
    const subject = encodeURIComponent(`Request to see full film: ${project.title}`);
    const body = encodeURIComponent(`Hi Emily,\n\nJust viewed ${project.title}, and was interested in seeing more. Can I request to see the full film?`);
    window.location.href = `mailto:Emily.kirby00@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleScrub = (clientX: number, target: HTMLDivElement) => {
    if (videoRef.current && videoRef.current.duration > 0) {
      const rect = target.getBoundingClientRect();
      const clickX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, clickX / rect.width));
      const newTime = percentage * videoRef.current.duration;
      videoRef.current.seekTo(newTime);
      setCurrentTime(newTime);
      if (trailerEnded && percentage < 0.99) setTrailerEnded(false);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    handleScrub(e.clientX, e.currentTarget);
  };

  const handleTouchScrub = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || video.duration <= 0) return;

    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const touch = e.touches[0];
    let percentage = 0;

    // Detection: mobile is < 768px.
    // In mobile portrait, the trailer container is rotated 90deg, so Y axis becomes the horizontal progress.
    if (window.innerWidth < 768) {
      const touchY = touch.clientY;
      percentage = (touchY - rect.top) / rect.height;
    } else {
      const touchX = touch.clientX;
      percentage = (touchX - rect.left) / rect.width;
    }

    percentage = Math.max(0, Math.min(1, percentage));
    const newTime = percentage * video.duration;
    video.seekTo(newTime);
    setCurrentTime(newTime);
    if (trailerEnded && percentage < 0.99) setTrailerEnded(false);
    resetControlsTimer();
  };

  const handlePlayAgain = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.seekTo(0);
      videoRef.current.play();
      setIsPlaying(true);
      setTrailerEnded(false);
    }
  };


  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    info: false,
    crew: false,
    cast: false,
    tech: false
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const trailerSrc = project.trailer || project.video;
  const isVimeoTrailer = getVideoType(trailerSrc) === 'vimeo';

  return (
    <div key={slug} ref={containerRef} className="absolute top-0 left-0 w-full min-h-screen text-black font-sans bg-[#f0f2f1]">
      {/* 1. Hero Video Section */}
      <section 
        className="h-screen h-[100svh] w-screen relative top-0 left-0 bg-black overflow-hidden cursor-pointer" 
        onClick={() => setIsTrailerOpen(true)}
      >
          <VideoBackground
            src={project.video}
            className="absolute inset-0 w-full h-full"
            startTime={slug === 'crack-on' || slug === 'keep' ? 4 : 0}
          />
          <div className="absolute inset-0 bg-black/10" />
        
        {/* Large Center Title that shrinks */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {!isHeroTitleAnimated && (
            <motion.h1 
              layoutId="project-title"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 1.5, 
                ease: [0.76, 0, 0.24, 1] 
              }}
              className="text-[12vw] md:text-[12vw] text-white font-bold leading-none opacity-90 select-none uppercase tracking-tighter"
            >
              {slug === 'showreel' ? 'EMILY KIRBY' : project.title}
            </motion.h1>
          )}
        </div>

        <div className="absolute bottom-12 left-0 w-full px-6 md:px-12">
          <div className="max-w-[1800px] mx-auto flex items-end justify-between gap-4">
            <div className="flex flex-col gap-2 min-w-0">
               <p className="text-white text-[10px] uppercase tracking-[0.4em] opacity-60">( {project.type} )</p>
               {isHeroTitleAnimated && (
                <motion.h2 
                  layoutId="project-title"
                  className="text-white text-[6vw] sm:text-6xl md:text-8xl font-bold leading-[0.9] uppercase tracking-tighter"
                >
                  {slug === 'showreel' ? 'EMILY KIRBY' : project.title}
                </motion.h2>
               )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-white text-[10px] uppercase tracking-[0.4em] opacity-60 mb-2">DETAILS ↓</p>
              <p className="text-white text-[8vw] sm:text-4xl md:text-6xl font-bold">
                {slug === 'showreel' ? "'26" : project.year}
              </p>
            </div>
          </div>
        </div>

        {/* Play Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0.6, scale: 1 }}
            whileHover={{ opacity: 1, scale: 1.1 }}
            className="w-24 h-24 rounded-full border border-white/60 flex items-center justify-center backdrop-blur-md bg-white/10"
          >
            <Play size={32} fill="white" className="text-white ml-1" />
          </motion.div>
        </div>
        </section>
      {/* Trailer Fullscreen Overlay */}
      <AnimatePresence>
        {isTrailerOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 h-[100svh] z-[1000] bg-black flex flex-col items-center justify-center transition-opacity duration-1000 ${isTrailerReady ? 'opacity-100' : 'opacity-0'} max-md:portrait:w-[100vh] max-md:portrait:h-[100vw] max-md:portrait:top-1/2 max-md:portrait:left-1/2 max-md:portrait:-translate-x-1/2 max-md:portrait:-translate-y-1/2 max-md:portrait:rotate-90 max-md:portrait:origin-center`}
          >
            <div className="w-full h-full relative group bg-black">
              <ControlledVideoPlayer
                ref={videoRef}
                muted={isMuted}
                className="w-full h-full object-contain cursor-pointer"
                style={{ opacity: isReadyToPlay ? 1 : 0, transition: 'opacity 0.5s ease' }}
                src={project.trailer || project.video}
                onEnded={() => setTrailerEnded(true)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={(t, d) => { setCurrentTime(t); setDuration(d); }}
                onClick={() => {
                  if (videoRef.current) {
                    if (videoRef.current.paused) videoRef.current.play();
                    else videoRef.current.pause();
                  }
                }}
              />
            </div>

            {/* Rotation Hint - Only once */}
            <AnimatePresence>
              {!hasRotated && (
                <div className="fixed inset-0 z-[7000] pointer-events-none">
                  <RotatePhoneHint onRotationComplete={() => {
                    setIsTrailerReady(true);

                    const startPlayback = () => {
                      setHasRotated(true);
                      setIsReadyToPlay(true);
                      if (!trailerEnded) {
                        videoRef.current?.play();
                        setIsPlaying(true);
                        resetControlsTimer(2000);
                      }
                    };

                    if (window.innerWidth < 768) {
                      playbackDelayTimerRef.current = setTimeout(startPlayback, 1200);
                    } else {
                      startPlayback();
                    }
                  }} />
                </div>
              )}
            </AnimatePresence>

            {/* Controls Overlay */}
            <AnimatePresence>
              {showControls && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none z-20"
                >
                  {/* Top Navigation Bar */}
                  <div className="absolute top-0 left-0 w-full p-8 md:p-12 pt-[calc(2rem+env(safe-area-inset-top))] flex justify-between items-start pointer-events-none">
                    <div className="flex gap-4 pointer-events-auto">
                      <div className="px-6 py-3 border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                        {project.title}
                      </div>
                      <button 
                        onClick={handleRequestFilm}
                        className="px-6 py-3 border border-white/20 text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
                      >
                        {slug === 'showreel' ? 'Share' : 'Request Full Video'}
                      </button>
                    </div>

                    <div className="flex items-center gap-12 pointer-events-auto">
                      <div className="flex items-center gap-4">
                        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Sound:</span>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setIsMuted(false)}
                            className={`text-[10px] uppercase tracking-[0.3em] transition-colors ${!isMuted ? 'text-white border-b border-white pb-0.5' : 'text-white/40 hover:text-white'}`}
                          >
                            On
                          </button>
                          <button
                            onClick={() => setIsMuted(true)}
                            className={`text-[10px] uppercase tracking-[0.3em] transition-colors ${isMuted ? 'text-white border-b border-white pb-0.5' : 'text-white/40 hover:text-white'}`}
                          >
                            Off
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => setIsTrailerOpen(false)}
                        className="w-12 h-12 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors"
                      >
                        <X size={24} />
                      </button>
                    </div>
                  </div>

                  {/* Lower Third Timecode on Pause */}
                  <AnimatePresence mode="wait">
                    {!isPlaying && !trailerEnded && isReadyToPlay && (
                      <div className="absolute bottom-28 pb-[env(safe-area-inset-bottom)] left-0 w-full px-12 pointer-events-none">
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          className="text-white text-[6vw] md:text-[80px] font-bold tracking-tighter tabular-nums leading-none"
                          style={{ mixBlendMode: 'difference' }}
                        >
                          {formatTime(currentTime)}
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>

                  {/* Bottom Progress Bar */}
                  <div className="absolute bottom-12 pb-[env(safe-area-inset-bottom)] left-0 w-full px-12">
                    <div className="flex items-center gap-8 pointer-events-auto">
                      <button
                        onClick={() => {
                          if (videoRef.current) {
                            if (videoRef.current.paused) videoRef.current.play();
                            else videoRef.current.pause();
                          }
                        }}
                        className="text-white hover:text-white/60 transition-colors"
                      >
                        {isPlaying ? <div className="w-4 h-4 bg-white" /> : <Play size={20} fill="white" />}
                      </button>
                      <div
                        className="flex-1 h-12 flex items-center relative cursor-pointer group pointer-events-auto"
                        onClick={(e) => { e.stopPropagation(); handleProgressClick(e); }}
                        onTouchStart={handleTouchScrub}
                        onTouchMove={handleTouchScrub}
                      >
                        <div className="w-full h-[1px] bg-white/20 relative">
                          <motion.div
                            className="absolute top-0 left-0 h-full bg-white"
                            style={{ width: `${(currentTime / duration) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

              {trailerEnded && (
                <>
                  {/* Requirement: Solid black background overlay behind buttons to hide final frame */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black z-0"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-8 z-10 pointer-events-auto"
                  >
                  {!isVimeoTrailer && (
                    <button
                      onClick={handlePlayAgain}
                      className="group flex flex-col items-center gap-4 transition-all duration-300 transform md:scale-100 scale-[0.8]"
                    >
                      <div className="w-16 h-16 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
                        <RotateCcw size={24} className="text-white group-hover:text-black transition-colors" />
                      </div>
                      <span className="text-white/60 group-hover:text-white uppercase tracking-[0.3em] text-[10px] font-bold">Play Again</span>
                    </button>
                  )}

                  <div className="flex flex-col items-center gap-4 transform md:scale-100 scale-[0.8]">
                    <button
                      onClick={handleRequestFilm}
                      className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 rounded-full"
                    >
                      {slug === 'showreel' ? 'Share' : 'Request Full Film'}
                    </button>
                    <button
                      onClick={() => {
                        setIsTrailerOpen(false);
                        setTrailerEnded(false);
                      }}
                      className="text-white/60 hover:text-white uppercase tracking-widest text-sm font-bold transition-colors"
                    >
                      Back to Project Page
                    </button>
                  </div>
                </motion.div>
              </>
              )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Vol / Title Section */}
      <div className="divider-line" />
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div className="flex flex-col">
              {project.number && (
                <span className="text-[15vw] sm:text-8xl md:text-[12vw] font-bold opacity-10 leading-none tracking-tighter">
                  {slug === 'showreel' ? "'26" : project.number}
                </span>
              )}
              <h2 className="text-[10vw] sm:text-8xl md:text-[10vw] font-bold leading-[0.85] uppercase tracking-tighter mt-4 md:-mt-4 break-words">
                {slug === 'showreel' ? 'EMILY KIRBY' : project.title}
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-12">
               <p className="text-[10px] uppercase tracking-[0.4em] text-black/40">( {slug === 'showreel' ? 'ABOUT WORK' : 'ABOUT SERIES'} )</p>
               <button 
                 onClick={slug === 'showreel' ? onContactClick : handleRequestFilm}
                 className="px-12 py-6 border border-black text-black font-bold uppercase tracking-[0.3em] text-sm hover:bg-black hover:text-white transition-all duration-500 w-full sm:w-auto"
               >
                 {slug === 'showreel' ? 'GET IN TOUCH' : 'REQUEST FULL FILM'}
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Quote & Two-Column Description */}
      <div className="divider-line" />
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex justify-between items-baseline mb-24">
            <p className="text-[10px] uppercase tracking-widest text-black/40">( DESCRIPTION )</p>
            <p className="text-sm font-bold opacity-20">('{project.year.toString().slice(-2)})</p>
          </div>

          <div className="space-y-32">
            {/* Logline */}
            <div className="space-y-12 max-w-6xl">
              <p className="text-[10px] uppercase tracking-widest text-black/40">
                ( {slug === 'showreel' ? 'BIBLIOGRAPHY' : 'LOGLINE'} )
              </p>
              <h3 className={`font-bold leading-[1.1] tracking-tighter opacity-90 ${
                slug === 'showreel' 
                  ? 'text-[32px] md:text-[54px]' 
                  : 'text-4xl md:text-6xl'
              }`}>
                {project.logline || project.quote}
              </h3>
            </div>

            {/* Statement */}
            <div className="space-y-12">
              <p className="text-[10px] uppercase tracking-widest text-black/40">( {project.producersStatement ? "PRODUCERS STATEMENT" : "DIRECTORS STATEMENT"} )</p>
              <div className="columns-1 md:columns-2 gap-12">
                {(project.producersStatement || project.directorsStatement || project.descriptionCol1 + ' ' + project.descriptionCol2).split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm md:text-base leading-relaxed opacity-60 font-medium mb-8">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* 4. BTS Section */}
      {slug !== 'showreel' && (
        <>
          <div className="divider-line" />
          <section className="py-32 px-6 md:px-12 bg-white flex flex-col items-center">
            <div className="max-w-[1400px] w-full mx-auto relative">
              {/* Fullscreen Icon Top Right */}
              <div className="absolute top-0 right-0 z-10">
                <button className="text-black/40 hover:text-black transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col items-center mb-16">
                {/* Design Matched Header */}
                <div className="text-center mb-16">
                  <h2 className="text-[10vw] sm:text-7xl md:text-8xl font-bold uppercase tracking-tight mb-2">Stills & BTS</h2>
                  <p className="text-xl md:text-2xl font-serif italic opacity-60">
                    (Vol.{String(currentGalleryIndex + 1).padStart(2, '0')})
                  </p>
                </div>

                {/* Scroller with Arrows */}
                <div className="w-full flex items-center justify-between gap-4 md:gap-8 mb-2">
                  {/* Left Arrow */}
                  <button 
                    onClick={() => {
                      if (!project.btsGalleries) return;
                      const numGalleries = project.btsGalleries.length;
                      setGalleryProgress(prev => prev - (100 / numGalleries));
                    }}
                    className="text-black/20 hover:text-black transition-colors p-2"
                  >
                    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M30 36L18 24L30 12" />
                    </svg>
                  </button>

                  {/* Timeline Scroller */}
                  <div 
                    className="flex-1 max-w-[1200px] h-32 relative flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                  >
                    <div className="absolute w-full h-[1px] bg-black/20 top-1/2 -translate-y-1/2" />
                    
                    <motion.div 
                      className="absolute flex items-center"
                      style={{ left: '50%' }}
                      animate={{ x: `-${(33.333 + (((galleryProgress % 100) + 100) % 100) * 0.33333)}%` }}
                      transition={isDragging ? { type: 'tween', duration: 0 } : { ease: "linear", duration: 0.03 }}
                    >
                      {/* Render 3 sets for infinite feel */}
                      {[-1, 0, 1].map((offset) => (
                        <div key={offset} className="flex">
                          {project.btsGalleries?.map((_, i) => (
                            <div key={i} className="w-[400px] flex flex-col items-center justify-center relative">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleVolClick(i);
                                }}
                                className={`absolute -top-12 font-mono text-[14px] tracking-tighter transition-all duration-700 hover:text-black ${currentGalleryIndex === i ? 'text-black font-bold scale-125' : 'text-black/30'}`}
                              >
                                {String(i + 1).padStart(2, '0')}
                              </button>
                              <div className="h-4 w-full flex items-center justify-between px-12">
                                {[...Array(11)].map((_, tickIdx) => (
                                  <div 
                                    key={tickIdx} 
                                    className={`w-px transition-all duration-1000 ${
                                      tickIdx === 5 
                                        ? (currentGalleryIndex === i ? 'h-12 bg-black' : 'h-6 bg-black/40') 
                                        : 'h-3 bg-black/20'
                                    }`} 
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </motion.div>
                    
                    {/* Central Indicator */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-20 bg-black z-20" />
                    
                    {/* Edge Fades */}
                    <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
                  </div>

                  {/* Right Arrow */}
                  <button 
                    onClick={() => {
                      if (!project.btsGalleries) return;
                      const numGalleries = project.btsGalleries.length;
                      setGalleryProgress(prev => prev + (100 / numGalleries));
                    }}
                    className="text-black/20 hover:text-black transition-colors p-2"
                  >
                    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 12L30 24L18 36" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* 4x3 Grid for BTS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(project.btsGalleries?.[currentGalleryIndex] || project.btsImages).slice(0, 12).map((img, idx) => (
                  <motion.div 
                    key={`${currentGalleryIndex}-${idx}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: (idx % 4) * 0.1 }}
                    className="aspect-video overflow-hidden bg-black/5 cursor-pointer relative group"
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img 
                      alt="BTS Image" 
                      loading="lazy" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      src={img}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <div className="h-20" /> {/* 20px buffer before footer (h-20 is 80px, but footer has py-4 which is 16px, so let's adjust) */}

      {/* Lightbox with Gaussian Blur */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] bg-white/20 backdrop-blur-[40px] flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            {/* Background Overlay for X and Arrows */}
            <div className="absolute inset-0 pointer-events-none">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
                className="absolute top-8 right-8 text-white bg-black w-12 h-12 flex items-center justify-center hover:opacity-80 transition-all z-10 pointer-events-auto"
              >
                <X size={32} strokeWidth={1.5} />
              </button>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  const gallery = project.btsGalleries?.[currentGalleryIndex] || project.btsImages || [];
                  if (selectedImage === 0) {
                    if (project.btsGalleries && currentGalleryIndex > 0) {
                      // Go to previous gallery in same project
                      const prevGalleryIndex = currentGalleryIndex - 1;
                      setCurrentGalleryIndex(prevGalleryIndex);
                      const prevGallery = project.btsGalleries[prevGalleryIndex];
                      setSelectedImage(prevGallery.length - 1);
                      // Update scroller progress to match
                      const numGalleries = project.btsGalleries.length;
                      const currentBase = Math.floor(galleryProgress / 100) * 100;
                      setGalleryProgress(currentBase + (prevGalleryIndex / numGalleries) * 100);
                    } else {
                      // First image of first gallery, go to previous project
                      const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
                      navigate(`/work/${prevProject.slug}`);
                      setSelectedImage(null);
                    }
                  } else {
                    setSelectedImage((prev) => (prev! - 1 + gallery.length) % gallery.length);
                  }
                }}
                className="absolute left-8 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all group pointer-events-auto"
              >
                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  const gallery = project.btsGalleries?.[currentGalleryIndex] || project.btsImages || [];
                  if (selectedImage === gallery.length - 1) {
                    if (project.btsGalleries && currentGalleryIndex < project.btsGalleries.length - 1) {
                      // Go to next gallery in same project
                      const nextGalleryIndex = currentGalleryIndex + 1;
                      setCurrentGalleryIndex(nextGalleryIndex);
                      setSelectedImage(0);
                      // Update scroller progress to match
                      const numGalleries = project.btsGalleries.length;
                      const currentBase = Math.floor(galleryProgress / 100) * 100;
                      setGalleryProgress(currentBase + (nextGalleryIndex / numGalleries) * 100);
                    } else {
                      // Last image of last gallery (or only gallery), go to next project
                      const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
                      navigate(`/work/${nextProject.slug}`);
                      setSelectedImage(null);
                    }
                  } else {
                    setSelectedImage((prev) => (prev! + 1) % gallery.length);
                  }
                }}
                className="absolute right-8 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all group pointer-events-auto"
              >
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <motion.div 
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-[75vw] h-[75vh] relative flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={(project.btsGalleries?.[currentGalleryIndex] || project.btsImages)[selectedImage]} 
                alt="BTS Fullscreen"
                className="max-w-full max-h-full object-contain shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Credits & Tech Details Section */}
      {slug !== 'showreel' && (
        <>
          <div className="divider-line" />
          <section className="py-32 px-6 md:px-12">
            <div className="max-w-[1800px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                {/* Column 1: Info */}
                <div className="space-y-8">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between md:block">
                      <p className="text-[8px] uppercase tracking-[0.4em] text-black/40">( INFO )</p>
                      <button 
                        onClick={() => setIsInfoExpanded(!isInfoExpanded)}
                        className="md:hidden text-[10px] uppercase tracking-widest font-bold"
                      >
                        {isInfoExpanded ? 'Close [-]' : 'Open [+]'}
                      </button>
                    </div>
                    
                    <AnimatePresence initial={true}>
                      {(isInfoExpanded || window.innerWidth >= 768) && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-6 overflow-hidden"
                        >
                          <div className="space-y-1">
                            <p className="text-[10px] uppercase tracking-widest opacity-40">Created By</p>
                            <p className="text-xl md:text-2xl font-bold leading-tight uppercase tracking-tight">{project.createdBy || 'Emily Kirby'}</p>
                          </div>
                          {project.genre && (
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase tracking-widest opacity-40">Genre</p>
                              <p className="text-xl md:text-2xl font-bold leading-tight uppercase tracking-tight">{project.genre}</p>
                            </div>
                          )}
                          {project.runTime && (
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase tracking-widest opacity-40">Run Time</p>
                              <p className="text-xl md:text-2xl font-bold leading-tight uppercase tracking-tight">{project.runTime}</p>
                            </div>
                          )}
                          <div className="space-y-1">
                            <p className="text-[10px] uppercase tracking-widest opacity-40">Year</p>
                            <p className="text-xl md:text-2xl font-bold leading-tight uppercase tracking-tight">{project.year}</p>
                          </div>
                          {project.links && project.links.length > 0 && (
                            <div className="space-y-1 pt-4">
                              <p className="text-[10px] uppercase tracking-widest opacity-40">Links</p>
                              <div className="flex flex-col gap-2">
                                {project.links.map((link, i) => {
                                  let label = 'Link';
                                  if (link.includes('imdb.com')) label = 'IMDB';
                                  else if (link.includes('instagram.com')) label = 'Instagram';
                                  else if (link.includes('youtube.com') || link.includes('youtu.be')) label = 'YouTube';
                                  else if (link.includes('vimeo.com')) label = 'Vimeo';
                                  
                                  return (
                                    <a key={i} href={link} target="_blank" rel="noopener noreferrer" className="text-sm font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">
                                      {label}
                                    </a>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Column 2: Crew */}
                <div className="space-y-8">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between md:block">
                      <p className="text-[8px] uppercase tracking-[0.4em] text-black/40">( CREW )</p>
                      <button 
                        onClick={() => setIsCrewExpanded(!isCrewExpanded)}
                        className="md:hidden text-[10px] uppercase tracking-widest font-bold"
                      >
                        {isCrewExpanded ? 'Close [-]' : 'Open [+]'}
                      </button>
                    </div>
                    
                    <AnimatePresence initial={true}>
                      {(isCrewExpanded || window.innerWidth >= 768) && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-6 overflow-hidden"
                        >
                          {project.credits.length > 0 ? (
                            project.credits[0].items.map((item, i) => (
                              <div key={i} className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">{item.role}</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">{item.name}</p>
                              </div>
                            ))
                          ) : (
                            <>
                              <div className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">Director</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">{project.director}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">Role</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">
                                  {Array.isArray(project.role) ? project.role.join(' / ') : project.role}
                                </p>
                              </div>
                            </>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Column 3: Cast */}
                <div className="space-y-8">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between md:block">
                      <p className="text-[8px] uppercase tracking-[0.4em] text-black/40">( CAST )</p>
                      <button 
                        onClick={() => setIsCastExpanded(!isCastExpanded)}
                        className="md:hidden text-[10px] uppercase tracking-widest font-bold"
                      >
                        {isCastExpanded ? 'Close [-]' : 'Open [+]'}
                      </button>
                    </div>
                    
                    <AnimatePresence initial={true}>
                      {(isCastExpanded || window.innerWidth >= 768) && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-6 overflow-hidden"
                        >
                          {project.cast && project.cast.length > 0 ? (
                            project.cast.map((item, i) => (
                              <div key={i} className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">{item.role}</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">{item.name}</p>
                              </div>
                            ))
                          ) : (
                            <p className="text-[10px] uppercase tracking-widest opacity-40 italic">No cast listed</p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Column 4: Tech Details */}
                <div className="space-y-8">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between md:block">
                      <p className="text-[8px] uppercase tracking-[0.4em] text-black/40">( TECH DETAILS )</p>
                      <button 
                        onClick={() => setIsTechExpanded(!isTechExpanded)}
                        className="md:hidden text-[10px] uppercase tracking-widest font-bold"
                      >
                        {isTechExpanded ? 'Close [-]' : 'Open [+]'}
                      </button>
                    </div>
                    
                    <AnimatePresence initial={true}>
                      {(isTechExpanded || window.innerWidth >= 768) && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-6 overflow-hidden"
                        >
                          {project.technicalDetails ? (
                            <>
                              <div className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">Original Production format</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">{project.technicalDetails.format}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">Original Language</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">{project.technicalDetails.language}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">Original Aspect Ratio</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">{project.technicalDetails.aspectRatio}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest opacity-40">Sound</p>
                                <p className="text-[12px] font-bold uppercase tracking-widest opacity-80">{project.technicalDetails.sound}</p>
                              </div>
                            </>
                          ) : (
                            <p className="text-[10px] uppercase tracking-widest opacity-40 italic">No technical details listed</p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* 6. Awards Section */}
      {slug !== 'showreel' && !project.hideAwards && (
        <>
          <div className="divider-line" />
          <section className="pt-16 pb-32 px-6 md:px-12">
            <div className="max-w-[1800px] mx-auto">
              <div className="flex items-baseline justify-between mb-24">
                <h2 className="text-[10vw] sm:text-5xl md:text-6xl font-bold uppercase tracking-tighter">Awards</h2>
                <span className="text-2xl md:text-4xl font-bold opacity-20">({project.awardCount > 0 ? project.awardCount : '…'})</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-16 md:gap-24">
                {project.awardDetails.length > 0 ? (
                  project.awardDetails.map((award, i) => (
                    <div key={i} className="flex flex-col items-center text-center space-y-4 group max-w-[350px]">
                      {/* Laurel Wreath Frame with Logo */}
                      <div className="relative w-64 md:w-80 aspect-[1475/802] flex items-center justify-center">
                        {/* SVG Wreath in Background (skipped when the logo has its own laurels) */}
                        {!award.hasOwnWreath && (
                        <svg
                          viewBox="0 0 1475.4 801.7"
                          className="absolute inset-0 w-full h-full fill-black opacity-100 z-0"
                          preserveAspectRatio="xMidYMid meet"
                        >
                          <path d="m334.46 49.002c-18.278 12.277-38.479 27.48-54.76 44.437-28.887 30.086-57.536 64.004-82.159 97.941-16.634 22.926-38.215 57.715-50.006 83.305-15.691 34.056-24.985 57.915-33.597 95.332-12.132 52.713-10.459 106.81 1.863 157.81 18.129 75.031 76.15 137.81 134.13 188.77 45.358 39.863 106.34 65.942 159.92 85.098l5.5363-14.63c-53.09-18.97-109.36-44.31-152.83-82.56-55.92-49.21-107.57-109.22-129.85-180.73-13.57-43.53-16.72-91.29-9.6-137.54 6.2375-40.516 21.918-81.121 37.193-118.04 12.558-30.349 27.2-53.991 45.06-78.892 22.645-31.574 47.529-62.365 73.981-90.48 17.123-18.199 40.023-34.629 58.415-46.982z" />
                          <path d="m311.24 756.98s-37.634-11.898-67.5-8.3929c-47.415 5.5642-51.786 35-51.786 35s19.022 11.809 59.821 7.3214c47.796-5.2574 59.464-33.929 59.464-33.929z" />
                          <path d="m247.15 713.02s-31.716-15.044-61.786-14.821c-52.058 0.38562-55.179 28.036-55.179 28.036s18.843 13.595 60.536 13.036c48.08-0.64498 56.429-26.25 56.429-26.25z" />
                          <path d="m199.74 666.79s-30.157-26.43-59.326-33.739c-50.498-12.653-67.224 16.73-67.224 16.73s18.771 22.52 59.277 32.411c46.711 11.406 67.273-15.402 67.273-15.402z" />
                          <path d="m146.2 595.58s-25.79-27.185-61.094-38.032c-46.073-14.156-67.729 13.636-68.361 14.331 0 0 18.879 23.762 58.267 34.179 52.832 13.973 71.188-10.478 71.188-10.478z" />
                          <path d="m120.7 538.91s-24.019-36.576-59.844-53.84c-34.801-16.78-60.225-2.49-60.856-1.93 0 0 17.877 32.67 50.767 48.325 44.687 21.271 69.938 7.4411 69.938 7.4412z" />
                          <path d="m112.96 489.18c-12.82-12.06-13.775-44.84-32.099-71.44-25.563-37.11-67.73-34.42-68.361-34.07 0 0 4.5142 46.234 36.481 74.178 33.973 29.697 63.978 31.335 63.978 31.335z" />
                          <path d="m109.42 411.25s1.2445-40.185-9.3525-70.701c-14.783-42.569-55.138-50.926-55.839-50.759 0 0-6.5444 45.519 16.848 80.952 24.861 37.657 48.344 40.507 48.344 40.507z" />
                          <path d="m126.51 335.94s8.0495-33.735 3.9716-65.78c-6.1462-48.297-43.73-58.521-44.448-58.451 0 0-12.884 44.733 5.4449 83.031 19.479 40.702 35.031 41.2 35.031 41.2z" />
                          <path d="m159.62 255.08s13.089-30.516 11.412-62.775c-2.3279-44.771-32.665-63.685-33.385-63.711 0 0-29.251 26.374-12.451 83.145 10.191 34.437 34.425 43.342 34.425 43.342z" />
                          <path d="m201.74 188.6s19.451-29.962 24.832-61.814c5.0517-29.903-7.0803-62.481-9.7885-65.475 0 0-31.65 13.91-30.465 67.294 0.79711 35.905 15.422 59.995 15.422 59.995z" />
                          <path d="m253.49 124.45s23.192-24.697 29.233-58.466c5-27.984-0.04-58.394-5.31-65.984 0 0-30.25 18.795-32.448 66.327-1.6587 35.875 6.1262 52.95 8.5253 58.127z" />
                          <path d="m291.03 85.107s44.199 1.5969 66.166-11.157c24.589-14.276 48.719-45.263 50.623-54.309 0 0-38.712-16.975-74.806 14.032-27.242 23.402-39.862 46.137-41.983 51.434z" />
                          <path d="m242.33 138.43s21.141-24.752 57.469-31.147c28.002-4.9287 49.529-0.37797 63.35 7.6753 0 0-21.322 27.318-62.19 31.084-35.762 3.2949-53.376-5.3854-58.63-7.6124z" />
                          <path d="m198.64 195.5s20.13-23.742 56.459-30.136c28.002-4.9287 41.448 0.12711 55.269 8.1804 0 0-17.029 26.056-57.897 29.821-35.762 3.2949-48.578-5.638-53.832-7.8649z" />
                          <path d="m156.23 269.95s18.805-29.262 52.808-43.562c34.843-14.654 52.739-7.6569 67.725-2.0626-4.7791 7.1686-24.337 37.05-56.046 46.02-34.557 9.7763-58.932 0.90881-64.487-0.39556z" />
                          <path d="m131.06 336.07s16.664-30.532 49.556-47.228c33.706-17.109 52.056-11.41 67.404-6.9021-4.254 7.4921-21.624 38.696-52.61 49.912-33.77 12.223-58.716 5.1223-64.35 4.2186z" />
                          <path d="m117.84 414.65c14.421-18.489 22.261-38.366 44.449-58.149 27.336-24.373 50.792-16.603 66.711-15.029-7.8365 14.719-19.603 38.003-43.92 55.546-29.126 21.011-61.536 17.473-67.24 17.633z" />
                          <path d="m119.63 487.05c12.262-19.986 18.081-35.565 37.916-57.707 24.437-27.278 47.605-22.435 63.6-22.652-6.1404 15.503-16.49 38.695-38.692 58.849-26.592 24.138-57.175 20.713-62.824 21.51z" />
                          <path d="m135.4 544.78c18.448-28.481 16.12-34.927 34.176-58.542 19.392-25.362 43.885-24.665 59.811-26.165-4.8772 15.946-12.165 37.517-32.837 59.237-22.045 23.163-44.975 20.181-61.149 25.47z" />
                          <path d="m165.71 601.35c11.63-25.198 9.6219-40.933 20.286-58.794 17.442-29.213 34.541-30.474 50.467-31.973-12.703 36.396-9.762 36.564-23.746 58.732-13.607 21.571-32.096 24.474-47.007 32.036z" />
                          <path d="m202.25 648.92c6.628-26.95-0.10184-35.197 6.973-54.76 11.571-31.996 28.119-36.484 43.469-40.983-1.7651 21.479 0.89983 35.106-11.139 58.387-8.5015 16.44-26.101 27.098-39.303 37.356z" />
                          <path d="m275.9 596.01s13.293 25.664 8.8773 55.408c-6.2559 42.144-28.777 48.458-28.777 48.458s-12.827-19.155-11.523-58.022c1.3924-41.516 31.423-45.845 31.423-45.845z" />
                          <path d="m323.88 638.94s13.303 25.984 10.393 55.914c-3.7305 38.356-24.736 47.953-24.736 47.953s-13.232-21.412-13.796-53.728c-0.86041-49.346 28.14-50.138 28.14-50.138z" />
                          <path d="m1140.9 49.002c18.278 12.277 38.479 27.48 54.76 44.437 28.887 30.086 57.536 64.004 82.159 97.941 16.634 22.926 38.215 57.715 50.006 83.305 15.691 34.056 24.985 57.915 33.597 95.332 12.132 52.713 10.46 106.81-1.863 157.81-18.129 75.031-76.15 137.81-134.13 188.77-45.358 39.863-106.34 65.942-159.92 85.098l-5.5-14.62c53.098-18.982 109.37-44.319 152.84-82.572 55.917-49.203 107.56-109.21 129.85-180.73 13.566-43.531 16.716-91.295 9.5968-137.54-6.2375-40.516-21.918-81.121-37.193-118.04-12.558-30.349-27.2-53.991-45.06-78.892-22.645-31.574-47.529-62.365-73.981-90.48-17.123-18.199-40.023-34.629-58.415-46.982z" />
                          <path d="m1164.2 756.98s37.634-11.898 67.5-8.3929c47.415 5.5642 51.786 35 51.786 35s-19.022 11.809-59.822 7.3214c-47.796-5.2574-59.464-33.929-59.464-33.929z" />
                          <path d="m1228.2 713.02s31.716-15.044 61.786-14.821c52.058 0.38562 55.179 28.036 55.179 28.036s-18.843 13.595-60.536 13.036c-48.08-0.64498-56.429-26.25-56.429-26.25z" />
                          <path d="m1275.7 666.79s30.157-26.43 59.326-33.739c50.498-12.653 67.224 16.73 67.224 16.73s-18.771 22.52-59.277 32.411c-46.711 11.406-67.273-15.402-67.273-15.402z" />
                          <path d="m1329.2 595.58s25.79-27.185 61.094-38.032c46.073-14.156 67.729 13.636 68.361 14.331 0 0-18.879 23.762-58.266 34.179-52.832 13.973-71.188-10.478-71.188-10.478z" />
                          <path d="m1354.7 538.91s24.019-36.576 59.844-53.84c34.806-16.774 60.229-2.4885 60.861-1.9259 0 0-17.877 32.67-50.767 48.325-44.687 21.271-69.938 7.4411-69.938 7.4412z" />
                          <path d="m1362.4 489.18c12.817-12.059 13.774-44.838 32.098-71.441 25.563-37.111 67.729-34.419 68.36-34.072 0 0-4.5142 46.234-36.481 74.178-33.973 29.697-63.978 31.335-63.978 31.335z" />
                          <path d="m1366 411.25s-1.2445-40.185 9.3525-70.701c14.783-42.569 55.138-50.926 55.839-50.759 0 0 6.5444 45.519-16.848 80.952-24.86 37.657-48.344 40.507-48.344 40.507z" />
                          <path d="m1348.9 335.94s-8.0496-33.735-3.9716-65.78c6.1462-48.297 43.73-58.521 44.448-58.451 0 0 12.884 44.733-5.4449 83.031-19.479 40.702-35.031 41.2-35.031 41.2z" />
                          <path d="m1315.8 255.08s-13.089-30.516-11.412-62.775c2.3279-44.771 32.665-63.685 33.385-63.711 0 0 29.251 26.374 12.451 83.145-10.191 34.437-34.425 43.342-34.425 43.342z" />
                          <path d="m1273.6 188.6s-19.451-29.962-24.832-61.814c-5.0516-29.903 7.0803-62.481 9.7885-65.475 0 0 31.65 13.91 30.465 67.294-0.7971 35.905-15.422 59.995-15.422 59.995z" />
                          <path d="m1221.9 124.45s-23.192-24.697-29.233-58.466c-5.0068-27.989 0.034-58.399 5.3103-65.989 0 0 30.25 18.795 32.448 66.327 1.6588 35.875-6.1261 52.95-8.5252 58.127z" />
                          <path d="m1184.4 85.107s-44.199 1.5969-66.166-11.157c-24.589-14.276-48.719-45.263-50.623-54.309 0 0 38.712-16.975 74.806 14.032 27.242 23.402 39.862 46.137 41.983 51.434z" />
                          <path d="m1233.1 138.43s-21.141-24.752-57.469-31.147c-28.002-4.9287-49.529-0.37797-63.35 7.6753 0 0 21.322 27.318 62.19 31.084 35.762 3.2949 53.376-5.3854 58.63-7.6124z" />
                          <path d="m1276.7 195.5s-20.13-23.742-56.459-30.136c-28.002-4.9287-41.448 0.12711-55.269 8.1804 0 0 17.029 26.056 57.897 29.821 35.762 3.2949 48.578-5.638 53.832-7.8649z" />
                          <path d="m1319.2 269.95s-18.805-29.262-52.808-43.562c-34.843-14.654-52.739-7.6569-67.725-2.0626 4.779 7.1686 24.337 37.05 56.046 46.02 34.557 9.7763 58.932 0.90881 64.487-0.39556z" />
                          <path d="m1344.3 336.07s-16.664-30.532-49.556-47.228c-33.706-17.109-52.056-11.41-67.404-6.9021 4.254 7.4921-21.624 38.696-52.61 49.912-33.77 12.223-58.716 5.1223 64.35 4.2186z" />
                          <path d="m1357.5 414.65c-14.421-18.489-22.261-38.366-44.449-58.149-27.336-24.373-50.792-16.603-66.711-15.029 7.8366 14.719 19.603 38.003 43.92 55.546 29.126 21.011 61.536 17.473 67.24 17.633z" />
                          <path d="m1355.8 487.05c-12.262-19.986-18.081-35.565-37.916-57.707-24.437-27.278-47.605-22.435-63.6-22.652 6.1404 15.503 16.49 38.695 38.692 58.849 26.592 24.138 57.174 20.713 62.824 21.51z" />
                          <path d="m1340 544.78c-18.448-28.481-16.12-34.927-34.176-58.542-19.392-25.362-43.885-24.665-59.811-26.165 4.8772 15.946 12.166 37.517 32.837 59.237 22.045 23.163 44.975 20.181 61.149 25.47z" />
                          <path d="m1309.7 601.35c-11.63-25.198-9.6218-40.933-20.286-58.794-17.442-29.213-34.541-30.474-50.467-31.973 12.703 36.396 9.7621 36.564 23.746 58.732 13.607 21.571 32.096 24.474 47.007 32.036z" />
                          <path d="m1273.1 648.92c-6.6279-26.95 0.1019-35.197-6.973-54.76-11.571-31.996-28.119-36.484-43.469-40.983 1.7651 21.479-0.8999 35.106 11.139 58.387 8.5015 16.44 26.101 27.098 39.303 37.356z" />
                          <path d="m1199.5 596.01s-13.293 25.664-8.8773 55.408c6.2559 42.144 28.777 48.458 28.777 48.458s12.827-19.155 11.523-58.022c-1.3925-41.516-31.423-45.845-31.423-45.845z" />
                          <path d="m1151.5 638.94s-13.303 25.984-10.392 55.914c3.7305 38.356 24.736 47.953 24.736 47.953s13.232-21.412 13.796-53.728c0.8605-49.346-28.14-50.138-28.14-50.138z" />
                        </svg>
                        )}

                        {/* Festival Logo Perfectly Centered Inside */}
                        <div className="absolute inset-0 flex items-center justify-center z-10 p-4">
                          <div className={`${award.hasOwnWreath ? 'w-full' : 'w-[45%] md:w-[40%]'} flex items-center justify-center`}>
                            {award.icon.startsWith('http') || award.icon.startsWith('/') ? (
                              <img 
                                src={award.icon} 
                                alt={award.label} 
                                className="w-full h-auto object-contain"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <span className="text-3xl md:text-4xl font-bold tracking-tighter uppercase grayscale">{award.icon}</span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Metadata Below */}
                      <div className="mt-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/30 mb-1">{award.count}</p>
                        <p className="text-[10px] uppercase tracking-[0.15em] text-black/50 leading-relaxed max-w-[280px] mx-auto">
                          {award.label} 
                          {award.subLabel && <span className="block mt-1 font-medium opacity-80">{award.subLabel}</span>}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-20 border border-dashed border-black/10 flex items-center justify-center">
                    <p className="text-[10px] uppercase tracking-[0.4em] opacity-20">Entering festival circuit in 2026</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </>
      )}

      {/* 7. More Work Horizontal Gallery */}
      <div className="divider-line" />
      <section className="pt-32 pb-12 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-16 gap-8 md:gap-0">
            <div className="flex items-baseline gap-4">
              <h2 className="text-[10vw] sm:text-7xl md:text-[10vw] font-bold uppercase tracking-tighter">More</h2>
              <h2 className="text-[10vw] sm:text-7xl md:text-[10vw] font-bold uppercase tracking-tighter opacity-10">Work</h2>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  if (archiveRef.current) {
                    archiveRef.current.scrollBy({ left: -400, behavior: 'smooth' });
                  }
                }}
                className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={() => {
                  if (archiveRef.current) {
                    archiveRef.current.scrollBy({ left: 400, behavior: 'smooth' });
                  }
                }}
                className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div
            ref={archiveRef}
            onMouseEnter={() => setIsArchiveHovered(true)}
            onMouseLeave={() => setIsArchiveHovered(false)}
            className="flex gap-12 overflow-x-auto pb-24 no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {PROJECTS.filter(p => p.slug !== slug).map((proj) => (
              <Link
                key={proj.id}
                to={`/work/${proj.slug}`}
                onClick={(e) => e.stopPropagation()}
                onMouseEnter={() => setHoveredArchiveId(proj.id)}
                onMouseLeave={() => setHoveredArchiveId(null)}
                className={`min-w-[70vw] md:min-w-[600px] group flex flex-col gap-6 relative transition-all duration-500 cursor-pointer no-underline ${
                  hoveredArchiveId && hoveredArchiveId !== proj.id ? 'scale-95 opacity-40' : 'scale-100 opacity-100'
                }`}
              >
                <div className="aspect-video overflow-hidden bg-black/5 relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                <div className="flex justify-center items-baseline">
                  <h4 className="text-xs font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">{proj.title} | {proj.type}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 md:py-4 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto flex flex-col md:grid md:grid-cols-3 items-center gap-6 md:gap-0">
          <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 md:opacity-100">
            © 2026 EMILY KIRBY · EK
          </p>
          <div className="flex justify-center">
            <button
              onClick={onContactClick}
              className="text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity"
            >
              Contact
            </button>
          </div>
          <div className="flex justify-end">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                document.documentElement.scrollTop = 0;
                document.body.scrollTop = 0;
                if (containerRef.current) containerRef.current.scrollTop = 0;
              }}
              className="text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity flex items-center gap-2"
            >
              <span className="text-sm">↑</span> Back to top
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
