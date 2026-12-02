import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { Emblem } from './Emblem';
import { Wordmark } from './Brand';

export function Intro({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onDoneRef.current();
    };

    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const timeline = gsap.timeline({ onComplete: finish });
      timelineRef.current = timeline;

      gsap.set(root, { autoAlpha: 1 });

      timeline
        .to('.intro__line-fill', { scaleX: 1, duration: 1.05, ease: 'power3.inOut' }, 0)
        .from(
          '.intro__word',
          { yPercent: 125, autoAlpha: 0, duration: 1.1, ease: 'expo.out' },
          0.12,
        )
        .from(
          '.intro__meta-item',
          { y: 12, autoAlpha: 0, stagger: 0.08, duration: 0.6, ease: 'power2.out' },
          0.55,
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.65,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0');
              }
            },
          },
          0,
        )
        .to('.intro__center', { autoAlpha: 0, y: -18, duration: 0.4, ease: 'power2.in' }, 2.05)
        .to(
          root,
          {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.85,
            ease: 'expo.inOut',
          },
          2.2,
        )
        .set(root, { autoAlpha: 0 });
    }, root);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
  }, []);

  const skip = () => {
    if (finishedRef.current) return;
    const timeline = timelineRef.current;
    if (timeline) timeline.kill();
    finishedRef.current = true;
    const root = rootRef.current;
    if (root) {
      gsap.to(root, {
        autoAlpha: 0,
        duration: 0.3,
        onComplete: () => onDoneRef.current(),
      });
    } else {
      onDoneRef.current();
    }
  };

  return (
    <div
      className="intro"
      ref={rootRef}
      role="dialog"
      aria-label="SUBSCHEMATIC transmission intro"
    >
      <div className="intro__top">
        <span>SUBSCHEMATIC®</span>
        <span>TRANSMISSION 001 / MARRAKECH</span>
      </div>

      <div className="intro__center">
        <Emblem className="intro__emblem" />
        <div className="intro__word-wrap">
          <Wordmark className="intro__word" />
        </div>
        <div className="intro__line" aria-hidden="true">
          <span className="intro__line-fill" />
        </div>
        <div className="intro__meta">
          <span className="intro__meta-item">INDEPENDENT ELECTRONIC MUSIC COLLECTIVE</span>
          <span className="intro__meta-item intro__counter" ref={counterRef}>
            000
          </span>
          <span className="intro__meta-item">31.6295° N / 7.9811° W</span>
        </div>
      </div>

      <div className="intro__bottom">
        <span>SOUND FOR THE SPACES BETWEEN.</span>
        <button type="button" className="intro__skip" onClick={skip}>
          SKIP TRANSMISSION
        </button>
      </div>
    </div>
  );
}
