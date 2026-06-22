import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, Moon, Sun, Heart } from 'lucide-react';
import LockScreen from './components/LockScreen';
import MainWebsite from './components/MainWebsite';
import Petals from './components/Petals';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleUnlock = () => {
    setIsUnlocked(true);
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen transition-colors duration-700 bg-cream dark:bg-[#121212] overflow-hidden text-[#333] dark:text-white relative">
      {/* Background audio */}
      <audio ref={audioRef} loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      <Petals />

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <LockScreen key="lock" onUnlock={handleUnlock} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <MainWebsite />
            
            {/* Floating Controls */}
            <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
              <button 
                onClick={toggleTheme}
                className="p-3 rounded-full glass-card hover:scale-110 transition-transform"
                title="Toggle Theme"
              >
                {isDark ? <Sun className="w-6 h-6 text-yellow-300" /> : <Moon className="w-6 h-6 text-slate-700" />}
              </button>
              <button 
                onClick={toggleMusic}
                className="p-3 rounded-full glass-card hover:scale-110 transition-transform"
                title="Toggle Music"
              >
                {isPlaying ? <Pause className="w-6 h-6 text-gold" /> : <Play className="w-6 h-6 text-gold" />}
              </button>
            </div>
            
            {/* Love Meter */}
            <div className="fixed top-6 right-6 z-50 glass-card px-4 py-2 rounded-full flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500 fill-current animate-pulse" />
              <span className="font-heading font-semibold text-sm">Love Meter: 100%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
