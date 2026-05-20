import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play } from 'lucide-react';
import RotatePhoneHint from './RotatePhoneHint';
import ControlledVideoPlayer, { VideoPlayerHandle } from './ControlledVideoPlayer';

interface ShowreelOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShowreelOverlay({ isOpen, onClose }: ShowreelOverlayProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [hasRotated, setHasRotated] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isReadyToPlay, setIsReadyToPlay] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const videoRef = useRef<VideoPlayerHandle>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const playbackDelayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // cleanup for playback delay timer
  useEffect(() => {
    return () => {
      if (playbackDelayTimerRef.current) clearTimeout(playbackDelayTimerRef.current);
    };
  }, []);

  const resetControlsTimer = (milliSeconds = 3000) => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);

    if (isPlaying && !isEnded) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, milliSeconds);
    }
  };

  const handleDownload = () => {
    const subject = encodeURIComponent('Request: Emily Kirby Showreel 2026');
    const body = encodeURIComponent('Hi Emily,\n\nI\'d like to request a copy of your showreel.');
    window.location.href = `mailto:Emily.kirby00@gmail.com?subject=${subject}&body=${body}`;
  };

  useEffect(() => {
    if (!isOpen) return;
    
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
  }, [isOpen, isPlaying]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videoRef.current || !isOpen) return;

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
  }, [isOpen, duration]);

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleScrub = (clientX: number, target: HTMLDivElement) => {
    if (videoRef.current && duration > 0) {
      const rect = target.getBoundingClientRect();
      const clickX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, clickX / rect.width));
      const newTime = percentage * duration;
      videoRef.current.seekTo(newTime);
      setCurrentTime(newTime);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    handleScrub(e.clientX, e.currentTarget);
  };

  const handleTouchScrub = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || duration <= 0) return;

    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const touch = e.touches[0];
    let percentage = 0;

    // Detection: mobile is < 768px.
    // In mobile portrait, the showreel container is rotated 90deg, so Y axis becomes the horizontal progress.
    if (window.innerWidth < 768) {
      const touchY = touch.clientY;
      percentage = (touchY - rect.top) / rect.height;
    } else {
      const touchX = touch.clientX;
      percentage = (touchX - rect.left) / rect.width;
    }

    percentage = Math.max(0, Math.min(1, percentage));
    const newTime = percentage * duration;
    video.seekTo(newTime);
    setCurrentTime(newTime);
    resetControlsTimer();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Emily Kirby Showreel',
          text: 'Check out Emily Kirby\'s showreel',
          url: 'https://vimeo.com/your-showreel-id', // Replace with actual URL
        });
      } catch (error) {
        console.log('Error sharing', error);
      }
    } else {
      navigator.clipboard.writeText('https://vimeo.com/your-showreel-id');
      alert('Link copied to clipboard!');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`fixed inset-0 h-[100svh] z-[300] bg-black flex flex-col items-center justify-center transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'} max-md:portrait:w-[100vh] max-md:portrait:h-[100vw] max-md:portrait:top-1/2 max-md:portrait:left-1/2 max-md:portrait:-translate-x-1/2 max-md:portrait:-translate-y-1/2 max-md:portrait:rotate-90 max-md:portrait:origin-center`}
        >
          <div className="w-full h-full relative group bg-black">
            <ControlledVideoPlayer
              ref={videoRef}
              muted={isMuted}
              className="w-full h-full object-contain cursor-pointer"
              style={{ opacity: isReadyToPlay ? 1 : 0, transition: 'opacity 0.5s ease' }}
              src="https://player.vimeo.com/video/1193337162?h=56f8f88993"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => { setIsEnded(true); setShowControls(true); }}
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
                  setIsReady(true);
                  
                  const startPlayback = () => {
                    setHasRotated(true);
                    setIsReadyToPlay(true);
                    videoRef.current?.play();
                    setIsPlaying(true);
                    resetControlsTimer(2000);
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
                  EMILY KIRBY — SHOWREEL 2026
                </div>
                <button 
                  onClick={handleShare}
                  className="px-6 py-3 border border-white/20 text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
                >
                  Share Reel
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
                  onClick={onClose}
                  className="w-12 h-12 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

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

            {/* Bottom Controls */}
            <div className="absolute bottom-12 pb-[env(safe-area-inset-bottom)] left-0 w-full px-12">
              <div className="flex items-center gap-8 pointer-events-auto">
                {/* Play/Pause Button */}
                <button 
                  onClick={() => {
                    if (videoRef.current) {
                      if (videoRef.current.paused) videoRef.current.play();
                      else videoRef.current.pause();
                    }
                  }}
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
                  onClick={handleProgressClick}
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

          {/* End Screen — Vimeo: no Play Again, just Request + Close */}
          {isEnded && (
            <>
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
                <div className="flex flex-col items-center gap-4 transform md:scale-100 scale-[0.8]">
                  <button
                    onClick={handleDownload}
                    className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 rounded-full"
                  >
                    Request Showreel
                  </button>
                  <button
                    onClick={onClose}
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
  );
}
