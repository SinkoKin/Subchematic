import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../lib/gsap';
import { useSite } from '../lib/site-context';
import { Action } from './Brand';
import { Emblem } from './Emblem';

const SignalScene = lazy(() => import('./SignalScene'));

const siteCoords = '31.6295° N — 7.9811° W';

export function Hero() {
  const { introDone, reducedMotion } = useSite();
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!introDone || reducedMotion) return;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } });
      timeline
        .from('.hero__eyebrow > *', {
          y: 14,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.8,
        })
        .from(
          '.hero__title [data-hero-line]',
          { yPercent: 118, duration: 1.35, stagger: 0.11 },
          '-=0.45',
        )
        .from(
          '.hero__copy, .hero__actions, .hero__meta',
          { y: 26, autoAlpha: 0, stagger: 0.09, duration: 0.9 },
          '-=0.9',
        )
        .from('.hero__scene', { autoAlpha: 0, scale: 0.97, duration: 1.8 }, '-=1.5')
        .from(
          '.hero__bottom > *, .hero__side > *',
          { autoAlpha: 0, y: 12, stagger: 0.06, duration: 0.7 },
          '-=1',
        );
    }, rootRef);
    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  return (
    <section className="hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__scene" aria-hidden="true">
        <Suspense fallback={<div className="hero__scene-loading" />}>
          <SignalScene />
        </Suspense>
      </div>

      <div className="hero__inner">
        <div className="hero__eyebrow">
          <span>SUBSCHEMATIC®</span>
          <span>INDEPENDENT ELECTRONIC MUSIC COLLECTIVE</span>
          <span>MARRAKECH, MOROCCO</span>
        </div>

        <h1 className="hero__title" id="hero-title">
          <span className="line-mask">
            <span className="line-inner" data-hero-line>
              SOUND FOR THE
            </span>
          </span>
          <span className="line-mask">
            <span className="line-inner" data-hero-line>
              SPACES BETWEEN.
            </span>
          </span>
        </h1>

        <div className="hero__lower">
          <p className="hero__copy">
            An independent electronic music collective from Marrakech. Built around sound,
            atmosphere, selection and shared energy.
          </p>

          <div className="hero__actions">
            <Action to="/programme" variant="lime" magnetic>
              EXPLORE THE FREQUENCY
            </Action>
            <Action to="/collective" variant="outline">
              DISCOVER THE COLLECTIVE
            </Action>
          </div>

          <div className="hero__meta" aria-label="Transmission details">
            <span>TRANSMISSION 001</span>
            <span>MARRAKECH / MA</span>
            <span>{siteCoords}</span>
          </div>
        </div>
      </div>

      <div className="hero__bottom">
        <span className="hero__bottom-item">
          <span className="scroll-indicator" aria-hidden="true">
            <i />
          </span>
          SCROLL TO TUNE IN
        </span>
        <Link to="/programme" className="hero__bottom-item hero__next">
          PROGRAMME / 2026
        </Link>
        <Emblem className="hero__seal" />
      </div>

      <div className="hero__side" aria-hidden="true">
        <span>THE FREQUENCY SOCIETY</span>
        <i />
        <span>TRANSMISSION / 001</span>
      </div>
    </section>
  );
}
