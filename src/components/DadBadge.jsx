import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star } from 'lucide-react';

export default function DadBadge({ onClick }) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -45 }}
      animate={{ 
        scale: 1, 
        rotate: 0,
        y: [0, -8, 0]
      }}
      transition={{
        scale: { type: 'spring', stiffness: 200, damping: 15 },
        rotate: { type: 'spring', stiffness: 200, damping: 15 },
        y: {
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut"
        }
      }}
      whileHover={{ 
        scale: 1.1,
        rotate: [0, -5, 5, 0],
        transition: { duration: 0.4 }
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative flex flex-col items-center cursor-pointer group z-10 select-none my-6"
    >
      {/* Sparkle background elements */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Star className="absolute -top-4 -left-4 w-5 h-5 text-amber-300 fill-amber-300 animate-ping opacity-75 group-hover:scale-125" />
        <Star className="absolute -bottom-4 -right-4 w-4 h-4 text-yellow-300 fill-yellow-300 animate-pulse opacity-90 delay-300 group-hover:scale-125" />
        <Star className="absolute top-12 -right-8 w-5 h-5 text-orange-300 fill-orange-300 animate-ping opacity-60 delay-700 group-hover:scale-125" />
      </div>

      {/* Main Medal Frame */}
      <div className="relative w-36 h-36 rounded-full flex items-center justify-center bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 shadow-xl border-4 border-amber-100 dark:border-amber-950 p-2 overflow-hidden">
        {/* Shiny sweep effect */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 translate-x-[-150%] group-hover:animate-[shine_1.2s_ease-in-out]" />
        
        <div className="w-full h-full rounded-full flex flex-col items-center justify-center bg-gradient-to-b from-amber-500 via-yellow-100 to-amber-400 text-center shadow-inner border border-amber-600/20">
          <Award className="w-8 h-8 text-amber-700 dark:text-amber-800 animate-bounce" />
          <span className="font-display font-extrabold text-[11px] leading-tight text-amber-800 tracking-wider uppercase mt-1 px-2">
            World's Best
          </span>
          <span className="font-display font-black text-lg text-amber-900 drop-shadow-sm leading-none">
            DAD
          </span>
          <span className="text-xl mt-1">🏆</span>
        </div>
      </div>

      {/* Ribbon Tails underneath */}
      <div className="flex gap-4 -mt-3 relative z-[-1] justify-center w-full">
        {/* Left Ribbon */}
        <div 
          className="w-8 h-12 bg-red-600 dark:bg-red-800 shadow-md origin-top transform -rotate-12"
          style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 80%, 0% 100%)' }}
        />
        {/* Right Ribbon */}
        <div 
          className="w-8 h-12 bg-red-600 dark:bg-red-800 shadow-md origin-top transform rotate-12"
          style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 80%, 0% 100%)' }}
        />
      </div>
      
      {/* Interactive Tooltip / Instruction */}
      <span className="mt-2 text-xs font-sans text-amber-700 dark:text-amber-400 opacity-60 group-hover:opacity-100 transition-opacity font-semibold">
        Click to Celebrate!
      </span>
      
      {/* Inline styles for custom animations */}
      <style>{`
        @keyframes shine {
          100% {
            transform: translateX(150%);
          }
        }
      `}</style>
    </motion.div>
  );
}
