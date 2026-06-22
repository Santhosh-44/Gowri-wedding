import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function LockScreen({ onUnlock }) {
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleTap = () => {
    if (isUnlocking) return;
    setIsUnlocking(true);
    
    // Wait for the rapid blink animation before unlocking
    setTimeout(() => {
      onUnlock();
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2070")' }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 flex flex-col items-center max-w-md w-full px-6"
      >
        <h1 className="font-heading text-5xl md:text-6xl text-white mb-4 text-center drop-shadow-2xl font-light">
          Anna <span className="font-['Great_Vibes'] text-gold mx-2 text-6xl md:text-7xl">&</span> Anni
        </h1>
        <p className="text-white/70 font-body text-center mb-16 tracking-[0.3em] uppercase text-xs md:text-sm">
          A Journey of Love
        </p>

        {/* Interactive Heart Button */}
        <motion.button
          onClick={handleTap}
          className="relative group cursor-pointer outline-none"
          animate={
            isUnlocking 
              ? { scale: [1, 1.4, 0.8, 1.5, 0], opacity: [1, 1, 1, 1, 0] } 
              : { scale: [1, 1.05, 1] }
          }
          transition={
            isUnlocking
              ? { duration: 1, times: [0, 0.3, 0.6, 0.8, 1], ease: "easeInOut" }
              : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
          whileHover={!isUnlocking ? { scale: 1.15 } : {}}
          whileTap={!isUnlocking ? { scale: 0.95 } : {}}
        >
          {/* Outer Glow */}
          <div className={`absolute inset-0 bg-pink-500 rounded-full blur-2xl transition-opacity duration-500 ${isUnlocking ? 'opacity-100 animate-ping' : 'opacity-40 group-hover:opacity-70'}`} />
          
          {/* Glass Circular Base */}
          <div className="w-32 h-32 md:w-40 md:h-40 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,192,203,0.3)] border border-white/20 relative z-10 overflow-hidden">
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            
            <Heart 
              className={`w-16 h-16 md:w-20 md:h-20 transition-all duration-300 ${
                isUnlocking ? 'text-white fill-white' : 'text-pink-300 fill-pink-300/50 group-hover:fill-pink-300'
              }`} 
            />
          </div>
        </motion.button>

        <AnimatePresence>
          {!isUnlocking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-10 text-center"
            >
              <p className="text-white/60 tracking-widest uppercase text-sm animate-pulse">
                Tap the heart to enter
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
