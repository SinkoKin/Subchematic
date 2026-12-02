import { Action, SectionHeader, SplitLines } from '../components/Brand';
import { Emblem } from '../components/Emblem';
import { manifesto } from '../content/site';

export function CollectiveSection() {
  return (
    <section className="section section--light collective-home" aria-labelledby="collective-home-title">
      <div className="shell">
        <SectionHeader index="04" label="COLLECTIVE" meta="MARRAKECH / 2026" light />

        <div className="collective-home__lead">
          <SplitLines
            as="h2"
            className="display display--xl"
            lines={['SMALL ROOMS.', 'UNDERGROUND MUSIC.']}
          />
          <div className="collective-home__copy" data-reveal>
            <p>{manifesto.body}</p>
            <blockquote>
              “More than music. It’s a movement.”
              <cite>{manifesto.launchAttribution}</cite>
            </blockquote>
            <Action to="/collective" variant="outline">
              READ THE MANIFESTO
            </Action>
          </div>
        </div>

        <div className="collective-home__media">
          <figure className="collective-home__main">
            <div className="media-mask">
              <img
                src="/media/archive/velasco-01.webp"
                alt="Velasco behind the decks at L’Envers, bathed in red light."
                width={1800}
                height={1800}
                loading="lazy"
                decoding="async"
                data-parallax="0.06"
              />
            </div>
            <figcaption className="mono">
              29.10.26 / L’ENVERS — PHOTO @MARRAKECH_BLACK_AND_WHITE
            </figcaption>
          </figure>

          <div className="collective-home__stats" data-reveal-group>
            <div data-reveal-item>
              <strong>03</strong>
              <span>ARTISTS IN THE ORBIT</span>
            </div>
            <div data-reveal-item>
              <strong>01</strong>
              <span>HOME CITY</span>
            </div>
            <div data-reveal-item>
              <strong>2026</strong>
              <span>CURRENT CHAPTER</span>
            </div>
          </div>

          <Emblem className="collective-home__seal" />
        </div>
      </div>
    </section>
  );
}
