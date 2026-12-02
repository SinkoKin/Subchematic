import { tracks } from '../content/music';
import { Action, SectionHeader, SplitLines } from '../components/Brand';
import { SoundPlayer } from '../components/SoundPlayer';

const homeTracks = tracks.filter((track) => track.artist.includes('PSI')).slice(0, 4);

export function SoundSection() {
  return (
    <section className="section section--dark sound-home" aria-labelledby="sound-home-title">
      <div className="shell">
        <SectionHeader index="02" label="SOUND" meta="OFFICIAL STREAMS / NO AUTOPLAY" />

        <div className="section-intro">
          <SplitLines as="h2" className="display display--lg" lines={['SELECTED', 'FREQUENCIES.']} />
          <div className="section-intro__aside" data-reveal>
            <p>
              Recorded transmissions from the collective and its orbit. Pre-masters, extended
              mixes and sets — streamed through the artists’ official SoundCloud channels.
            </p>
            <Action to="/sound" variant="outline">
              ALL FREQUENCIES
            </Action>
          </div>
        </div>

        <div className="sound-home__panel">
          <SoundPlayer tracks={homeTracks} compact />
        </div>

        <div className="sound-home__foot">
          <span className="mono">SIGNAL / PSI Ψ — SUBSCHEMATIC</span>
          <span className="mono">PLAYBACK VIA SOUNDCLOUD WIDGET API</span>
          <span className="mono">MARRAKECH / 2026</span>
        </div>
      </div>
    </section>
  );
}
