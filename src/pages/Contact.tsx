import { PageHero } from '../components/PageHero';
import { Action, SectionHeader, SplitLines } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';
import { LocalTime } from '../components/LocalTime';
import { artists } from '../content/artists';
import { site } from '../content/site';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

const channels = [
  {
    index: '01',
    label: 'GENERAL / BOOKINGS',
    title: 'INSTAGRAM DIRECT',
    text: 'The fastest route to the collective. Bookings, collaborations, press and everything without a better home.',
    href: site.instagramDM,
    cta: 'OPEN @SUBSCHEMATIC.COLLECTIVE',
  },
  {
    index: '02',
    label: 'LISTEN',
    title: 'SOUNDCLOUD',
    text: 'Pre-masters, extended mixes and sets from PSI and SVG. Streams are official; audio stays with the artists.',
    href: site.soundcloud,
    cta: 'FOLLOW THE SIGNAL',
  },
  {
    index: '03',
    label: 'SEE',
    title: 'INSTAGRAM',
    text: 'Announcements, posters, room photography and the next transmission. The public face of the programme.',
    href: site.instagram,
    cta: 'FOLLOW THE COLLECTIVE',
  },
];

export default function Contact() {
  useMeta(
    'Contact — SUBSCHEMATIC COLLECTIVE',
    'Open a channel with SUBSCHEMATIC COLLECTIVE, Marrakech. Bookings, collaborations, press and demos through official channels.',
  );
  usePageReveal([]);

  return (
    <div className="contact-page">
      <PageHero
        index="07"
        label="CONTACT"
        meta="OPEN CHANNELS / MARRAKECH"
        lines={['OPEN A', 'CHANNEL.']}
        description="Bookings, collaborations, press, or a set that belongs in the room. The collective reads everything that arrives through its official channels."
        stats={[
          { label: 'BASE', value: 'MARRAKECH' },
          { label: 'RESPONSE', value: 'AS POSSIBLE' },
          { label: 'DEMOS', value: 'LINKS ONLY' },
        ]}
      />

      <section className="contact-channels">
        <div className="shell">
          <div className="contact-channels__grid">
            {channels.map((channel) => (
              <a
                className="contact-channel"
                key={channel.index}
                href={channel.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span className="mono">{channel.index} / {channel.label}</span>
                <h2>{channel.title}</h2>
                <p>{channel.text}</p>
                <span className="contact-channel__cta mono">
                  {channel.cta} <ArrowUpRight />
                </span>
              </a>
            ))}
          </div>
          <p className="contact-channels__note mono">
            NO PUBLIC BOOKING EMAIL IS LISTED. DIRECT MESSAGES TO THE OFFICIAL INSTAGRAM ACCOUNT
            ARE THE CONFIRMED ROUTE.
          </p>
        </div>
      </section>

      <section className="section section--light contact-bookings">
        <div className="shell">
          <SectionHeader index="01" label="BOOKINGS" meta="WHAT TO SEND" light />
          <div className="contact-bookings__grid">
            <SplitLines
              as="h2"
              className="display display--md"
              lines={['BRING A SIGNAL.', 'NOT A PRESS KIT.']}
            />
            <div className="contact-bookings__copy">
              <div data-reveal>
                <h3 className="mono">FOR BOOKINGS</h3>
                <p>
                  Who you are, where the room is, the date, the format and a link to a recent
                  set. One message, no attachments over 10 MB.
                </p>
              </div>
              <div data-reveal>
                <h3 className="mono">FOR DEMOS</h3>
                <p>
                  Streaming links only — SoundCloud, private links, Unlisted. The collective does
                  not download files from direct messages.
                </p>
              </div>
              <div data-reveal>
                <h3 className="mono">FOR COLLABORATIONS</h3>
                <p>
                  Photographers, designers, visual artists and venues: describe the idea in a
                  paragraph. The visual language is built in-house but the circle widens.
                </p>
              </div>
              <div data-reveal>
                <h3 className="mono">WHAT NOT TO SEND</h3>
                <p>
                  Guest-list requests for sold-out rooms, follow-for-follow, or files with no
                  context. The door stays the door.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark contact-direct">
        <div className="shell">
          <SectionHeader index="02" label="DIRECT" meta="THE PEOPLE" />
          <SplitLines as="h2" className="display display--lg" lines={['THE ORBIT', 'DIRECTLY.']} />
          <div className="contact-direct__grid">
            <div className="contact-direct__collective" data-reveal>
              <span className="mono">COLLECTIVE</span>
              <a href={site.instagramDM} target="_blank" rel="noreferrer noopener">
                @SUBSCHEMATIC.COLLECTIVE <ArrowUpRight />
              </a>
              <span className="mono">MARRAKECH, MOROCCO</span>
              <LocalTime />
            </div>
            <div className="contact-direct__artists" data-reveal-group>
              {artists.map((artist) => (
                <a
                  key={artist.id}
                  href={artist.links[0].url}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-reveal-item
                >
                  <span className="mono">{artist.role}</span>
                  <strong>{artist.name}</strong>
                  <span>{artist.links[0].handle ?? artist.links[0].label}</span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-location">
        <div className="contact-location__media">
          <img
            src="/media/archive/velasco-01.webp"
            alt="Velasco behind the decks at L’Envers, bathed in red light."
            width={1800}
            height={1800}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="contact-location__body">
          <span className="mono">LOCATION / 31.6295° N — 7.9811° W</span>
          <h2 className="display display--md">MARRAKECH.<br />MOROCCO.</h2>
          <p>
            The collective works across rooms in Marrakech. Venue details are published with each
            gathering — not before.
          </p>
          <div className="contact-location__actions">
            <Action
              href="https://www.google.com/maps/search/?api=1&query=Marrakech+Morocco"
              variant="outline"
            >
              OPEN MAP
            </Action>
            <Action to="/programme" variant="outline">
              THE PROGRAMME
            </Action>
          </div>
        </div>
      </section>
    </div>
  );
}
