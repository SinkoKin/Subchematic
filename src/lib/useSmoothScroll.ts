import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';
import { useSite } from './site-context';

let activeLenis: Lenis | null = null;

export function useSmoothScroll() {
  const { reducedMotion } = useSite();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    activeLenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
  }, [reducedMotion]);

  return lenisRef;
}

export function scrollToTop(immediate = true) {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  }
}

export function stopScroll() {
  activeLenis?.stop();
}

export function startScroll() {
  activeLenis?.start();
}
