import React from 'react';
import { motion } from 'framer-motion';

const NUM_PETALS = 15;

export default function Petals() {
  const petals = Array.from({ length: NUM_PETALS }).map((_, i) => {
    const startX = Math.random() * 100;
    const endX = startX + (Math.random() * 20 - 10);
    const duration = 10 + Math.random() * 15;
    const delay = Math.random() * 10;
    const size = 10 + Math.random() * 15;

    return (
      <motion.div
        key={i}
        className="absolute top-[-10%] pointer-events-none z-0"
        initial={{
          x: `${startX}vw`,
          y: '-10vh',
          rotate: 0,
          opacity: 0
        }}
        animate={{
          x: `${endX}vw`,
          y: '110vh',
          rotate: 360,
          opacity: [0, 1, 1, 0]
        }}
        transition={{
          duration: duration,
          delay: delay,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <svg 
          width={size} 
          height={size} 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FFD1DC" opacity="0.6"/>
        </svg>
      </motion.div>
    );
  });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals}
    </div>
  );
}
