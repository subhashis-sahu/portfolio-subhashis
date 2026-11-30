import React, { useRef, useState, useEffect } from "react";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import "./BackgroundMusic.css";

function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioRef.current.volume = 0.2;
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (isPlaying) {
      audio.pause();
    } else {
      try {
        await audio.play();
      } catch (error) {
        console.log("Audio playback failed:", error);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/background.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        className={`music-button ${isPlaying ? "playing" : ""}`}
        onClick={toggleMusic}
        title={isPlaying ? "Pause Music" : "Play Music"}
        aria-label={isPlaying ? "Pause Music" : "Play Music"}
      >
        {isPlaying ? <VolumeUpIcon /> : <VolumeOffIcon />}
      </button>
    </>
  );
}

export default BackgroundMusic;