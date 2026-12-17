import { useEffect, useRef, useState } from 'react';
import { HiMusicalNote, HiPlay, HiStop } from 'react-icons/hi2';
import { playSound, stopSound } from '../../utils/sound';

interface SoundButtonProps {
  src: string;
  label: string;
  volume?: number;
  // Music note + pulsing play button instead of a text label
  iconOnly?: boolean;
  className?: string;
}

const SoundButton = ({ src, label, volume, iconOnly, className = '' }: SoundButtonProps) => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Stop our own sound when leaving the page, but never someone else's
  useEffect(
    () => () => {
      if (audioRef.current && !audioRef.current.paused) stopSound();
    },
    [],
  );

  const toggle = () => {
    if (playing) {
      stopSound();
      return;
    }
    const audio = playSound(src, volume);
    audioRef.current = audio;
    setPlaying(true);
    // Fires when it ends, is stopped, or another sound takes over
    const done = () => setPlaying(false);
    audio.addEventListener('ended', done, { once: true });
    audio.addEventListener('pause', done, { once: true });
  };

  if (iconOnly) {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={`${playing ? 'Stop' : 'Play'}: ${label} (plays sound)`}
        title={playing ? 'Stop' : label}
        className={`group inline-flex items-center gap-3 ${className}`}
      >
        <span className="relative flex h-12 w-12 shrink-0">
          {!playing && <span className="absolute inset-0 rounded-full bg-[#FF3A2F] opacity-60 animate-ping" />}
          <span
            className={`relative flex h-12 w-12 items-center justify-center rounded-full bg-[#FF3A2F] text-white shadow-lg shadow-[#FF3A2F]/40 transition-transform group-hover:scale-110 ${
              playing ? 'animate-pulse' : ''
            }`}
          >
            {playing ? <HiStop className="w-5 h-5" /> : <HiPlay className="w-5 h-5 ml-0.5" />}
          </span>
        </span>
        <HiMusicalNote
          aria-hidden="true"
          className={`w-6 h-6 text-[#FF3A2F] ${playing ? 'animate-bounce' : 'opacity-80 group-hover:opacity-100'}`}
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={`${playing ? 'Stop' : 'Play'}: ${label} (plays sound)`}
      className={`inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors ${className}`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
          playing ? 'border-[#FF3A2F] bg-[#FF3A2F] text-white animate-pulse' : 'border-gray-500'
        }`}
      >
        {playing ? <HiStop className="w-4 h-4" /> : <HiPlay className="w-4 h-4 ml-0.5" />}
      </span>
      {playing ? 'Stop' : label}
    </button>
  );
};

export default SoundButton;
