import { PageHero } from '../components/PageHero';
import { Action, SectionHeader, SplitLines, TextLink } from '../components/Brand';
import { Emblem } from '../components/Emblem';
import { ArrowUpRight } from '../components/Icons';
import { manifesto, principles, site, timeline } from '../content/site';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

export default function Collective() {
  useMeta(
    'Collective — SUBSCHEMATIC COLLECTIVE',
    'An independent electronic music collective from Marrakech. Small rooms, underground music, minimal house, deep tech, microhouse and breakbeat. The story, the principles, the city.',
  );
  usePageReveal([]);

  return (
    <div className="collective-page">
      <PageHero
        index="04"
        label="COLLECTIVE"
        meta="MARRAKECH / 2026"
        lines={['SMALL ROOMS.', 'UNDERGROUND MUSIC.']}
        description={manifesto.body}
        stats={[
          { label: 'BASE', value: 'MARRAKECH' },
          { label: 'FORMAT', value: 'SMALL ROOMS' },
          { label: 'SIGNAL', value: 'INDEPENDENT' },
        ]}
      />

      <section className="collective-manifesto">
        <div className="shell">
          <div className="collective-manifesto__grid">
            <div className="collective-manifesto__sticky">
              <Emblem className="collective-manifesto__seal" />
              <span className="mono">THE SEAL / RING OF FIGURES</span>
            </div>
            <div className="collective-manifesto__body">
              <span className="mono">TRANSMISSION 000 / 04.08.26</span>
              <blockquote data-reveal>
                <p>“{manifesto.launch}”</p>
                <cite className="mono">{manifesto.launchAttribution} — THE LAUNCH STATEMENT</cite>
              </blockquote>
              <div className="collective-manifesto__copy">
                <p data-reveal>
                  SUBSCHEMATIC COLLECTIVE is an independent electronic music collective from
                  Marrakech. It was built around a simple wager: that a small room, a deep system
                  and the right selection can do more than a large one.
                </p>
                <p data-reveal>
                  Our residents and guests play minimal house, deep tech, microhouse and
                  breakbeat. The booth and the dance floor stay close. The light stays low. The
                  programme stays deliberately small.
                </p>
                <p data-reveal>
                  The collective names itself after what sits beneath the schematic — the part of
                  a night that cannot be planned, only prepared for. The name is a promise to
                  leave room for it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light collective-principles">
        <div className="shell">
          <SectionHeader index="01" label="PRINCIPLES" meta="FOUR CONDITIONS" light />
          <SplitLines
            as="h2"
            className="display display--lg"
            lines={['WHAT WE KEEP', 'IN THE ROOM.']}
          />
          <div className="principles-grid" data-reveal-group>
            {principles.map((principle) => (
              <article className="principle" key={principle.index} data-reveal-item>
                <span className="principle__index mono">{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
                <span className="principle__line" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="collective-city">
        <div className="collective-city__media">
          <div className="media-mask">
            <img
              src="/media/archive/velasco-02.webp"
              alt="Velasco at the L’Envers booth, headphones on, red light across the room."
              width={1600}
              height={1600}
              loading="lazy"
              decoding="async"
              data-parallax="0.08"
            />
          </div>
          <span className="collective-city__caption mono">
            L’ENVERS / 29.10.26 — PHOTO @MARRAKECH_BLACK_AND_WHITE
          </span>
        </div>
        <div className="collective-city__body">
          <SectionHeader index="02" label="THE CITY" meta="31.6295° N — 7.9811° W" />
          <SplitLines
            as="h2"
            className="display display--md"
            lines={['MARRAKECH', 'IS THE ROOM.']}
          />
          <div className="collective-city__copy">
            <p data-reveal>
              Marrakech is not a backdrop to the collective; it is the condition. A city of
              courtyards and low ceilings, of heat that changes how a night begins, of rooms
              that were never designed as clubs and are better for it.
            </p>
            <p data-reveal>
              The collective works with venues built for proximity: L’Envers on Rue Ibn Aicha,
              and rooms that keep the booth within reach of the floor. The architecture
              does part of the selection.
            </p>
            <p data-reveal>
              The underground here is small, multilingual and porous. People arrive from the
              city and from everywhere else. The frequency is local; the signal travels.
            </p>
          </div>
          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&query=Marrakech+Morocco"
            target="_blank"
            rel="noreferrer noopener"
          >
            <span>OPEN THE MAP</span>
            <ArrowUpRight />
          </a>
        </div>
      </section>

      <section className="section section--dark collective-timeline">
        <div className="shell">
          <SectionHeader index="03" label="THE FILE" meta="2026 / OPEN" />
          <SplitLines as="h2" className="display display--lg" lines={['THE STORY', 'SO FAR.']} />
          <ol className="timeline">
            {timeline.map((item) => (
              <li className="timeline__item" key={item.date}>
                <span className="timeline__date mono">{item.date}</span>
                <span className="timeline__label mono">{item.label}</span>
                <div className="timeline__body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <TextLink to={item.href}>OPEN THE FILE</TextLink>
                </div>
                <span className="timeline__rule" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <p className="collective-timeline__note mono">
            THIS IS A LIVING RECORD. DATES AND DETAILS ARE PUBLISHED THROUGH THE COLLECTIVE’S
            OFFICIAL CHANNELS.
          </p>
        </div>
      </section>

      <section className="section section--light collective-community">
        <div className="shell">
          <SectionHeader index="04" label="COMMUNITY" meta="THE ORBIT" light />
          <div className="collective-community__grid">
            <div>
              <SplitLines
                as="h2"
                className="display display--md"
                lines={['A SMALL CIRCLE', 'WIDENS SLOWLY.']}
              />
            </div>
            <div className="collective-community__copy">
              <p data-reveal>
                The collective grows by proximity, not by application. Artists, photographers,
                designers and dancers move in and out of the rooms; some stay in the orbit. The
                visual language — the ring of figures, the acid-lime field, the twisted wireframe
                — is made in the same circle.
              </p>
              <p data-reveal>
                There is no open call and no membership form. The channels are the door: a
                message, a set, a night in the room. Bring something that belongs.
              </p>
              <div className="collective-community__actions">
                <Action href={site.instagramDM} variant="lime" magnetic>
                  OPEN A CHANNEL
                </Action>
                <Action to="/artists" variant="outline">
                  MEET THE ARTISTS
                </Action>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="collective-outro">
        <div className="shell">
          <div className="collective-outro__inner" data-reveal>
            <span className="mono">THE FREQUENCY SOCIETY / MARRAKECH</span>
            <SplitLines
              as="h2"
              className="display display--xl"
              lines={['SOUND FOR THE', 'SPACES BETWEEN.']}
            />
            <div className="collective-outro__row">
              <p>
                Read the programme. Hear the transmissions. Find the room.
              </p>
              <Action to="/programme" variant="light" magnetic>
                THE NEXT GATHERING
              </Action>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
