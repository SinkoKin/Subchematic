import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { nav, site } from '../content/site';
import { startScroll, stopScroll } from '../lib/useSmoothScroll';
import { Wordmark } from './Brand';
import { ArrowUpRight, CloseIcon } from './Icons';
import { LocalTime } from './LocalTime';

export function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('menu-open');
    stopScroll();
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      document.documentElement.classList.remove('menu-open');
      startScroll();
    };
  }, [open]);

  const isActive = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <Link to="/" className="nav__brand" aria-label="Subschematic — home">
          <Wordmark className="nav__wordmark" />
          <span className="nav__reg">MARRAKECH</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav__link ${isActive(item.path) ? 'is-active' : ''}`}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              <span className="nav__link-dot" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav__right">
          <LocalTime className="nav__time" />
          <a
            className="nav__ig"
            href={site.instagram}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="SUBSCHEMATIC on Instagram"
          >
            IG <ArrowUpRight />
          </a>
          <button
            type="button"
            className="nav__menu-button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <span>MENU</span>
            <span className="nav__burger" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div className="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu" ref={menuRef}>
          <div className="menu__top">
            <Wordmark className="menu__wordmark" />
            <button
              type="button"
              className="menu__close"
              onClick={() => setOpen(false)}
              ref={closeRef}
              aria-label="Close menu"
            >
              <span>CLOSE</span>
              <CloseIcon />
            </button>
          </div>

          <nav className="menu__nav" aria-label="Menu">
            {nav.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                className={`menu__link ${isActive(item.path) ? 'is-active' : ''}`}
                style={{ '--i': index } as CSSProperties}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.path) ? 'page' : undefined}
              >
                <span className="menu__index">{item.index}</span>
                <span className="menu__label">{item.label}</span>
                <ArrowUpRight className="menu__arrow" />
              </Link>
            ))}
          </nav>

          <div className="menu__foot">
            <div>
              <span className="menu__meta-label">LOCATION</span>
              <p>MARRAKECH, MOROCCO</p>
              <p className="mono">31.6295° N / 7.9811° W</p>
            </div>
            <div>
              <span className="menu__meta-label">CHANNELS</span>
              <a href={site.instagram} target="_blank" rel="noreferrer noopener">
                INSTAGRAM <ArrowUpRight />
              </a>
              <a href={site.soundcloud} target="_blank" rel="noreferrer noopener">
                SOUNDCLOUD <ArrowUpRight />
              </a>
            </div>
            <div>
              <span className="menu__meta-label">LOCAL TIME</span>
              <LocalTime />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
