import React, { useState, useEffect } from 'react';

export default function Typewriter({ text, speed = 30, onComplete }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Reset when text changes
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, onComplete]);

  return (
    <span className="font-serif italic text-lg md:text-xl leading-relaxed text-slate-700 dark:text-slate-200 tracking-wide whitespace-pre-line">
      {displayedText}
      {currentIndex < text.length && (
        <span className="inline-block w-1.5 h-5 ml-1 bg-pink-500 dark:bg-pink-400 animate-[pulse_1s_infinite] align-middle">|</span>
      )}
    </span>
  );
}
