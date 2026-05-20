export type VideoType = 'vimeo' | 'youtube' | 'direct';

export function getVideoType(url: string): VideoType {
  if (!url) return 'direct';
  if (url.includes('vimeo.com')) return 'vimeo';
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
  return 'direct';
}

export function getVimeoId(url: string): string {
  const match = url.match(/video\/(\d+)/);
  return match?.[1] ?? '';
}

export function getVimeoHash(url: string): string {
  const match = url.match(/[?&]h=([a-z0-9]+)/);
  return match?.[1] ?? '';
}

export function getYouTubeId(url: string): string {
  const embedMatch = url.match(/embed\/([a-zA-Z0-9_-]+)/);
  if (embedMatch) return embedMatch[1];
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return shortMatch[1];
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  return watchMatch?.[1] ?? '';
}
