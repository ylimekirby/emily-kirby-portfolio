import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { getVideoType, getYouTubeId } from '../utils/videoUtils';

export interface VideoPlayerHandle {
  play(): void;
  pause(): void;
  seekTo(time: number): void;
  setMuted(muted: boolean): void;
  readonly currentTime: number;
  readonly duration: number;
  readonly paused: boolean;
}

interface Props {
  src: string;
  muted?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
  onTimeUpdate?: (time: number, duration: number) => void;
  onClick?: () => void;
}

// Singleton YouTube API loader — avoids double-loading the script
let ytApiPromise: Promise<void> | null = null;
function loadYouTubeApi(): Promise<void> {
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    if (window.YT?.Player) { resolve(); return; }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(script);
  });
  return ytApiPromise;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const ControlledVideoPlayer = forwardRef<VideoPlayerHandle, Props>(
  ({ src, muted = false, className, style, onPlay, onPause, onEnded, onTimeUpdate, onClick }, ref) => {
    const type = getVideoType(src);

    // For direct <video>
    const videoRef = useRef<HTMLVideoElement>(null);
    // For YouTube iframe container
    const containerRef = useRef<HTMLDivElement>(null);
    const ytRef = useRef<any>(null);
    const ytPollRef = useRef<number | null>(null);
    const pendingPlayRef = useRef(false);

    // Cached state for synchronous reads via handle
    const ctRef = useRef(0);
    const durRef = useRef(0);
    const pausedRef = useRef(true);

    // Stable callback refs — avoids re-initialising player when callbacks change
    const onPlayRef = useRef(onPlay);
    const onPauseRef = useRef(onPause);
    const onEndedRef = useRef(onEnded);
    const onTimeUpdateRef = useRef(onTimeUpdate);
    useEffect(() => { onPlayRef.current = onPlay; }, [onPlay]);
    useEffect(() => { onPauseRef.current = onPause; }, [onPause]);
    useEffect(() => { onEndedRef.current = onEnded; }, [onEnded]);
    useEffect(() => { onTimeUpdateRef.current = onTimeUpdate; }, [onTimeUpdate]);

    // Expose imperative handle
    useImperativeHandle(ref, () => ({
      play: () => {
        pausedRef.current = false;
        if (type === 'direct') videoRef.current?.play().catch(() => {});
        else if (type === 'youtube') {
          // If the YT player isn't ready yet, queue the command for onReady
          if (ytRef.current) ytRef.current.playVideo();
          else pendingPlayRef.current = true;
        }
      },
      pause: () => {
        pausedRef.current = true;
        if (type === 'direct') videoRef.current?.pause();
        else if (type === 'youtube') ytRef.current?.pauseVideo();
      },
      seekTo: (time: number) => {
        ctRef.current = time;
        if (type === 'direct' && videoRef.current) videoRef.current.currentTime = time;
        else if (type === 'youtube') ytRef.current?.seekTo(time, true);
      },
      setMuted: (m: boolean) => {
        if (type === 'direct' && videoRef.current) videoRef.current.muted = m;
        else if (type === 'youtube') m ? ytRef.current?.mute() : ytRef.current?.unMute();
      },
      get currentTime() { return ctRef.current; },
      get duration() { return durRef.current; },
      get paused() { return pausedRef.current; },
    }));

    // Sync muted prop changes into the player
    useEffect(() => {
      if (type === 'direct' && videoRef.current) videoRef.current.muted = muted;
      else if (type === 'youtube') muted ? ytRef.current?.mute() : ytRef.current?.unMute();
    }, [muted, type]);

    // YouTube player init
    useEffect(() => {
      if (type !== 'youtube') return;
      let alive = true;
      const ytId = getYouTubeId(src);

      loadYouTubeApi().then(() => {
        if (!alive || !containerRef.current) return;

        const stopPoll = () => {
          if (ytPollRef.current) { clearInterval(ytPollRef.current); ytPollRef.current = null; }
        };

        const startPoll = (player: any) => {
          stopPoll();
          ytPollRef.current = window.setInterval(() => {
            if (!alive) return;
            const t = player.getCurrentTime?.() ?? 0;
            const d = player.getDuration?.() ?? 0;
            ctRef.current = t;
            durRef.current = d;
            onTimeUpdateRef.current?.(t, d);
          }, 250);
        };

        const player = new window.YT.Player(containerRef.current, {
          videoId: ytId,
          width: '100%',
          height: '100%',
          playerVars: {
            controls: 0,
            showinfo: 0,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            cc_load_policy: 0,
            disablekb: 1,
            fs: 0,
            enablejsapi: 1,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (!alive) return;
              const iframe = player.getIframe?.();
              if (iframe) {
                // Overscan: extend the iframe 60px beyond the wrapper on every side.
                // YouTube's logo and gradient overlays are pinned to the iframe's
                // edges, so they land outside the wrapper's overflow:hidden clip.
                // The click-capture div (inset:0) still intercepts all pointer events.
                iframe.style.position = 'absolute';
                iframe.style.top = '-60px';
                iframe.style.left = '-60px';
                iframe.style.width = 'calc(100% + 120px)';
                iframe.style.height = 'calc(100% + 120px)';
                iframe.style.border = 'none';
                // Cut off every input pathway YouTube's UI can respond to
                iframe.style.pointerEvents = 'none';
                iframe.setAttribute('tabindex', '-1');
                iframe.addEventListener('focus', () => iframe.blur());
              }
              durRef.current = player.getDuration?.() ?? 0;
              if (muted) player.mute();
              // Execute any play() call that arrived before the player was ready
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                player.playVideo();
              }
            },
            onStateChange: (e: any) => {
              if (!alive) return;
              // 1 = playing, 2 = paused, 0 = ended
              if (e.data === 1) {
                pausedRef.current = false;
                durRef.current = player.getDuration?.() ?? 0;
                onPlayRef.current?.();
                startPoll(player);
              } else if (e.data === 2) {
                pausedRef.current = true;
                stopPoll();
                onPauseRef.current?.();
              } else if (e.data === 0) {
                pausedRef.current = true;
                stopPoll();
                // Stop immediately to prevent YouTube end screen from showing
                player.stopVideo?.();
                onEndedRef.current?.();
              }
            },
          },
        });
        ytRef.current = player;
      });

      return () => {
        alive = false;
        pendingPlayRef.current = false;
        if (ytPollRef.current) clearInterval(ytPollRef.current);
        ytRef.current?.destroy?.();
        ytRef.current = null;
      };
    }, [src, type]);

    if (type === 'direct') {
      return (
        <video
          ref={videoRef}
          className={className}
          style={style}
          muted={muted}
          playsInline
          src={src}
          onClick={onClick}
          onPlay={() => { pausedRef.current = false; onPlayRef.current?.(); }}
          onPause={() => { pausedRef.current = true; onPauseRef.current?.(); }}
          onEnded={() => { pausedRef.current = true; onEndedRef.current?.(); }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            const d = e.currentTarget.duration || 0;
            ctRef.current = t;
            durRef.current = d;
            onTimeUpdateRef.current?.(t, d);
          }}
          onLoadedMetadata={(e) => {
            durRef.current = e.currentTarget.duration;
            onTimeUpdateRef.current?.(0, e.currentTarget.duration);
          }}
        />
      );
    }

    // YouTube — render container + transparent click overlay
    return (
      <div className={className} style={{ ...style, position: 'relative', overflow: 'hidden' }}>
        {/* Player SDK injects iframe here */}
        <div ref={containerRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        {/* Transparent overlay captures clicks (iframes eat pointer events) */}
        <div
          style={{ position: 'absolute', inset: 0, cursor: 'pointer' }}
          onClick={onClick}
        />
      </div>
    );
  }
);

ControlledVideoPlayer.displayName = 'ControlledVideoPlayer';
export default ControlledVideoPlayer;
