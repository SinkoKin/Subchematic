import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { startScroll, stopScroll } from '../lib/useSmoothScroll';
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons';

export type LightboxItem = {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  credit?: string;
};

type LightboxProps = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const pointerStart = useRef<number | null>(null);

  const item = items[index];

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('lightbox-open');
    stopScroll();
    closeRef.current?.focus();
    return () => {
      document.documentElement.classList.remove('lightbox-open');
      startScroll();
      previousFocus.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onIndexChange((index + 1) % items.length);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onIndexChange((index - 1 + items.length) % items.length);
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])');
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
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [index, items.length, onClose, onIndexChange]);

  if (!item) return null;

  return createPortal(
    <div
      className="lightbox"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title ?? 'Archive image'}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__top">
        <span className="mono">
          FILE / {String(index + 1).padStart(2, '0')} — {String(items.length).padStart(2, '0')}
        </span>
        <button type="button" className="lightbox__close" onClick={onClose} ref={closeRef}>
          CLOSE <CloseIcon />
        </button>
      </div>

      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        onClick={() => onIndexChange((index - 1 + items.length) % items.length)}
        aria-label="Previous image"
      >
        <ChevronLeft />
      </button>

      <figure
        className="lightbox__figure"
        onPointerDown={(event) => {
          pointerStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (pointerStart.current === null) return;
          const delta = event.clientX - pointerStart.current;
          pointerStart.current = null;
          if (Math.abs(delta) > 60) {
            onIndexChange(
              delta > 0
                ? (index - 1 + items.length) % items.length
                : (index + 1) % items.length,
            );
          }
        }}
      >
        <img src={item.src} alt={item.alt} loading="eager" decoding="async" />
        <figcaption>
          <div>
            <h2>{item.title}</h2>
            {item.caption && <p>{item.caption}</p>}
          </div>
          {item.credit && <span className="mono">CREDIT / {item.credit}</span>}
        </figcaption>
      </figure>

      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        onClick={() => onIndexChange((index + 1) % items.length)}
        aria-label="Next image"
      >
        <ChevronRight />
      </button>

      <div className="lightbox__bottom mono">
        <span>ESC TO CLOSE</span>
        <span>← → TO MOVE</span>
        <span>SWIPE ON TOUCH</span>
      </div>
    </div>,
    document.body,
  );
}
