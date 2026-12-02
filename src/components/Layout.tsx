import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollTrigger } from '../lib/gsap';
import { useSite } from '../lib/site-context';
import { scrollToTop, useSmoothScroll } from '../lib/useSmoothScroll';
import { Footer } from './Footer';
import { Intro } from './Intro';
import { Nav } from './Nav';
import { ScrollProgress } from './ScrollProgress';

export function Layout() {
  const { pathname } = useLocation();
  const { showIntro, finishIntro } = useSite();
  const lenisRef = useSmoothScroll();
  const mainRef = useRef<HTMLElement>(null);
  const isFirst = useRef(true);

  useEffect(() => {
    scrollToTop(true);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    if (showIntro) {
      document.documentElement.classList.add('intro-open');
      lenisRef.current?.stop();
    } else {
      document.documentElement.classList.remove('intro-open');
      lenisRef.current?.start();
    }
  }, [showIntro, lenisRef]);

  return (
    <div className="site">
      <ScrollProgress />
      <a className="skip-link" href="#main">
        SKIP TO CONTENT
      </a>
      <Nav />
      {showIntro && <Intro onDone={finishIntro} />}
      <main id="main" className="page" key={pathname} tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
