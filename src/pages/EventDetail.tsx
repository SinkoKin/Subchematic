import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Action, SectionHeader, SplitLines } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';
import { Lightbox } from '../components/Lightbox';
import { ShareButton } from '../components/ShareButton';
import { events, getEvent } from '../content/events';
import { daysUntil } from '../lib/dates';
import { downloadCalendar } from '../lib/ics';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

export default function EventDetail() {
  const { slug } = useParams();
  const event = slug ? getEvent(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useMeta(
    event ? `${event.title} — SUBSCHEMATIC COLLECTIVE` : 'Programme — SUBSCHEMATIC COLLECTIVE',
    event?.description ?? 'SUBSCHEMATIC COLLECTIVE programme.',
  );
  usePageReveal([slug]);

  if (!event) return <Navigate to="/programme" replace />;

  const isPast = event.status === 'PAST';
  const days = daysUntil(event.dateISO);
  const titleLines =
    event.slug === 'velasco' ? ['VELASCO ×', 'SUBSCHEMATIC'] : [event.title];
  const eventIndex = events.findIndex((item) => item.slug === event.slug);
  const nextEvent =
    events.length > 1 ? events[(eventIndex + 1) % events.length] : null;

  const photos =
    event.photos?.map((photo) => ({
      src: photo.src,
      alt: photo.alt,
      title: event.title,
      caption: `${event.dateShort} / ${event.venue} / ${event.city}`,
      credit: event.photoCredit,
    })) ?? [];

  return (
    <div className={`event-page ${isPast ? 'event-page--past' : ''}`}>
      <div className="shell">
        <div className="event-page__top">
          <Link to={isPast ? '/archive' : '/programme'} className="back-link">
            <span aria-hidden="true">←</span> {isPast ? 'THE ARCHIVE' : 'THE PROGRAMME'}
          </Link>
          <span className="mono">
            {event.status} / {event.code}
          </span>
        </div>

        <header className="event-page__head">
          <div>
            <span className="mono event-page__kicker">{event.subtitle}</span>
            <SplitLines as="h1" className="event-page__title" lines={titleLines} />
            <p className="event-page__date-line mono">{event.dateLong}</p>
          </div>
          <div className="event-page__date-block" aria-hidden="true">
            <span>{event.day}</span>
            <strong>{event.dayNum}</strong>
            <span>
              {event.month} / {event.year}
            </span>
          </div>
        </header>

        <div className="event-page__layout">
          <figure className="event-page__poster" data-reveal>
            <img
              src={event.poster}
              alt={event.posterAlt}
              width={event.slug === 'velasco' ? 896 : 1100}
              height={event.slug === 'velasco' ? 1120 : 750}
              loading="eager"
              decoding="async"
            />
            <figcaption className="mono">
              {event.code} / ARTWORK — {event.dateShort} / {event.venue}
            </figcaption>
          </figure>

          <div className="event-page__details">
            <p className="event-page__description" data-reveal>
              {event.description}
            </p>

            <dl className="event-facts" data-reveal-group>
              <div data-reveal-item>
                <dt>DATE</dt>
                <dd>{event.dateLong}</dd>
              </div>
              <div data-reveal-item>
                <dt>TIME</dt>
                <dd>{event.time ?? 'DOOR TIME TBC'}</dd>
              </div>
              <div data-reveal-item>
                <dt>VENUE</dt>
                <dd>{event.venue}</dd>
              </div>
              <div data-reveal-item>
                <dt>ADDRESS</dt>
                <dd>{event.address}</dd>
              </div>
              <div data-reveal-item>
                <dt>ENTRY</dt>
                <dd>{event.entry}</dd>
              </div>
              <div data-reveal-item>
                <dt>LINEUP</dt>
                <dd>{event.lineup.join(' / ')}</dd>
              </div>
            </dl>

            {!isPast && (
              <div className="event-page__countdown" data-reveal>
                <span className="status-dot" aria-hidden="true" />
                <span>
                  {days > 0 ? `T–${String(days).padStart(2, '0')} DAYS / TRANSMISSION INCOMING` : 'TRANSMISSION TODAY'}
                </span>
              </div>
            )}

            <div className="event-page__actions" data-reveal>
              {event.calendar && (
                <Action onClick={() => downloadCalendar(event)} variant="lime" magnetic>
                  ADD TO CALENDAR
                </Action>
              )}
              <Action href={event.instagram} variant="outline">
                VIEW ON INSTAGRAM
              </Action>
              <ShareButton title={`${event.title} — SUBSCHEMATIC COLLECTIVE`} />
            </div>

            <a
              className="event-page__map"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapsQuery)}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              OPEN LOCATION IN MAPS <ArrowUpRight />
            </a>

            {event.note && <p className="event-page__note mono">{event.note}</p>}
          </div>
        </div>

        {photos.length > 0 && (
          <section className="event-page__gallery" aria-labelledby="event-gallery-title">
            <SectionHeader index="01" label="THE ROOM" meta={event.photoCredit ?? 'ARCHIVE'} />
            <h2 id="event-gallery-title" className="event-page__gallery-title" data-reveal>
              AFTER THE DOOR.
            </h2>
            <div className="event-photos">
              {photos.map((photo, index) => (
                <button
                  type="button"
                  className="event-photo"
                  key={photo.src}
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View image ${index + 1}: ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={1600}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="event-photo__index mono">
                    {String(index + 1).padStart(2, '0')} / OPEN
                  </span>
                </button>
              ))}
            </div>
            <p className="event-page__credit mono">
              PHOTOGRAPHY {event.photoCredit} — REPRODUCED WITH CREDIT.
            </p>
          </section>
        )}

        {isPast && (
          <section className="event-page__reflection" data-reveal>
            <span className="mono">FILE NOTE</span>
            <p>
              The night is archived. The room, the red light, the booth close enough to touch
              the floor — held here as a record. The next gathering will be announced through
              the collective’s channels.
            </p>
            <Action to="/programme" variant="outline">
              SEE THE PROGRAMME
            </Action>
          </section>
        )}

        {nextEvent && nextEvent.slug !== event.slug && (
          <Link to={`/programme/${nextEvent.slug}`} className="event-next">
            <span className="mono">
              NEXT IN THE FILE / {nextEvent.status === 'UPCOMING' ? 'PROGRAMME' : 'ARCHIVE'}
            </span>
            <h2>{nextEvent.title}</h2>
            <span className="event-next__arrow">
              <ArrowUpRight />
            </span>
          </Link>
        )}
      </div>

      {lightboxIndex !== null && photos.length > 0 && (
        <Lightbox
          items={photos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </div>
  );
}
