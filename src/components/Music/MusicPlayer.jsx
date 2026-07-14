import { useEffect, useRef } from "react";
import song from "../../assets/music/birthday-song.mp3";

export default function MusicPlayer({ play }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;

    if (play) {
      audioRef.current.volume = 0.4; // Starts at 40% volume
      audioRef.current.play().catch((err) => {
        console.error("Audio playback failed:", err);
      });
    } else {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [play]);

  return (
    <audio
      ref={audioRef}
      src={song}
      loop
      preload="auto"
    />
  );
}