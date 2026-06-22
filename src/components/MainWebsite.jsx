import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';

import HeroSection from './sections/HeroSection';
import MemorySlider from './sections/MemorySlider';
import EmotionalCore from './sections/EmotionalCore';
import Footer from './Footer';

// A simple hook for window size
function useWindowSizeCustom() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return windowSize;
}

export default function MainWebsite() {
  const { width, height } = useWindowSizeCustom();
  const [showConfetti, setShowConfetti] = useState(true);

  // Stop confetti after 7 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full relative">
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <Confetti width={width} height={height} numberOfPieces={300} gravity={0.15} />
        </div>
      )}
      
      <HeroSection />
      <MemorySlider />
      <EmotionalCore />
      <Footer />
    </div>
  );
}
