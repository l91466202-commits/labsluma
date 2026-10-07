import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import knot from '@/assets/product-nex.jpg';

const Scene = lazy(() => import('./Scene'));

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function Visual({ miniature = false }: { miniature?: boolean }) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEnd = (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2);
    setEnabled(!lowEnd && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !window.matchMedia('(max-width: 640px)').matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '150px' });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const fallback = <img className="scene-fallback" src={knot} alt="Green glass and chrome interlocking sculpture" width={1024} height={1024} />;
  return <div ref={ref} className={miniature ? 'mini-scene' : 'hero-scene'}>
    {enabled && visible ? <SceneBoundary fallback={fallback}><Suspense fallback={fallback}><Scene miniature={miniature} /></Suspense></SceneBoundary> : fallback}
  </div>;
}