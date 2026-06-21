import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronRight } from 'lucide-react';

export default function Hero({ onStart }) {
  return (
    <div className="min-height-screen w-full flex items-center justify-center relative p-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="glass-panel w-full max-w-xl p-8 md:p-14 rounded-3xl shadow-2xl text-center border border-white/30 dark:border-slate-800/40 relative overflow-hidden backdrop-blur-xl bg-white/40 dark:bg-slate-950/40"
      >
        {/* Floating background soft lights */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-pink-300 dark:bg-pink-900/30 rounded-full blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-blue-300 dark:bg-blue-900/30 rounded-full blur-3xl opacity-50 pointer-events-none" />

        {/* Dad's Photo container with hover scale and floating heart overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          className="relative w-44 h-56 mx-auto mb-6 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg group"
        >
          <img 
            src="/images/dad_hero.jpg" 
            alt="Dad" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Floating heart badge */}
          <div className="absolute bottom-2 right-2 bg-pink-500 text-white p-2 rounded-full shadow-md border-2 border-white dark:border-slate-800">
            <Heart className="w-4 h-4 fill-white text-white animate-[pulse_1.5s_infinite]" />
          </div>
        </motion.div>

        {/* Category/Intent Header Tag */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-block text-xs font-display tracking-widest text-slate-500 dark:text-slate-400 uppercase font-bold mb-3 border-b border-slate-200 dark:border-slate-800 pb-1 px-4"
        >
          A Father's Day Tribute
        </motion.span>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring', stiffness: 80 }}
          className="text-4xl md:text-5xl font-display font-black text-slate-800 dark:text-white tracking-tight leading-tight mb-4"
        >
          Happy Father's Day, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 dark:from-pink-400 dark:to-amber-400">
            Dad ❤️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="text-base md:text-lg text-slate-600 dark:text-slate-300 font-sans font-medium mb-8 max-w-md mx-auto"
        >
          A journey through our memories together.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <button
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-sans font-semibold rounded-full shadow-lg hover:shadow-pink-500/25 hover:scale-105 active:scale-98 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Shimmer sweep inside button */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-150%] group-hover:animate-[shine_1.2s_ease-in-out]" />
            
            <span>Start the Journey</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
