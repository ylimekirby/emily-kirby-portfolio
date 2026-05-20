import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, RotateCcw } from 'lucide-react';
import RotatePhoneHint from '../components/RotatePhoneHint';
import ControlledVideoPlayer, { VideoPlayerHandle } from '../components/ControlledVideoPlayer';

export default function Player() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const videoRef = useRef<VideoPlayerHandle>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Autoplay with sound enabled by default
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [hasRotated, setHasRotated] = useState(false);
  const [isReadyToPlay, setIsReadyToPlay] = useState(false);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const playbackDelayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // cleanup for playback delay timer
  useEffect(() => {
    return () => {
      if (playbackDelayTimerRef.current) clearTimeout(playbackDelayTimerRef.current);
    };
  }, []);

  // Keyboard Shortcuts: Arrow keys for skipping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videoRef.current) return;
      
      if (e.key === 'ArrowRight') {
        videoRef.current.seekTo(Math.min(videoRef.current.currentTime + 3, duration));
        resetControlsTimer(3000);
      } else if (e.key === 'ArrowLeft') {
        videoRef.current.seekTo(Math.max(videoRef.current.currentTime - 3, 0));
        resetControlsTimer(3000);
      } else if (e.key === ' ' || e.key === 'k') {
        e.preventDefault();
        togglePlay();
        resetControlsTimer(3000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [duration, isPlaying]);

  // Requirement: Control end screen button scale on mobile
  const buttonScaleClass = "transform md:scale-100 scale-[0.8]";

  const resetControlsTimer = (milliSeconds = 3000) => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    
    // Only auto-hide if playing and not ended
    if (isPlaying && !isEnded) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, milliSeconds);
    }
  };

  useEffect(() => {
    resetControlsTimer();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    const handleInteraction = () => resetControlsTimer(3000);
    
    window.addEventListener('mousemove', handleInteraction);
    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videoRef.current) return;
      
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        videoRef.current.seekTo(Math.min(videoRef.current.currentTime + 3, duration));
        handleInteraction();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        videoRef.current.seekTo(Math.max(videoRef.current.currentTime - 3, 0));
        handleInteraction();
      } else if (e.key === ' ' || e.key === 'k') {
        e.preventDefault();
        togglePlay();
        handleInteraction();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPlaying, duration, isEnded]);

  const project = location.state?.project || {
    title: 'Untitled',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-cinematic-shot-of-a-woman-walking-in-the-forest-44186-large.mp4'
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (forceMute?: boolean) => {
    const newMuted = typeof forceMute === 'boolean' ? forceMute : !isMuted;
    setIsMuted(newMuted);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleScrub = (clientX: number, target: HTMLDivElement) => {
    if (videoRef.current && videoRef.current.duration > 0) {
      const rect = target.getBoundingClientRect();
      const clickX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, clickX / rect.width));
      const newTime = percentage * videoRef.current.duration;
      videoRef.current.seekTo(newTime);
      setCurrentTime(newTime);
      if (isEnded && percentage < 0.99) setIsEnded(false);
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
    // In mobile portrait, the container is rotated 90deg, so Y axis becomes the horizontal progress.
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
    if (isEnded && percentage < 0.99) setIsEnded(false);
    resetControlsTimer();
  };

  const handlePlayAgain = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.seekTo(0);
      videoRef.current.play();
      setIsPlaying(true);
      setIsEnded(false);
      resetControlsTimer();
    }
  };

  const handleDownloadVideo = async () => {
    const videoUrl = project.video;
    try {
      const response = await fetch(videoUrl);
      if (!response.ok) throw new Error('Network response was not ok');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `Emily_Kirby_Showreel_2026.mp4`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
      window.open(videoUrl, '_blank');
    }
  };

  const handleRequestFilm = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (slug === 'showreel') {
      handleDownloadVideo();
      return;
    }
    const subject = encodeURIComponent(`Request to see full film: ${project.title}`);
    const body = encodeURIComponent(`Hi Emily,\n\nJust viewed ${project.title}, and was interested in seeing more. Can I request to see the full film?`);
    window.location.href = `mailto:Emily.kirby00@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className={`fixed inset-0 h-[100svh] z-[6000] bg-black flex flex-col overflow-hidden select-none max-md:portrait:w-[100vh] max-md:portrait:h-[100vw] max-md:portrait:top-1/2 max-md:portrait:left-1/2 max-md:portrait:-translate-x-1/2 max-md:portrait:-translate-y-1/2 max-md:portrait:rotate-90 max-md:portrait:origin-center`}>
      {/* Video Container */}
      <div 
        className={`relative flex-1 flex items-center justify-center cursor-pointer bg-black transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => {
          // Requirement: Click anywhere shows UI for 3 seconds
          resetControlsTimer(3000);
          if (showControls) {
            togglePlay();
          }
        }}
      >
        <ControlledVideoPlayer
          ref={videoRef}
          src={project.video}
          muted={isMuted}
          className="w-full h-full object-contain"
          style={{ opacity: isReadyToPlay ? 1 : 0, transition: 'opacity 0.5s ease' }}
          onPlay={() => { setIsReadyToPlay(true); setIsPlaying(true); resetControlsTimer(); }}
          onPause={() => { setIsPlaying(false); setShowControls(true); }}
          onEnded={() => { setIsPlaying(false); setIsEnded(true); setShowControls(true); }}
          onTimeUpdate={(t, d) => { setCurrentTime(t); setDuration(d); }}
        />
      </div>

      {/* Rotation Hint - Only plays once */}
      <AnimatePresence>
        {!hasRotated && (
          <RotatePhoneHint onRotationComplete={() => {
            setIsReady(true);
            
            const startPlayback = () => {
              setHasRotated(true);
              if (!isEnded) {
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
        )}
      </AnimatePresence>

      {/* Controls Overlay */}
      <div className={`absolute inset-0 pointer-events-none z-20 transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`}>
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Center Timecode on Pause */}
              <AnimatePresence mode="wait">
                {!isPlaying && isReadyToPlay && !isEnded && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-white text-[10vw] md:text-[190px] font-bold tracking-tighter tabular-nums leading-none"
                      style={{ mixBlendMode: 'difference' }}
                    >
                      {formatTime(currentTime)}
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

              {isEnded && (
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
                  <button
                    onClick={handlePlayAgain}
                    className="group flex flex-col items-center gap-4 transition-all duration-300 transform md:scale-100 scale-[0.8]"
                  >
                    <div className="w-16 h-16 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
                      <RotateCcw size={24} className="text-white group-hover:text-black transition-colors" />
                    </div>
                    <span className="text-white/60 group-hover:text-white uppercase tracking-[0.3em] text-[10px] font-bold">Play Again</span>
                  </button>

                  <div className="flex flex-col items-center gap-4 transform md:scale-100 scale-[0.8]">
                    <button 
                      onClick={handleRequestFilm}
                      className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 rounded-full"
                    >
                      {slug === 'showreel' ? 'Download' : 'Request Full Video'}
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                      className="text-white/60 hover:text-white uppercase tracking-widest text-sm font-bold transition-colors"
                    >
                      Back to Portfolio
                    </button>
                  </div>
                </motion.div>
              </>
              )}

              {/* Top Controls */}
              <div className="absolute top-0 left-0 w-full p-6 md:p-12 pt-[calc(1.5rem+env(safe-area-inset-top))] flex items-start justify-between pointer-events-none">
                {/* Left Side: Project Title & Request Button */}
                <div className="flex items-center gap-4 pointer-events-auto">
                  <div className="px-6 py-3 border border-white/40">
                    <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">{project.title}</span>
                  </div>
                  <button 
                    onClick={handleRequestFilm}
                    className="px-6 py-3 border border-white/40 text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300"
                  >
                    {slug === 'showreel' ? 'Download' : 'Request Full Video'}
                  </button>
                </div>

                {/* Right Side: Sound & Close */}
                <div className="flex items-center gap-12 pointer-events-auto">
                  <div className="flex items-center gap-4">
                    <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Sound:</span>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleMute(false); resetControlsTimer(3000); }}
                        className={`text-[10px] uppercase tracking-[0.3em] transition-colors ${!isMuted ? 'text-white border-b border-white pb-0.5' : 'text-white/40 hover:text-white'}`}
                      >
                        On
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleMute(true); resetControlsTimer(3000); }}
                        className={`text-[10px] uppercase tracking-[0.3em] transition-colors ${isMuted ? 'text-white border-b border-white pb-0.5' : 'text-white/40 hover:text-white'}`}
                      >
                        Off
                      </button>
                    </div>
                  </div>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                    className="w-12 h-12 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Bottom Controls */}
              <div className="absolute bottom-12 pb-[env(safe-area-inset-bottom)] left-0 w-full px-12">
                <div className="flex items-center gap-8 pointer-events-auto">
                  {/* Play/Pause Button */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); togglePlay(); resetControlsTimer(); }}
                    className="text-white hover:text-white/60 transition-colors"
                  >
                    {isPlaying ? (
                      <div className="w-4 h-4 bg-white" />
                    ) : (
                      <Play size={20} fill="white" />
                    )}
                  </button>

                  {/* Progress Bar */}
                  <div 
                    className="flex-1 h-12 flex items-center relative cursor-pointer group pointer-events-auto"
                    onClick={(e) => { e.stopPropagation(); handleProgressClick(e); resetControlsTimer(); }}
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
      </div>

    </div>
  );
}
