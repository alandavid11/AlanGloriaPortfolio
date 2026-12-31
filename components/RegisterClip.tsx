import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/** A sale on the two-screen register. It plays while it is on screen; with reduced motion it waits for the button. */
export const RegisterClip: React.FC<{ className?: string }> = ({ className = '' }) => {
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
        src="/posme-two-screens.mp4"
        poster="/posme-two-screens.webp"
        width={1440}
        height={732}
        className="w-full h-full object-cover"
        aria-label="3D model of the two-screen register during a sale: the customer screen reads Ana's card, greets her by name, lists her order, asks about the tip and adds her stamp"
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
        aria-label={playing ? 'Pause the register demo' : 'Play the register demo'}
        className="absolute top-3 left-3 z-10 grid place-items-center w-10 h-10 rounded-full bg-black/70 text-white transition-opacity hover:opacity-80"
      >
        {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>
    </div>
  );
};
