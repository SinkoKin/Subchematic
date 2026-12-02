import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Action, SectionHeader, TextLink } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';
import { pastEvents } from '../content/events';
import { site } from '../content/site';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

export default function Programme() {
  useMeta(
    'Programme — SUBSCHEMATIC COLLECTIVE',
    'Past gatherings and the open programme from SUBSCHEMATIC COLLECTIVE, Marrakech. Entry by door selection. The next gathering will be announced through the collective’s channels.',
  );
  usePageReveal([]);
  const latest = pastEvents[0];

  return (
    <div className="programme-page">
      <PageHero
        index="01"
        label="PROGRAMME"
        meta="MARRAKECH / 2026"
        lines={['THE PROGRAMME.', 'SO FAR.']}
        titleClassName="page-hero__title--wide"
        description="One room. One signal. The programme is small by design — a record of gatherings built around selection rather than scale."
        stats={[
          { label: 'LAST', value: latest?.code ?? '—' },
          { label: 'DATE', value: latest?.dateShort ?? '—' },
          { label: 'ENTRY', value: 'DOOR SELECTION' },
        ]}
      />

      <section className="section section--dark door-section">
        <div className="shell">
          <SectionHeader index="02" label="ON THE DOOR" meta="POLICY / NO TICKETS" />
          <div className="door-section__grid">
            <h2 className="door-section__title" data-reveal>
              THE ROOM
              <br />
              DECIDES.
            </h2>
            <div className="door-section__copy" data-reveal>
              <p>
                SUBSCHEMATIC gatherings are door-selection only. There is no ticket link, no
                guest-list guarantee, no queue-jump. The room is kept small enough to hold its
                atmosphere and open enough to surprise itself.
              </p>
              <p>
                Come early. Dress for the room, not the camera. If the door is full, come back
                next time — the frequency repeats.
              </p>
            </div>
            <div className="door-section__meta" data-reveal>
              <span className="mono">DOOR / VENUE-DEPENDENT</span>
              <span className="mono">*TIMES VARY BY GATHERING</span>
              <span className="mono">LOCATION / MARRAKECH, MA</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light past-section">
        <div className="shell">
          <SectionHeader index="03" label="PAST GATHERINGS" meta="THE FILE / 2026" light />
          <h2 className="past-section__title" data-reveal>
            ALREADY IN THE ROOM.
          </h2>

          <div className="past-list">
            {pastEvents.map((event) => (
              <Link to={`/programme/${event.slug}`} className="past-row" key={event.slug}>
                <div className="past-row__media">
                  <img
                    src={event.photos?.[0]?.src ?? event.poster}
                    alt={event.photos?.[0]?.alt ?? event.posterAlt}
                    width={1800}
                    height={1800}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="past-row__body">
                  <div className="past-row__top mono">
                    <span>{event.dateShort}</span>
                    <span>{event.venue}</span>
                  </div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <span className="past-row__link">
                    OPEN THE FILE <ArrowUpRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="past-section__foot">
            <p>The archive holds the posters, rooms and faces. It stays open.</p>
            <TextLink to="/archive">ENTER THE ARCHIVE</TextLink>
          </div>
        </div>
      </section>

      <section className="section section--dark programme-outro">
        <div className="shell">
          <span className="mono">NEXT / TRANSMISSION</span>
          <h2 data-reveal>TO BE ANNOUNCED.</h2>
          <p className="programme-outro__note">
            The next gathering will be announced through the collective’s channels. Entry
            remains by door selection — no tickets, no guest-list guarantees.
          </p>
          <div className="programme-outro__actions">
            <Action href={site.instagram} variant="lime" magnetic>
              FOLLOW THE SIGNAL
            </Action>
            <Action to="/contact" variant="outline">
              OPEN A CHANNEL
            </Action>
          </div>
        </div>
      </section>
    </div>
  );
}
