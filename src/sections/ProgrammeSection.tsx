import { pastEvents } from '../content/events';
import { Action, SectionHeader, SplitLines, TextLink } from '../components/Brand';

export function ProgrammeSection() {
  const event = pastEvents[0];

  if (!event) return null;

  return (
    <section className="section section--light programme-home" aria-label="Programme">
      <div className="shell">
        <SectionHeader index="01" label="PROGRAMME" meta="THE FILE / 2026" light />

        <div className="programme-home__lead">
          <SplitLines as="h2" className="display display--xl" lines={['THE PROGRAMME.']} />
        </div>

        <div className="programme-home__grid programme-home__grid--text">
          <div className="event-summary" data-reveal-group>
            <div className="event-summary__date" data-reveal-item>
              <span className="event-summary__day">{event.dayNum}</span>
              <span className="event-summary__month">
                {event.month}
                <br />
                {event.year}
              </span>
              <span className="event-summary__weekday">{event.day}</span>
            </div>

            <div className="event-summary__title-row" data-reveal-item>
              <h3 className="event-summary__title">{event.title}</h3>
              <span className="event-summary__code">{event.code}</span>
            </div>

            <dl className="event-summary__details" data-reveal-item>
              <div>
                <dt>VENUE</dt>
                <dd>{event.venue}</dd>
              </div>
              <div>
                <dt>CITY</dt>
                <dd>{event.city}</dd>
              </div>
              <div>
                <dt>ENTRY</dt>
                <dd>{event.entry}</dd>
              </div>
              <div>
                <dt>LINEUP</dt>
                <dd>{event.lineup.join(' / ')}</dd>
              </div>
            </dl>

            <div className="event-summary__actions" data-reveal-item>
              <Action to={`/programme/${event.slug}`} variant="lime" magnetic>
                OPEN THE FILE
              </Action>
              <Action to="/programme" variant="outline">
                FULL PROGRAMME
              </Action>
            </div>
          </div>
        </div>

        <div className="programme-home__foot">
          <p>
            The archive holds the record. The next gathering will be announced through the
            collective’s channels.
          </p>
          <TextLink to="/programme">VIEW THE FULL PROGRAMME</TextLink>
        </div>

        <div className="programme-home__rail" aria-hidden="true">
          {pastEvents.map((item) => (
            <span key={item.slug}>
              {item.code} <i /> {item.dateShort}
            </span>
          ))}
          <span>NEXT / TBA</span>
        </div>
      </div>
    </section>
  );
}
