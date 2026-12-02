import { Link } from 'react-router-dom';
import { useMeta } from '../lib/useMeta';
import { Wordmark } from '../components/Brand';
import { Emblem } from '../components/Emblem';

export default function NotFound() {
  useMeta(
    '404 — SUBSCHEMATIC COLLECTIVE',
    'This transmission could not be found. Return to the frequency.',
  );

  return (
    <div className="not-found">
      <Emblem className="not-found__seal" />
      <span className="mono">SIGNAL LOST / 404</span>
      <h1 className="not-found__title">THIS FREQUENCY<br />IS OFF THE DIAL.</h1>
      <p>
        The page you were looking for is not in the file. It may have moved, or it may never have
        been transmitted.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="action action--lime">
          <span className="action__label">RETURN HOME</span>
          <span aria-hidden="true">↗</span>
        </Link>
        <Link to="/programme" className="action action--outline">
          <span className="action__label">THE PROGRAMME</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <Wordmark className="not-found__wordmark" />
    </div>
  );
}
