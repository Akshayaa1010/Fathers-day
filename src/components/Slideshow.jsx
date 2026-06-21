import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import Typewriter from './Typewriter';
import DadBadge from './DadBadge';
import memories from '../data/memories.json';

export default function Slideshow({ onReset }) {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isTypingDone, setIsTypingDone] = useState(false);

  const activeIndex = Math.abs(page % memories.length);
  const currentMemory = memories[activeIndex];
  const isFinalSlide = activeIndex === memories.length - 1;

  const paginate = (newDirection) => {
    setIsTypingDone(false);
    setPage([page + newDirection, newDirection]);
  };

  const jumpToSlide = (index) => {
    setIsTypingDone(false);
    const currentVirtualIndex = page;
    const currentActive = Math.abs(currentVirtualIndex % memories.length);
    const diff = index - currentActive;
    setPage([page + diff, diff > 0 ? 1 : -1]);
  };

  const triggerCelebration = () => {
    // School burst
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.65 }
    });

    // Elegant side cannon shots
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, animate them from the top/sides
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  // Trigger celebration on final slide
  useEffect(() => {
    if (isFinalSlide) {
      triggerCelebration();
    }
  }, [isFinalSlide]);

  // Handle keyboard arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        paginate(1);
      } else if (e.key === 'ArrowLeft') {
        paginate(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [page]);

  // Framer Motion slide variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : dir < 0 ? -300 : 0,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 26 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 300 : dir > 0 ? -300 : 0,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 26 },
        opacity: { duration: 0.3 }
      }
    })
  };

  // Swipe gesture threshold helper
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  return (
    <div className="flex flex-col items-center justify-center min-height-screen w-full p-4 relative z-10 select-none">
      {/* Top Progress and Reset Bar */}
      <div className="w-full max-w-lg md:max-w-xl flex items-center justify-between px-4 mb-4">
        <span className="font-sans text-xs md:text-sm font-bold text-slate-500 dark:text-slate-400 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 dark:border-slate-800/50">
          Memory {activeIndex + 1} of {memories.length}
        </span>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs md:text-sm font-sans font-bold text-slate-500 dark:text-slate-400 hover:text-pink-500 dark:hover:text-pink-400 cursor-pointer bg-white/50 dark:bg-slate-900/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 dark:border-slate-800/50 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Restart</span>
        </button>
      </div>

      {/* Main card container */}
      <div className="relative w-full max-w-lg md:max-w-xl h-[460px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            className="absolute w-full h-full flex flex-col p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-pink-100/50 dark:border-slate-800/50 select-none cursor-grab active:cursor-grabbing"
          >
            {/* Memory Polaroid Frame Image Container */}
            <div className={`relative w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 flex items-center justify-center transition-all duration-500 ${
              currentMemory.message ? 'h-[170px] md:h-[200px] flex-shrink-0' : 'h-full flex-grow'
            }`}>
              <motion.img
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                src={currentMemory.image}
                alt={currentMemory.title}
                className="w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute top-3 left-3 bg-white/85 dark:bg-slate-900/85 backdrop-blur px-3 py-1 rounded-full text-xs font-display font-extrabold text-pink-600 dark:text-pink-400 border border-pink-100/30 dark:border-slate-800/30 shadow-sm">
                {currentMemory.title}
              </div>
            </div>

            {/* Note Section (Polaroid Bottom Margin) */}
            {currentMemory.message && (
              <div className="mt-4 px-1 flex flex-col justify-start text-center border-t border-slate-100 dark:border-slate-800 pt-3 flex-grow overflow-y-auto no-scrollbar">
                <Typewriter
                  text={currentMemory.message}
                  speed={40}
                  onComplete={() => setIsTypingDone(true)}
                />
                
                {/* Bold Wish at the bottom, shown after typewriter completes */}
                {isTypingDone && currentMemory.wish && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mt-3 text-pink-600 dark:text-pink-400 font-sans font-black text-lg md:text-xl tracking-wide uppercase drop-shadow-sm pb-1 animate-[bounce_2.5s_infinite]"
                  >
                    {currentMemory.wish}
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating interactive element on Final Slide */}
      {isFinalSlide && isTypingDone && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex flex-col items-center animate-[fade-in_0.5s_ease-out]"
        >
          <DadBadge onClick={triggerCelebration} />
        </motion.div>
      )}

      {/* Slide Navigation Controls */}
      <div className="flex items-center gap-6 mt-6 md:mt-8">
        <button
          onClick={() => paginate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-full glass-panel border border-white/20 dark:border-slate-800/50 text-slate-600 dark:text-slate-300 hover:text-pink-500 dark:hover:text-pink-400 hover:scale-110 active:scale-95 transition-all shadow-md cursor-pointer"
          title="Previous Memory"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Progress Dots */}
        <div className="flex gap-2">
          {memories.map((_, i) => (
            <button
              key={i}
              onClick={() => jumpToSlide(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                i === activeIndex 
                  ? 'bg-pink-500 scale-125 shadow-sm' 
                  : 'bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
              }`}
              title={`Go to memory ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => paginate(1)}
          className="w-12 h-12 flex items-center justify-center rounded-full glass-panel border border-white/20 dark:border-slate-800/50 text-slate-600 dark:text-slate-300 hover:text-pink-500 dark:hover:text-pink-400 hover:scale-110 active:scale-95 transition-all shadow-md cursor-pointer"
          title="Next Memory"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
