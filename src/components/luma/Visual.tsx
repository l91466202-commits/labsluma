import { useEffect, useRef, useState } from 'react';
import brainVideo from '@/assets/madlab-particle-brain-loop.mp4.asset.json';
import brainPoster from '@/assets/madlab-particle-brain-poster.jpg.asset.json';

export function Visual({ miniature = false }: { miniature?: boolean }) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEnd = (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2);
    setEnabled(!lowEnd && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '150px' });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const fallback = <img className="scene-fallback" src={brainPoster.url} alt="Steel-silver particle brain with forest-green shadows" width={720} height={720} />;
  return <div ref={ref} className={miniature ? 'mini-scene' : 'hero-scene'}>
    {enabled && visible && !videoFailed ? <video
      className="scene-video"
      src={brainVideo.url}
      poster={brainPoster.url}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-label="Looping silver particle brain animation"
      onError={() => setVideoFailed(true)}
    /> : fallback}
  </div>;
}