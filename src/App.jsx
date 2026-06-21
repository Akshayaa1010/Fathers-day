import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import Hero from './components/Hero';
import Slideshow from './components/Slideshow';
import HeartParticles from './components/HeartParticles';
import BackgroundMusic from './components/BackgroundMusic';

function App() {
  const [theme, setTheme] = useState('light');
  const [stage, setStage] = useState('landing'); // 'landing' | 'journey'
  const [playMusicTrigger, setPlayMusicTrigger] = useState(false);

  // Initialize theme from local storage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const startJourney = () => {
    setStage('journey');
    setPlayMusicTrigger(true);
  };

  const resetJourney = () => {
    setStage('landing');
    setPlayMusicTrigger(false);
  };

  return (
    <div className="relative min-h-screen w-full gradient-bg flex flex-col items-center justify-center overflow-x-hidden transition-all duration-700">
      {/* Background floating hearts */}
      <HeartParticles />

      {/* Background synthesizer piano player */}
      <BackgroundMusic playTrigger={playMusicTrigger} />

      {/* Floating Theme Controller */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 p-3 rounded-full glass-panel shadow-md text-slate-700 dark:text-slate-200 hover:scale-110 active:scale-95 transition-all duration-300 border border-white/20 dark:border-slate-800/40 cursor-pointer"
        title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      >
        {theme === 'light' ? (
          <Moon className="w-5 h-5 text-slate-600" />
        ) : (
          <Sun className="w-5 h-5 text-amber-400" />
        )}
      </button>

      {/* Main page stage with Framer Motion page switch fade */}
      <div className="w-full flex-grow flex items-center justify-center z-10 relative">
        <AnimatePresence mode="wait">
          {stage === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full flex items-center justify-center"
            >
              <Hero onStart={startJourney} />
            </motion.div>
          ) : (
            <motion.div
              key="journey"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full flex items-center justify-center"
            >
              <Slideshow onReset={resetJourney} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Footer watermark */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-sans font-semibold tracking-wider text-slate-400/60 dark:text-slate-600/60 uppercase select-none pointer-events-none z-0">
        Created for Dad with ❤️
      </div>
    </div>
  );
}

export default App;
