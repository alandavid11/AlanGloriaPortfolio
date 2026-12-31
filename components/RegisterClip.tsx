import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface LoopClipProps {
  /** File in public/, without the extension: an .mp4 and its .webp poster. */
  file: string;
  width: number;
  height: number;
  /** What the button plays or pauses. */
  name: string;
  /** What the clip shows. */
  label: string;
  className?: string;
}

/** A silent clip that plays while it is on screen; with reduced motion it waits for the button. */
export const LoopClip: React.FC<LoopClipProps> = ({ file, width, height, name, label, className = '' }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    stopped.current = playing;
    if (playing) ref.current?.pause();
    else ref.current?.play().catch(() => {});
  };

  return (
    <div className={`relative overflow-hidden bg-[#f5f5f7] ${className}`}>
      <video
        ref={ref}
        src={`/${file}.mp4`}
        poster={`/${file}.webp`}
        width={width}
        height={height}
        className="w-full h-full object-cover"
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} ${name}`}
        className="absolute top-3 left-3 z-10 grid place-items-center w-10 h-10 rounded-full bg-black/70 text-white transition-opacity hover:opacity-80"
      >
        {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>
    </div>
  );
};

/** A sale on the two-screen register. */
export const RegisterClip: React.FC<{ className?: string }> = ({ className }) => (
  <LoopClip
    file="posme-two-screens"
    width={1440}
    height={732}
    name="the register demo"
    label="3D model of the two-screen register during a sale: the customer screen reads Ana's card, greets her by name, lists her order, asks about the tip and adds her stamp"
    className={className}
  />
);
