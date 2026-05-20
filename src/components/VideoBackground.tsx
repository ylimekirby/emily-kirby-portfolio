import React, { useRef } from 'react';
import { getVideoType, getVimeoId, getVimeoHash, getYouTubeId } from '../utils/videoUtils';

interface VideoBackgroundProps {
  src: string;
  className?: string;
  poster?: string;
  startTime?: number;
}

// Cover-fills an iframe inside its absolutely-positioned parent (overflow:hidden)
const coverIframeStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  width: '100vw',
  height: '56.25vw',   // 16:9
  minHeight: '100%',
  minWidth: '177.78%', // 16:9 inverse
  transform: 'translate(-50%, -50%)',
  border: 'none',
  pointerEvents: 'none',
};

export default function VideoBackground({ src, className, poster, startTime = 0 }: VideoBackgroundProps) {
  const type = getVideoType(src);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (type === 'vimeo') {
    const id = getVimeoId(src);
    const hash = getVimeoHash(src);
    const params = new URLSearchParams({
      background: '1',
      autoplay: '1',
      muted: '1',
      loop: '1',
      byline: '0',
      title: '0',
      portrait: '0',
      controls: '0',
      dnt: '1',
    });
    if (hash) params.set('h', hash);
    const fragment = startTime > 0 ? `#t=${startTime}s` : '';
    return (
      <div className={className} style={{ position: 'relative', overflow: 'hidden' }}>
        <iframe
          src={`https://player.vimeo.com/video/${id}?${params}${fragment}`}
          style={coverIframeStyle}
          allow="autoplay; fullscreen"
          title=""
        />
      </div>
    );
  }

  if (type === 'youtube') {
    const id = getYouTubeId(src);
    const params = new URLSearchParams({
      autoplay: '1',
      mute: '1',
      controls: '0',
      loop: '1',
      playlist: id,
      rel: '0',
      showinfo: '0',
      modestbranding: '1',
      iv_load_policy: '3',
      cc_load_policy: '0',
      disablekb: '1',
    });
    if (startTime > 0) params.set('start', String(startTime));
    return (
      <div className={className} style={{ position: 'relative', overflow: 'hidden' }}>
        <iframe
          src={`https://www.youtube.com/embed/${id}?${params}`}
          style={coverIframeStyle}
          allow="autoplay; encrypted-media"
          title=""
        />
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      className={className}
      src={src}
      onLoadedMetadata={() => {
        if (videoRef.current && startTime > 0) {
          videoRef.current.currentTime = startTime;
        }
      }}
    />
  );
}
