import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { Action, SectionHeader, SplitLines } from '../components/Brand';
import { merch } from '../content/merch';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

export default function Merch() {
  useMeta(
    'Merch — SUBSCHEMATIC COLLECTIVE',
    'The Underground tee. A prototype design study in two verified colourways — white/red and blue/red. Not for sale.',
  );
  usePageReveal([]);
  const [activeColorway, setActiveColorway] = useState(merch.colorways[0].id);
  const colorway =
    merch.colorways.find((item) => item.id === activeColorway) ?? merch.colorways[0];

  return (
    <div className="merch-page">
      <PageHero
        index="06"
        label="MERCH"
        meta="STUDY / PROTOTYPE"
        lines={['WEAR THE', 'FREQUENCY.']}
        description="The Underground tee exists as a prototype: a design study in the circle, the map and the word. No price, no cart, no quiet pre-order. When it is real, it will be here."
        stats={[
          { label: 'STATUS', value: 'PROTOTYPE' },
          { label: 'COLORWAYS', value: '02' },
          { label: 'SALE', value: 'NOT OPEN' },
        ]}
      />

      <section className="merch-product">
        <div className="shell">
          <div className="merch-product__grid">
            <div className="merch-product__visual">
              <div className="merch-product__stage">
                <img
                  key={colorway.id}
                  src={colorway.image}
                  alt={colorway.alt}
                  width={1152}
                  height={1536}
                  loading="eager"
                  decoding="async"
                />
                <span className="merch-product__badge mono">PROTOTYPE / NOT FOR SALE</span>
                <span className="merch-product__code mono">{colorway.code}</span>
              </div>
              <div className="merch-product__thumbs" role="group" aria-label="Colourways">
                {merch.colorways.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`merch-thumb ${item.id === colorway.id ? 'is-active' : ''}`}
                    onClick={() => setActiveColorway(item.id)}
                    aria-pressed={item.id === colorway.id}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={1152}
                      height={1536}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="mono">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="merch-product__body">
              <span className="mono">SUBSCHEMATIC OBJECTS / 01</span>
              <h2 className="merch-product__title">{merch.name}</h2>
              <p className="merch-product__subline mono">{merch.subline}</p>
              <p className="merch-product__intro">{merch.intro}</p>

              <div className="merch-product__selected">
                <span className="mono">COLORWAY</span>
                <strong>{colorway.name}</strong>
                <span className="mono">UNISEX / HEAVYWEIGHT COTTON / BACK PRINT</span>
              </div>

              <dl className="merch-fields">
                {merch.fields.map((field) => (
                  <div key={field.label}>
                    <dt className="mono">{field.label}</dt>
                    <dd className={field.value === 'TBC' ? 'is-tbc' : ''}>{field.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="merch-product__status">
                <span className="status-dot" aria-hidden="true" />
                <span>{merch.status}</span>
              </div>

              <div className="merch-product__actions">
                <Action href={merch.ctaHref} variant="lime" magnetic>
                  {merch.cta}
                </Action>
                <Action to="/archive" variant="outline">
                  SEE IT IN THE ARCHIVE
                </Action>
              </div>

              <p className="merch-product__note mono">
                PRICE, SIZING, FABRIC WEIGHT AND FRONT PRINT ARE NOT YET CONFIRMED. NO PURCHASE
                IS POSSIBLE FROM THIS PAGE.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark merch-notes">
        <div className="shell">
          <SectionHeader index="01" label="THE GRAPHIC" meta="THREE SIGNALS" />
          <SplitLines
            as="h2"
            className="display display--lg"
            lines={['THE CIRCLE.', 'THE MAP. THE WORD.']}
          />
          <div className="merch-notes__grid" data-reveal-group>
            {merch.notes.map((note) => (
              <article key={note.index} data-reveal-item>
                <span className="mono">{note.index}</span>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </article>
            ))}
          </div>

          <figure className="merch-detail">
            <img
              src={merch.detailImage}
              alt={merch.detailAlt}
              width={1200}
              height={1200}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mono">
              DETAIL / BACK PRINT — BLUE FIGURES, RED MAP, WHITE TYPE
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--light merch-honesty">
        <div className="shell">
          <SectionHeader index="02" label="THE STATUS" meta="HONEST OBJECT" light />
          <div className="merch-honesty__grid">
            <div>
              <h2 className="display display--md" data-reveal>
                NOT FOR SALE.
                <br />
                NOT YET.
              </h2>
            </div>
            <div className="merch-honesty__copy">
              <p data-reveal>
                Only two colourways have been publicly confirmed: white/red and blue/red. The tee
                is shown here as a design study, with the fields we know and honest gaps where we
                don’t. No invented price. No invented sizes.
              </p>
              <p data-reveal>
                If a production run happens, it will be announced through the collective’s
                channels with confirmed pricing and sizing. Until then, the object remains a
                prototype.
              </p>
              <div className="merch-honesty__actions">
                <Action href={merch.ctaHref} variant="outline">
                  REGISTER INTEREST
                </Action>
                <Action to="/contact" variant="outline">
                  ASK A QUESTION
                </Action>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
