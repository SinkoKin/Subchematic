import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { formatTime, type Track } from '../content/music';
import { useSoundCloud } from '../lib/useSoundCloud';
import { ArrowUpRight, PauseIcon, PlayIcon, VolumeIcon } from './Icons';

function hashSeed(value: string) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useWaveform(id: string, count: number) {
  return useMemo(() => {
    const random = mulberry32(hashSeed(id));
    return Array.from({ length: count }, (_, index) => {
      const envelope = Math.sin((index / count) * Math.PI);
      return Math.round(10 + random() * 62 + envelope * 26);
    });
  }, [id, count]);
}

function SvgCover({ track }: { track: Track }) {
  return (
    <div className="cover-svg" aria-hidden="true">
      <span className="cover-svg__top">SCALABLE VECTOR GROOVE</span>
      <strong className="cover-svg__mark">SVG</strong>
      <span className="cover-svg__line" />
      <span className="cover-svg__title">{track.title}</span>
      <span className="cover-svg__bottom">
        <span>MARRAKECH / 31.6295° N</span>
        <span>{track.duration}</span>
      </span>
    </div>
  );
}

type SoundPlayerProps = {
  tracks: Track[];
  initialId?: string;
  onTrackChange?: (id: string) => void;
  compact?: boolean;
};

export function SoundPlayer({
  tracks,
  initialId,
  onTrackChange,
  compact = false,
}: SoundPlayerProps) {
  const [currentId, setCurrentId] = useState(initialId ?? tracks[0].id);
  const [volume, setVolumeState] = useState(0.8);
  const [dragging, setDragging] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);

  const current = tracks.find((track) => track.id === currentId) ?? tracks[0];
  const currentIndex = tracks.findIndex((track) => track.id === current.id);
  const player = useSoundCloud(iframeRef, current.url);
  const bars = useWaveform(current.id, compact ? 56 : 96);

  const fallbackDuration = current.durationMs / 1000;
  const duration = player.duration || fallbackDuration;
  const progress = duration > 0 ? Math.min(1, player.position / duration) : 0;

  const embedUrl = useMemo(
    () =>
      `https://w.soundcloud.com/player/?url=${encodeURIComponent(
        current.url,
      )}&color=%23c6ff32&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`,
    [current.url],
  );

  const selectTrack = (id: string) => {
    if (id === current.id) return;
    setCurrentId(id);
    onTrackChange?.(id);
  };

  const seekFromPointer = useCallback(
    (clientX: number) => {
      const rect = waveRef.current?.getBoundingClientRect();
      if (!rect) return;
      player.seek((clientX - rect.left) / rect.width);
    },
    [player],
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    seekFromPointer(event.clientX);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging) seekFromPointer(event.clientX);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging) seekFromPointer(event.clientX);
    setDragging(false);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      player.seek(Math.min(1, progress + 0.02));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      player.seek(Math.max(0, progress - 0.02));
    } else if (event.key === 'Home') {
      event.preventDefault();
      player.seek(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      player.seek(1);
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      player.toggle();
    }
  };

  const setVolume = (value: number) => {
    setVolumeState(value);
    player.setVolume(value);
  };

  return (
    <div className={`player ${compact ? 'player--compact' : ''}`}>
      <div className="player__stage">
        <div className="player__art">
          {current.artwork ? (
            <img
              src={current.artwork}
              alt={`${current.artist} — ${current.title} artwork`}
              width={500}
              height={500}
              loading="lazy"
            />
          ) : (
            <SvgCover track={current} />
          )}
          <div className="player__art-meta" aria-hidden="true">
            <span>TX / {String(currentIndex + 1).padStart(2, '0')}</span>
            <span className={player.playing ? 'is-on' : ''}>
              {player.playing ? 'ON AIR' : player.ready ? 'STANDBY' : 'CONNECTING'}
            </span>
          </div>
        </div>

        <div className="player__body">
          <div className="player__meta">
            <span>{current.artist}</span>
            <span>
              {current.type} / {current.year}
            </span>
          </div>

          <h3 className="player__title">{current.title}</h3>
          <p className="player__subtitle">{current.subtitle}</p>

          <div className="player__controls">
            <button
              type="button"
              className={`player__play ${player.playing ? 'is-playing' : ''}`}
              onClick={player.toggle}
              disabled={!player.ready}
              aria-label={
                player.ready
                  ? `${player.playing ? 'Pause' : 'Play'} ${current.title} by ${current.artist}`
                  : 'Player loading'
              }
            >
              {player.playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <span className="player__play-label">
              {!player.ready ? 'LOADING' : player.playing ? 'PAUSE' : 'PLAY'}
            </span>

            <div className="player__clock" aria-live="off">
              <span>{formatTime(player.position)}</span>
              <span className="player__clock-divider">/</span>
              <span>{formatTime(duration)}</span>
            </div>

            <div className="player__volume">
              <VolumeIcon aria-hidden="true" />
              <label className="sr-only" htmlFor={`volume-${current.id}`}>
                Volume
              </label>
              <input
                id={`volume-${current.id}`}
                type="range"
                min="0"
                max="100"
                value={Math.round(volume * 100)}
                onChange={(event) => setVolume(Number(event.target.value) / 100)}
              />
            </div>

            <a
              className="player__external"
              href={current.url}
              target="_blank"
              rel="noreferrer noopener"
            >
              SOUNDCLOUD <ArrowUpRight />
            </a>
          </div>

          <div className="player__wave-wrap" ref={waveRef}>
            <div className="player__bars" aria-hidden="true">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className={index / bars.length < progress ? 'is-played' : ''}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div
              className="player__scrub"
              role="slider"
              tabIndex={0}
              aria-label={`Seek within ${current.title}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              aria-valuetext={`${formatTime(player.position)} of ${formatTime(duration)}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onKeyDown={onKeyDown}
            />
          </div>

          <div className="player__foot">
            <span>PLAYBACK VIA SOUNDCLOUD / OFFICIAL STREAM</span>
            <span>{player.error ? 'SIGNAL LOST' : 'NO AUTOPLAY'}</span>
          </div>

          {player.error && (
            <p className="player__error">
              THE STREAM COULD NOT BE REACHED.{' '}
              <a href={current.url} target="_blank" rel="noreferrer noopener">
                OPEN ON SOUNDCLOUD <ArrowUpRight />
              </a>
            </p>
          )}
        </div>
      </div>

      {tracks.length > 1 && (
        <div className="player__list" role="list" aria-label="Transmissions">
          {tracks.map((track, index) => (
            <button
              key={track.id}
              type="button"
              role="listitem"
              className={`player__list-item ${track.id === current.id ? 'is-active' : ''}`}
              onClick={() => selectTrack(track.id)}
              aria-pressed={track.id === current.id}
            >
              <span className="player__list-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="player__list-artist">{track.artist}</span>
              <span className="player__list-title">{track.title}</span>
              <span className="player__list-type">{track.type}</span>
              <span className="player__list-duration">{track.duration}</span>
              <span className="player__list-signal" aria-hidden="true">
                {track.id === current.id ? (
                  player.playing ? (
                    <span className="signal-bars is-playing">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    <span className="signal-dot" />
                  )
                ) : null}
              </span>
            </button>
          ))}
        </div>
      )}

      <iframe
        key={current.id}
        ref={iframeRef}
        className="player__frame"
        title={`SoundCloud player — ${current.title} by ${current.artist}`}
        src={embedUrl}
        width="320"
        height="166"
        allow="autoplay; encrypted-media"
        aria-hidden="true"
        tabIndex={-1}
        loading="eager"
      />
    </div>
  );
}
