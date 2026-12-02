import { Action, SectionHeader, SplitLines } from '../components/Brand';

export function MerchSection() {
  return (
    <section className="section section--dark merch-home" aria-labelledby="merch-home-title">
      <div className="shell">
        <SectionHeader index="06" label="MERCH" meta="COMING SOON" />

        <div className="merch-home__lead">
          <SplitLines as="h2" className="display display--xl" lines={['WEAR THE', 'FREQUENCY.']} />
          <div className="merch-home__aside" data-reveal>
            <p>
              The Underground tee is in development. When the first drop is ready, it will
              land here — no pre-orders, no noise.
            </p>
            <Action to="/merch" variant="outline">
              VIEW THE DESIGN STUDY
            </Action>
          </div>
        </div>

        <div className="merch-home__soon" data-reveal>
          <span className="merch-home__soon-code mono">SUBSCHEMATIC OBJECTS / 01</span>
          <p className="merch-home__soon-title">COMING SOON</p>
          <div className="merch-home__soon-meta">
            <span className="status-dot" aria-hidden="true" />
            <span className="mono">UNDERGROUND TEE / IN DEVELOPMENT</span>
          </div>
        </div>

        <div className="merch-home__foot">
          <span className="mono">UNDERGROUND TEE / BACK PRINT</span>
          <span className="mono">STATUS / COMING SOON</span>
          <span className="mono">AVAILABILITY / TBC</span>
        </div>
      </div>
    </section>
  );
}
