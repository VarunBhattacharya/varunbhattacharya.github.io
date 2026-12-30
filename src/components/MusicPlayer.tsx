import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE } from '../data/content';

const tracks = SITE.music;
const KEY_VOLUME = 'player.volume';
const KEY_SHUFFLE = 'player.shuffle';
const KEY_SESSION = 'player.session'; // sessionStorage: what was playing, so the next page can carry on

interface Saved { i: number; t: number; p: boolean; at: number }

function readSaved(): Saved | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY_SESSION) || 'null') as Saved | null;
    if (s && Number.isInteger(s.i) && s.i >= 0 && s.i < tracks.length) return s;
  } catch { /* ignore */ }
  return null;
}

function randomOther(current: number): number {
  if (tracks.length < 2) return current;
  let i = current;
  while (i === current) i = Math.floor(Math.random() * tracks.length);
  return i;
}

/**
 * Music player, designed to stay out of the way.
 *  - Resting: a small frosted-glass orb in the bottom-right corner, faded.
 *  - Hover / keyboard focus / tap: it unfolds into the full controls and brightens.
 *  - It also "peeks" open for a few seconds on arrival (hint) and when a new song starts.
 *
 * Behaviour:
 *  - The first tap / click / key press anywhere on the page starts the music
 *    (browsers don't allow sound before a visitor interacts).
 *  - After that the visitor is in control: pausing stays paused.
 *  - Volume and shuffle are remembered between visits.
 *  - The same player is on the landing, loading and main pages. Before a page unloads, the current
 *    song + position are saved (sessionStorage); the next page resumes right there. If the browser
 *    refuses to autoplay on the new page, the first tap resumes that same song.
 *  - `headless`: no visible UI (used on the loading page, whose CSS styles every <div>).
 */
