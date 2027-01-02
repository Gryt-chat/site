import { Spinner } from "@gryt/ui";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { PiPauseFill, PiPlayFill, PiWarningCircle } from "react-icons/pi";

import styles from "./AudioClip.module.css";

function clock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "–:––";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** The chat audio player's capsule, without volume and the options menu. */
export function AudioClip({ src, label, children }: { src: string; label: string; children?: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(Number.NaN);
  const [buffered, setBuffered] = useState(0);

  const togglePlay = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => {});
    else el.pause();
  };

  // The slider handles its own arrows; this gives the play button the same ±5 s.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const el = audio.current;
    if (!el || (e.target as HTMLElement).closest("input") || !Number.isFinite(el.duration)) return;
    if (e.key === "ArrowLeft") el.currentTime = Math.max(0, el.currentTime - 5);
    else if (e.key === "ArrowRight") el.currentTime = Math.min(el.duration, el.currentTime + 5);
    else return;
    e.preventDefault();
  };

  const known = Number.isFinite(duration) && duration > 0;
  const played = known ? (time / duration) * 100 : 0;

  return (
    <div className={styles.player}>
      <span className={styles.label}>{label}</span>
      <div className={styles.capsule} role="group" aria-label={label} onKeyDown={onKeyDown}>
        <audio
          ref={audio}
          preload="none"
          src={src}
          onPlay={(e) => {
            setPlaying(true);
            const self = e.currentTarget;
            document.querySelectorAll("audio").forEach((other) => other !== self && other.pause());
          }}
          onPause={() => setPlaying(false)}
          onWaiting={() => setWaiting(true)}
          onPlaying={() => setWaiting(false)}
          onCanPlay={() => setWaiting(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onProgress={(e) => {
            const el = e.currentTarget;
            if (el.buffered.length && el.duration) setBuffered((el.buffered.end(el.buffered.length - 1) / el.duration) * 100);
          }}
          onError={() => {
            setFailed(true);
            setWaiting(false);
          }}
        />
        {failed ? (
          <>
            <PiWarningCircle size={18} aria-hidden className={styles.warn} />
            <span className={styles.failed} role="alert">This clip couldn&rsquo;t be played.</span>
          </>
        ) : (
          <>
            <button type="button" className={styles.play} aria-label={playing ? "Pause" : "Play"} onClick={togglePlay}>
              {waiting && playing && <Spinner size={20} aria-label="Loading audio" />}
              {!waiting && playing && <PiPauseFill size={16} aria-hidden />}
              {!playing && <PiPlayFill size={16} aria-hidden />}
            </button>
            <span className={styles.time}>{clock(time)}</span>
            <input
              type="range"
              className={styles.seek}
              aria-label="Seek"
              aria-valuetext={`${clock(time)} of ${clock(duration)}`}
              min={0}
              max={known ? duration : 0}
              step={0.1}
              value={time}
              disabled={!known}
              onChange={(e) => {
                const el = audio.current;
                if (el) el.currentTime = Number(e.target.value);
                setTime(Number(e.target.value));
              }}
              style={{ "--played": `${played}%`, "--buffered": `${buffered}%` } as CSSProperties}
            />
            <span className={styles.time}>{clock(duration)}</span>
          </>
        )}
      </div>
      {children && <div className={styles.note}>{children}</div>}
    </div>
  );
}

export function AudioClips({ children }: { children: ReactNode }) {
  return <div className={styles.stack}>{children}</div>;
}
