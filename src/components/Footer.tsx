import { Link } from 'react-router-dom';
import { nav, site } from '../content/site';
import { scrollToTop } from '../lib/useSmoothScroll';
import { SplitLines, Wordmark } from './Brand';
import { ArrowUpRight, ArrowRight } from './Icons';
import { LocalTime } from './LocalTime';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__signal" aria-hidden="true">
        <span />
        <i />
        <span />
      </div>

      <div className="footer__head">
        <span className="mono footer__eyebrow">FINAL TRANSMISSION / 2026</span>
        <SplitLines
          as="h2"
          className="footer__title"
          lines={['THE FREQUENCY', "DOESN'T END HERE."]}
        />
      </div>

      <div className="footer__grid">
        <div className="footer__col">
          <span className="footer__label">EXPLORE</span>
          <nav className="footer__nav" aria-label="Footer">
            {nav.map((item) => (
              <Link key={item.path} to={item.path} className="footer__nav-link">
                <span className="mono">{item.index}</span>
                {item.label}
                <ArrowRight />
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer__col">
          <span className="footer__label">CHANNELS</span>
          <a className="footer__big-link" href={site.instagram} target="_blank" rel="noreferrer noopener">
            INSTAGRAM <ArrowUpRight />
          </a>
          <a className="footer__big-link" href={site.soundcloud} target="_blank" rel="noreferrer noopener">
            SOUNDCLOUD <ArrowUpRight />
          </a>
          <span className="footer__big-link footer__big-link--muted" aria-disabled="true">
            BANDCAMP <em>SOON</em>
          </span>
          <a className="footer__big-link" href={site.instagramDM} target="_blank" rel="noreferrer noopener">
            CONTACT <ArrowUpRight />
          </a>
        </div>

        <div className="footer__col footer__col--location">
          <span className="footer__label">LOCATION</span>
          <p className="footer__location">
            MARRAKECH
            <br />
            MOROCCO
          </p>
          <p className="mono footer__coords">{site.coordinatesShort}</p>
          <LocalTime className="footer__time" />
          <a
            className="footer__map"
            href="https://www.google.com/maps/search/?api=1&query=Marrakech+Morocco"
            target="_blank"
            rel="noreferrer noopener"
          >
            OPEN MAP <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="footer__wordmark-wrap" aria-hidden="true">
        <Wordmark className="footer__wordmark" />
      </div>

      <div className="footer__bottom">
        <span className="mono">{site.copyright}</span>
        <span className="mono footer__credit">{site.credit}</span>
        <button type="button" className="footer__top" onClick={() => scrollToTop(false)}>
          BACK TO TOP <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}
