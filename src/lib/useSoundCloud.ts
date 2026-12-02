import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

type SoundCloudWidget = {
  bind: (event: string, listener: (payload?: unknown) => void) => void;
  unbind: (event: string) => void;
  play: () => void;
  pause: () => void;
  seekTo: (position: number) => void;
  setVolume: (volume: number) => void;
  getDuration: () => number;
  getPosition: () => number;
};

type SoundCloudEvents = {
  READY: string;
  PLAY: string;
  PAUSE: string;
  FINISH: string;
  PLAY_PROGRESS: string;
  SEEK: string;
  ERROR: string;
};

type SoundCloudFactory = ((iframe: HTMLIFrameElement) => SoundCloudWidget) & {
  Events: SoundCloudEvents;
};

declare global {
  interface Window {
    SC?: { Widget: SoundCloudFactory };
  }
}

let apiPromise: Promise<void> | null = null;

function loadWidgetApi() {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.SC?.Widget) return Promise.resolve();
  if (apiPromise) return apiPromise;

  apiPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-soundcloud-api]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('SoundCloud API failed')));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://w.soundcloud.com/player/api.js';
    script.async = true;
    script.dataset.soundcloudApi = 'true';
    script.onload = () => resolve();
    script.onerror = () => {
      apiPromise = null;
      reject(new Error('SoundCloud API failed'));
    };
    document.head.appendChild(script);
  });

  return apiPromise;
}

type PlayerState = {
  ready: boolean;
  playing: boolean;
  duration: number;
  position: number;
  error: string | null;
};

const initialState: PlayerState = {
  ready: false,
  playing: false,
  duration: 0,
  position: 0,
  error: null,
};

export function useSoundCloud(
  iframeRef: RefObject<HTMLIFrameElement | null>,
  url: string,
  enabled = true,
) {
  const [state, setState] = useState<PlayerState>(initialState);
  const widgetRef = useRef<SoundCloudWidget | null>(null);
  const readyRef = useRef(false);
  const volumeRef = useRef(0.8);

  useEffect(() => {
    if (!enabled) return;
    readyRef.current = false;
    setState(initialState);

    let disposed = false;
    let poll: number | undefined;
    let timeout: number | undefined;

    const markReady = () => {
      if (disposed || readyRef.current || !widgetRef.current) return;
      readyRef.current = true;
      if (poll) window.clearInterval(poll);
      if (timeout) window.clearTimeout(timeout);
      const duration = widgetRef.current.getDuration();
      setState((current) => ({
        ...current,
        ready: true,
        error: null,
        duration: Number.isFinite(duration) && duration > 0 ? duration : current.duration,
      }));
      try {
        widgetRef.current.setVolume(volumeRef.current * 100);
      } catch {
        /* widget may not accept volume yet */
      }
    };

    loadWidgetApi()
      .then(() => {
        if (disposed || !iframeRef.current || !window.SC) return;
        const factory = window.SC.Widget;
        const events = factory.Events;
        const widget = factory(iframeRef.current);
        widgetRef.current = widget;

        const onPlay = () => setState((current) => ({ ...current, playing: true, error: null }));
        const onPause = () => setState((current) => ({ ...current, playing: false }));
        const onFinish = () =>
          setState((current) => ({ ...current, playing: false, position: 0 }));
        const onProgress = (payload?: unknown) => {
          const data = payload as { currentPosition?: number } | undefined;
          if (typeof data?.currentPosition === 'number') {
            setState((current) => ({ ...current, position: data.currentPosition! / 1000 }));
          }
        };
        const onSeek = (payload?: unknown) => {
          const data = payload as { currentPosition?: number } | undefined;
          if (typeof data?.currentPosition === 'number') {
            setState((current) => ({ ...current, position: data.currentPosition! / 1000 }));
          }
        };
        const onError = () =>
          setState((current) => ({ ...current, error: 'unavailable', playing: false }));

        widget.bind(events.READY, markReady);
        widget.bind(events.PLAY, onPlay);
        widget.bind(events.PAUSE, onPause);
        widget.bind(events.FINISH, onFinish);
        widget.bind(events.PLAY_PROGRESS, onProgress);
        widget.bind(events.SEEK, onSeek);
        widget.bind(events.ERROR, onError);

        let attempts = 0;
        poll = window.setInterval(() => {
          attempts += 1;
          try {
            if (widget.getDuration() > 0) markReady();
          } catch {
            /* ignore */
          }
          if (attempts > 30 && poll) window.clearInterval(poll);
        }, 500);

        timeout = window.setTimeout(() => {
          if (!readyRef.current) {
            setState((current) =>
              current.ready ? current : { ...current, error: 'unavailable' },
            );
          }
        }, 15000);
      })
      .catch(() => {
        if (!disposed) setState((current) => ({ ...current, error: 'unavailable' }));
      });

    return () => {
      disposed = true;
      if (poll) window.clearInterval(poll);
      if (timeout) window.clearTimeout(timeout);
      const widget = widgetRef.current;
      widgetRef.current = null;
      if (widget && window.SC) {
        try {
          widget.pause();
          const events = window.SC.Widget.Events;
          [
            events.READY,
            events.PLAY,
            events.PAUSE,
            events.FINISH,
            events.PLAY_PROGRESS,
            events.SEEK,
            events.ERROR,
          ].forEach((event) => widget.unbind(event));
        } catch {
          /* widget already gone */
        }
      }
    };
  }, [iframeRef, url, enabled]);

  const toggle = useCallback(() => {
    const widget = widgetRef.current;
    if (!widget || !readyRef.current) return;
    try {
      if (state.playing) widget.pause();
      else widget.play();
    } catch {
      setState((current) => ({ ...current, error: 'unavailable' }));
    }
  }, [state.playing]);

  const seek = useCallback((fraction: number) => {
    const widget = widgetRef.current;
    if (!widget || !readyRef.current) return;
    const duration = widget.getDuration();
    if (!duration) return;
    try {
      widget.seekTo(Math.min(1, Math.max(0, fraction)) * duration);
    } catch {
      /* ignore */
    }
  }, []);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value));
    volumeRef.current = clamped;
    try {
      widgetRef.current?.setVolume(clamped * 100);
    } catch {
      /* ignore */
    }
  }, []);

  return { ...state, toggle, seek, setVolume };
}
