import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 text-center border-t border-gold/20 bg-white/10 dark:bg-black/10 backdrop-blur-sm">
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-2">
          <Heart className="w-6 h-6 text-gold fill-gold" />
        </div>
        <p className="text-gray-600 dark:text-gray-400 font-light tracking-wide px-4">
          Made with <span className="text-red-500">❤️</span> by <span className="font-semibold text-gold">Santhosh</span>, 
          <br className="md:hidden" /> with endless love for my beloved brother and sister-in-law.
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Our Memories. Forever and Always.
        </p>
      </div>
    </footer>
  );
}