export default function MusicPlayer({ headless = false }: { headless?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const started = useRef(false);
  const history = useRef<number[]>([]);
  const indexRef = useRef(0);
  const shuffleRef = useRef(true);
  const resume = useRef<Saved | null>(null); // saved state waiting for a tap (autoplay was refused)
  const skipPeek = useRef(false);
  const wantPlay = useRef(false); // what the VISITOR wants (browsers also pause audio themselves while a page unloads)
  const peekTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(true);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [open, setOpen] = useState(false); // pinned open by a tap on the orb
  const [peek, setPeek] = useState(false); // temporarily open (hint / now-playing)

  /** Open the bar for a few seconds, then let it fold away again. */
  const showPeek = useCallback((ms = 3500) => {
    setPeek(true);
    if (peekTimer.current) clearTimeout(peekTimer.current);
    peekTimer.current = setTimeout(() => setPeek(false), ms);
  }, []);

  /** Load a track and try to play it. */
  const playIndex = useCallback((i: number) => {
    const a = audio.current;
    if (!a) return;
    indexRef.current = i;
    wantPlay.current = true;
    setIndex(i);
    a.src = tracks[i].src;
    a.play().catch((err: unknown) => {
      // Pausing / skipping while a song is still loading cancels the pending play: that is not an error.
      if ((err as DOMException)?.name === 'AbortError') return;
      // Blocked by the browser (no interaction yet) - allow another try on the next tap.
      started.current = false;
      resume.current = { i, t: resume.current?.t ?? a.currentTime ?? 0, p: true, at: Date.now() }; // the next tap carries on with this song
      setPlaying(false);
    });
  }, []);

  const next = useCallback(() => {
    history.current.push(indexRef.current);
    const i = shuffleRef.current ? randomOther(indexRef.current) : (indexRef.current + 1) % tracks.length;
    playIndex(i);
  }, [playIndex]);

  const previous = useCallback(() => {
    const a = audio.current;
    if (a && a.currentTime > 3) { a.currentTime = 0; return; } // like most players: first restart the song
    const i = history.current.pop() ?? (indexRef.current - 1 + tracks.length) % tracks.length;
    playIndex(i);
  }, [playIndex]);

  const start = useCallback(() => {
    started.current = true;
    const r = resume.current;
    if (r) { // carry on with the song from the previous page
      resume.current = null;
      const a = audio.current;
      if (a) {
        const t = r.t;
        a.addEventListener('loadedmetadata', () => { try { a.currentTime = t; } catch { /* ignore */ } }, { once: true });
      }
      playIndex(r.i);
      return;
    }
    playIndex(shuffleRef.current ? Math.floor(Math.random() * tracks.length) : indexRef.current);
  }, [playIndex]);

  const togglePlay = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (!started.current || !a.src) { start(); return; }
    if (a.paused) { wantPlay.current = true; a.play().catch(() => setPlaying(false)); } else { wantPlay.current = false; a.pause(); }
  }, [start]);

  /* Set up the audio element + restore saved settings (browser only). */
  useEffect(() => {
    const a = new Audio();
    a.preload = 'none';
    audio.current = a;

    try {
      const v = localStorage.getItem(KEY_VOLUME);
      if (v !== null && !Number.isNaN(Number(v))) { setVolume(Number(v)); a.volume = Number(v); } else { a.volume = 0.7; }
      const sh = localStorage.getItem(KEY_SHUFFLE);
      if (sh !== null) { shuffleRef.current = sh === '1'; setShuffle(sh === '1'); }
    } catch { a.volume = 0.7; }

    /* Pick up where the previous page left off. */
    const saved = readSaved();
    if (saved) {
      indexRef.current = saved.i;
      setIndex(saved.i);
      skipPeek.current = true;
      const t = saved.t + (saved.p ? (Date.now() - saved.at) / 1000 : 0);
      if (saved.p) {
        resume.current = { ...saved, t };
        start(); // tries to autoplay; if the browser refuses, `resume` is restored below
      } else {
        wantPlay.current = false;
        started.current = true; // the visitor had paused it: keep it paused, but remember the song
        a.src = tracks[saved.i].src;
        a.addEventListener('loadedmetadata', () => { try { a.currentTime = saved.t; } catch { /* ignore */ } }, { once: true });
      }
    }

    let lastSave = 0;
    const save = () => {
      if (!a.src) return;
      try {
        sessionStorage.setItem(KEY_SESSION, JSON.stringify({ i: indexRef.current, t: a.currentTime || 0, p: wantPlay.current, at: Date.now() }));
      } catch { /* ignore */ }
    };
    const onTime = () => { const n = Date.now(); if (n - lastSave > 1000) { lastSave = n; save(); } };
    a.addEventListener('timeupdate', onTime);
    a.addEventListener('pause', save);
    window.addEventListener('pagehide', save);

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => next();
    a.addEventListener('play', onPlay);
    a.addEventListener('pause', onPause);
    a.addEventListener('ended', onEnded);

    return () => {
      a.pause();
      a.removeEventListener('timeupdate', onTime);
      a.removeEventListener('pause', save);
      window.removeEventListener('pagehide', save);
      a.removeEventListener('play', onPlay);
      a.removeEventListener('pause', onPause);
      a.removeEventListener('ended', onEnded);
    };
  }, [next, start]);

  /* "Tap anywhere": the first interaction outside the player starts the music. */
  useEffect(() => {
    const onFirstInteraction = (e: Event) => {
      if (started.current) return;
      if (e instanceof KeyboardEvent && (e.key === 'Tab' || e.key === 'Shift')) return;
      if (root.current?.contains(e.target as Node)) return; // the player's own buttons handle themselves
      start();
    };
    const events = ['click', 'touchend', 'keydown'] as const;
    events.forEach((evt) => document.addEventListener(evt, onFirstInteraction, { passive: true }));
    return () => events.forEach((evt) => document.removeEventListener(evt, onFirstInteraction));
  }, [start]);

  /* A tap outside the player folds it back (touch screens have no "hover"). */
  useEffect(() => {
    if (!open) return;
    const onOutside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onOutside);
    return () => document.removeEventListener('pointerdown', onOutside);
  }, [open]);

  /* Arrival hint: a moment after the page loads, show "Tap anywhere for music". */
  useEffect(() => {
    const t = setTimeout(() => { if (!started.current) showPeek(4500); }, 1800);
    return () => { clearTimeout(t); if (peekTimer.current) clearTimeout(peekTimer.current); };
  }, [showPeek]);

  /* "Now playing" moment whenever the song changes. */
  useEffect(() => {
    if (skipPeek.current) { if (index === indexRef.current) skipPeek.current = false; return; } // restored from the previous page: no "now playing" toast
    if (started.current) showPeek(3500);
  }, [index, showPeek]);

  /* Keep the audio element in step with the volume/mute controls. */
  useEffect(() => {
    if (audio.current) audio.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  /* Show the track in the phone / keyboard media controls. */
  useEffect(() => {
    if (!('mediaSession' in navigator) || !started.current) return;
    const t = tracks[index];
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.composer, album: 'Varun Bhattacharya' });
    navigator.mediaSession.setActionHandler('play', togglePlay);
    navigator.mediaSession.setActionHandler('pause', togglePlay);
    navigator.mediaSession.setActionHandler('nexttrack', next);
    navigator.mediaSession.setActionHandler('previoustrack', previous);
  }, [index, playing, next, previous, togglePlay]);

  function onShuffle() {
    const v = !shuffle;
    shuffleRef.current = v;
    setShuffle(v);
    try { localStorage.setItem(KEY_SHUFFLE, v ? '1' : '0'); } catch { /* private mode - ignore */ }
  }

  function onVolume(v: number) {
    setVolume(v);
    setMuted(v === 0);
    try { localStorage.setItem(KEY_VOLUME, String(v)); } catch { /* ignore */ }
  }

  function onOrb() {
    if (!started.current) start(); // tapping the music icon obviously means "play"
    setOpen((o) => !o);
  }

  if (headless) return null;

  const track = tracks[index];
  const label = started.current || playing
    ? `${track.title} \u00b7 ${track.composer}`
    : resume.current ? 'Tap anywhere to resume' : 'Tap anywhere for music';
  const volumeIcon = muted || volume === 0 ? 'fa-volume-off' : volume < 0.5 ? 'fa-volume-down' : 'fa-volume-up';
  const expanded = open || peek;

  return (
    <div
      className={`music-player${playing ? ' is-playing' : ''}${expanded ? ' is-open' : ''}`}
      ref={root}
      role="group"
      aria-label="Background music player"
    >
      <div className="mp-body">
        <div className="mp-inner">
          <span className="mp-title" aria-live="polite" title={label}>{label}</span>

          <div className="mp-controls">
            <button type="button" className={`mp-btn${shuffle ? ' is-on' : ''}`} onClick={onShuffle}
              aria-label="Shuffle" aria-pressed={shuffle} title={shuffle ? 'Shuffle: on' : 'Shuffle: off'}>
              <i className="fa fa-random" aria-hidden="true" />
            </button>
            <button type="button" className="mp-btn" onClick={previous} aria-label="Previous track" title="Previous">
              <i className="fa fa-step-backward" aria-hidden="true" />
            </button>
            <button type="button" className="mp-btn mp-main" onClick={togglePlay}
              aria-label={playing ? 'Pause music' : 'Play music'} title={playing ? 'Pause' : 'Play'}>
              <i className={`fa ${playing ? 'fa-pause' : 'fa-play'}`} aria-hidden="true" />
            </button>
            <button type="button" className="mp-btn" onClick={next} aria-label="Next track" title="Next">
              <i className="fa fa-step-forward" aria-hidden="true" />
            </button>
          </div>

          <div className="mp-volume">
            <button type="button" className="mp-btn" onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted} title={muted ? 'Unmute' : 'Mute'}>
              <i className={`fa ${volumeIcon}`} aria-hidden="true" />
            </button>
            <input type="range" className="mp-slider" min={0} max={1} step={0.05}
              value={muted ? 0 : volume} onChange={(e) => onVolume(Number(e.target.value))}
              aria-label="Volume" />
          </div>
        </div>
      </div>

      <button type="button" className="mp-orb" onClick={onOrb} aria-expanded={expanded}
        aria-label="Music player" title="Music">
        {playing
          ? <span className="mp-eq" aria-hidden="true"><i /><i /><i /></span>
          : <i className="fa fa-music" aria-hidden="true" />}
      </button>
    </div>
  );
}
