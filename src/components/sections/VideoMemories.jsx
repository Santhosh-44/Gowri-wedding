import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';

export default function VideoMemories() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="py-24 px-4 bg-white/30 dark:bg-black/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">Cinematic Memories</h2>
        <div className="w-24 h-1 bg-gold/50 mx-auto rounded-full mb-12" />

        <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer max-w-4xl mx-auto" onClick={() => setIsVideoOpen(true)}>
          {/* Autoplay muted preview placeholder - using an image with a play button overlay for now */}
          <div className="aspect-video w-full bg-slate-900 relative">
            <img 
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200" 
              alt="Video Preview" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-gold/80 rounded-full flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(212,175,55,0.6)]">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>
            
            <div className="absolute bottom-6 left-6 text-left">
              <h3 className="text-white font-heading text-2xl md:text-3xl drop-shadow-md">Wedding Highlight</h3>
              <p className="text-white/80 font-light mt-1">A glimpse into our magical day</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
              onClick={() => setIsVideoOpen(false)}
            >
              <X className="w-10 h-10" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Using a placeholder iframe for the video */}
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0" 
                title="Wedding Highlight Video" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
