import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function StarRating() {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [rating, setRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const stars = [1, 2, 3, 4, 5];

  const handleRating = (value) => {
    setRating(value);
    if (value === 5) {
      setTimeout(() => setIsSubmitted(true), 600);
    }
  };

  return (
    <section className="py-24 px-4 relative overflow-hidden flex justify-center">
      <div className="max-w-4xl w-full relative z-10">
        
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">Rate Our Memories</h2>
          <div className="w-24 h-1 bg-gold/50 mx-auto rounded-full" />
        </div>

        {/* The Premium Magical Card */}
        <motion.div 
          className="relative bg-[#08080c]/80 dark:bg-black/90 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 md:p-20 shadow-[0_0_50px_rgba(212,175,55,0.1)] overflow-hidden flex flex-col items-center min-h-[400px] justify-center"
          animate={{
            boxShadow: rating === 5 
              ? '0 0 100px rgba(212,175,55,0.4), inset 0 0 50px rgba(212,175,55,0.2)' 
              : '0 0 50px rgba(212,175,55,0.1)'
          }}
          transition={{ duration: 1 }}
        >
          {/* Subtle moving background gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent opacity-50 blur-3xl pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div 
                key="rating-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center w-full relative z-10"
              >
                <p className="text-white/60 font-light mb-12 tracking-widest uppercase text-sm md:text-base text-center">
                  Touch the stars to illuminate the night
                </p>

                <div 
                  className="flex gap-4 md:gap-8 relative"
                  onMouseLeave={() => setHoveredRating(0)}
                >
                  {/* SVG Constellation Lines (Only visible when hovering/rating) */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1, overflow: 'visible' }}>
                    <motion.path
                      d="M 20,20 L 100,20 L 180,20 L 260,20 L 340,20" // Simple horizontal line, actual connection relies on CSS flex layout
                      stroke="rgba(212,175,55,0.5)"
                      strokeWidth="2"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: (hoveredRating || rating) > 1 ? 1 : 0 }}
                      className="transition-all duration-300 hidden" // Handled mostly via visual design below
                    />
                  </svg>

                  {stars.map((star) => {
                    const isActive = star <= (hoveredRating || rating);
                    const isHovered = star === hoveredRating;
                    
                    return (
                      <motion.div
                        key={star}
                        className="relative cursor-pointer"
                        onMouseEnter={() => setHoveredRating(star)}
                        onClick={() => handleRating(star)}
                        animate={{
                          y: isActive ? [0, -10, 0] : [0, -3, 0],
                        }}
                        transition={{
                          y: {
                            duration: isActive ? 2 : 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: star * 0.1
                          }
                        }}
                      >
                        {/* The Orb */}
                        <motion.div
                          className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-500 z-10 relative ${
                            isActive ? 'bg-gold' : 'bg-white/5 border border-white/20'
                          }`}
                          animate={{
                            boxShadow: isActive 
                              ? '0 0 30px rgba(212,175,55,0.8), inset 0 0 15px rgba(255,255,255,0.8)' 
                              : '0 0 0px rgba(0,0,0,0)',
                            scale: isHovered ? 1.2 : isActive ? 1.1 : 1
                          }}
                        >
                          <Sparkles 
                            className={`w-6 h-6 md:w-8 md:h-8 transition-colors duration-500 ${
                              isActive ? 'text-white' : 'text-white/20'
                            }`} 
                          />
                        </motion.div>

                        {/* Connection Line to next star (except last) */}
                        {star < 5 && (
                          <motion.div 
                            className="absolute top-1/2 left-full w-4 md:w-8 h-[2px] -translate-y-1/2 origin-left z-0"
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ 
                              scaleX: star < (hoveredRating || rating) ? 1 : 0,
                              opacity: star < (hoveredRating || rating) ? 1 : 0,
                              backgroundColor: 'rgba(212,175,55,0.8)',
                              boxShadow: '0 0 10px rgba(212,175,55,0.8)'
                            }}
                            transition={{ duration: 0.3 }}
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success-view"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
                className="flex flex-col items-center justify-center text-center relative z-20"
              >
                {/* Glowing Infinity/Heart shape formed by stars (simulated via SVG) */}
                <motion.div
                  initial={{ rotate: -180, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="relative w-32 h-32 mb-8"
                >
                  <div className="absolute inset-0 bg-gold/30 rounded-full blur-2xl animate-pulse" />
                  <Heart className="w-full h-full text-gold drop-shadow-[0_0_30px_rgba(212,175,55,1)] fill-gold/20" />
                  
                  {/* Particles emitting from center */}
                  {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)]"
                      initial={{ x: 0, y: 0, opacity: 1 }}
                      animate={{ 
                        x: Math.cos(i * 30 * Math.PI / 180) * 100, 
                        y: Math.sin(i * 30 * Math.PI / 180) * 100,
                        opacity: 0,
                        scale: 0
                      }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                    />
                  ))}
                </motion.div>

                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="font-heading text-3xl md:text-5xl text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                >
                  A Love Written in the Stars
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 1 }}
                  className="text-gold font-light tracking-widest uppercase text-sm md:text-base"
                >
                  Thank you for your infinite blessing
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
