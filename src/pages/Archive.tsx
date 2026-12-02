import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { SectionHeader, SplitLines } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';
import { Lightbox } from '../components/Lightbox';
import { archive, archiveFilters, type ArchiveCategory } from '../content/archive';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

type Filter = 'ALL' | ArchiveCategory;

export default function Archive() {
  useMeta(
    'Archive — SUBSCHEMATIC COLLECTIVE',
    'Memories from the frequency: posters, rooms, lineups, faces and transmissions from SUBSCHEMATIC COLLECTIVE, Marrakech.',
  );
  usePageReveal([]);
  const [filter, setFilter] = useState<Filter>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === 'ALL' ? archive : archive.filter((item) => item.category === filter)),
    [filter],
  );

  const lightboxItems = items.map((item) => ({
    src: item.image,
    alt: item.alt,
    title: item.title,
    caption: [item.subtitle, `${item.date} / ${item.location}`].filter(Boolean).join(' — '),
    credit: item.credit,
  }));

  return (
    <div className="archive-page">
      <PageHero
        index="05"
        label="ARCHIVE"
        meta="OPEN FILE / 2026"
        lines={['MEMORIES FROM', 'THE FREQUENCY.']}
        description="Posters, rooms, faces and transmissions. Every gathering leaves a trace. The file stays open."
        stats={[
          { label: 'OBJECTS', value: String(archive.length).padStart(2, '0') },
          { label: 'YEAR', value: '2026' },
          { label: 'STATUS', value: 'OPEN' },
        ]}
      />

      <section className="archive-file">
        <div className="shell">
          <div className="archive-file__bar">
            <div className="archive-filters" role="group" aria-label="Filter the archive">
              {archiveFilters.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`archive-filter ${filter === option.value ? 'is-active' : ''}`}
                  onClick={() => {
                    setFilter(option.value);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={filter === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <span className="mono archive-file__count">
              {String(items.length).padStart(2, '0')} / {String(archive.length).padStart(2, '0')}{' '}
              OBJECTS
            </span>
          </div>

          <div className="archive-grid">
            {items.map((item, index) => (
              <article
                className={`archive-entry archive-entry--${item.span ?? 'normal'}`}
                key={item.id}
              >
                <button
                  type="button"
                  className="archive-entry__media"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${item.title} in the lightbox`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="archive-entry__index mono">
                    F/{String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="archive-entry__view mono">
                    VIEW <ArrowUpRight />
                  </span>
                </button>

                <div className="archive-entry__meta">
                  <div>
                    <span className="mono archive-entry__category">{item.category}</span>
                    <h2>{item.title}</h2>
                    {item.subtitle && <p>{item.subtitle}</p>}
                  </div>
                  <div className="archive-entry__facts">
                    <span className="mono">{item.date}</span>
                    <span className="mono">{item.location}</span>
                    {item.href && (
                      <Link to={item.href} className="archive-entry__link">
                        OPEN FILE <ArrowUpRight />
                      </Link>
                    )}
                  </div>
                </div>

                {item.credit && (
                  <span className="mono archive-entry__credit">CREDIT / {item.credit}</span>
                )}
              </article>
            ))}
          </div>

          {items.length === 0 && (
            <p className="archive-empty">NO OBJECTS IN THIS CATEGORY YET. THE FILE IS OPEN.</p>
          )}
        </div>
      </section>

      <section className="section section--light archive-submit">
        <div className="shell">
          <SectionHeader index="01" label="CONTRIBUTE" meta="THE FILE GROWS" light />
          <div className="archive-submit__grid">
            <SplitLines
              as="h2"
              className="display display--md"
              lines={['WERE YOU', 'IN THE ROOM?']}
            />
            <div className="archive-submit__copy">
              <p data-reveal>
                If you photographed a gathering, made a poster, or hold a recording that belongs
                in the file, send it through. Contributions are credited, never reposted without
                permission.
              </p>
              <p className="mono" data-reveal>
                IMAGE CREDITS / @MARRAKECH_BLACK_AND_WHITE — COLLECTIVE MATERIAL —
                SUBSCHEMATIC STUDIO
              </p>
              <Link to="/contact" className="text-link">
                <span>SEND A SIGNAL</span>
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          items={lightboxItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </div>
  );
}
