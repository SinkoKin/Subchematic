import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { archive } from '../content/archive';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useSite } from '../lib/site-context';
import { SectionHeader, SplitLines } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';

export function ArchiveStrip() {
  const { reducedMotion } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!section || !track || !viewport) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      section.classList.add('is-pinned');
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.1}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            section.style.setProperty('--strip-progress', String(self.progress));
          },
        },
      });

      const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 200);

      return () => {
        window.clearTimeout(refresh);
        tween.kill();
        section.classList.remove('is-pinned');
        gsap.set(track, { clearProps: 'x' });
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section className="archive-strip" ref={sectionRef} aria-labelledby="archive-home-title">
      <div className="shell">
        <SectionHeader index="05" label="ARCHIVE" meta="FAST GATHERINGS / OPEN FILE" />
        <div className="archive-strip__lead">
          <SplitLines
            as="h2"
            className="display display--lg"
            lines={['MEMORIES FROM', 'THE FREQUENCY.']}
          />
          <div className="archive-strip__aside" data-reveal>
            <p>
              Posters, rooms, faces and transmissions. The file stays open — each gathering
              leaves a trace here.
            </p>
            <Link to="/archive" className="text-link">
              <span>ENTER THE ARCHIVE</span>
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      <div className="archive-strip__viewport" ref={viewportRef} role="region" aria-label="Archive preview">
        <div className="archive-strip__track" ref={trackRef}>
          {archive.slice(0, 5).map((item, index) => (
            <Link
              to={item.href ?? '/archive'}
              className={`archive-card archive-card--${item.span ?? 'normal'}`}
              key={item.id}
            >
              <div className="archive-card__media">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="archive-card__index mono">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="archive-card__open">
                  VIEW <ArrowUpRight />
                </span>
              </div>
              <div className="archive-card__meta">
                <div>
                  <h3>{item.title}</h3>
                  <span className="mono">{item.location}</span>
                </div>
                <div className="archive-card__date">
                  <span className="mono">{item.category}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="shell">
        <div className="archive-strip__foot">
          <span className="mono">DRAG / SCROLL TO MOVE THROUGH THE FILE</span>
          <div className="archive-strip__progress" aria-hidden="true">
            <span />
          </div>
          <span className="mono">FILE / 05 OBJECTS</span>
        </div>
      </div>
    </section>
  );
}
