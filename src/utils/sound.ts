let current: HTMLAudioElement | null = null;

export const stopSound = () => {
  if (current) {
    current.pause();
    current = null;
  }
};

// Plays one clip at a time, so starting a new sound stops the previous one
export const playSound = (src: string, volume = 0.7) => {
  stopSound();
  const audio = new Audio(src);
  audio.volume = volume;
  current = audio;
  audio.play().catch(() => {});
  return audio;
};
