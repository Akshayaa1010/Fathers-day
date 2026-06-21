import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function BackgroundMusic({ playTrigger = false }) {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  // Initialize standard HTML5 audio element
  useEffect(() => {
    const audio = new Audio('/audio/background.m4a');
    audio.loop = true;
    audio.volume = 0; // Start muted for smooth fade-in
    audioRef.current = audio;

    return () => {
      if (audio) {
        audio.pause();
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, []);

  const fadeAudio = (targetVolume, duration = 1000) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    const steps = 20;
    const volumeStep = targetVolume / steps;
    const intervalTime = duration / steps;
    
    // If fading in, play immediately
    if (targetVolume > 0 && audio.paused) {
      audio.play().catch(err => {
        console.warn("Audio playback blocked by browser autocomplete/interaction policy:", err);
      });
    }

    let currentStep = 0;
    const startVolume = audio.volume;

    fadeIntervalRef.current = setInterval(() => {
      currentStep++;
      if (targetVolume > 0) {
        // Fade in
        audio.volume = Math.min(targetVolume, startVolume + (volumeStep * currentStep));
      } else {
        // Fade out
        audio.volume = Math.max(0, startVolume - ((startVolume / steps) * currentStep));
      }

      if (currentStep >= steps) {
        clearInterval(fadeIntervalRef.current);
        audio.volume = targetVolume;
        if (targetVolume === 0) {
          audio.pause();
        }
      }
    }, intervalTime);
  };

  const handleToggleMute = () => {
    if (isMuted) {
      fadeAudio(0.5, 1500); // Fade in to 50% volume over 1.5s
      setIsMuted(false);
    } else {
      fadeAudio(0, 1000); // Fade out to 0% over 1s
      setIsMuted(true);
    }
  };

  // Play when parent triggers (Start the Journey clicked)
  useEffect(() => {
    if (playTrigger && isMuted) {
      fadeAudio(0.5, 2000);
      setIsMuted(false);
    }
  }, [playTrigger]);

  return (
    <button
      onClick={handleToggleMute}
      className="fixed top-6 right-20 z-50 flex items-center gap-2 px-4 py-2 rounded-full glass-panel shadow-md text-pink-600 dark:text-pink-400 hover:scale-105 hover:bg-white/80 dark:hover:bg-slate-900/80 active:scale-95 transition-all duration-300 font-medium text-sm border border-pink-200/50 dark:border-pink-900/30"
      title={isMuted ? 'Unmute music' : 'Mute music'}
    >
      {isMuted ? (
        <>
          <VolumeX className="w-4 h-4 animate-pulse text-slate-500" />
          <span className="text-xs text-slate-500 font-sans">Music Muted</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-pink-500 animate-bounce" />
          <span className="text-xs text-pink-600 dark:text-pink-400 font-sans">Playing Music</span>
        </>
      )}
    </button>
  );
}
