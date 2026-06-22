import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function SpecialMessage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 px-4 relative overflow-hidden flex justify-center items-center min-h-[500px] w-full">
      {/* Background with parallax effect */}
      <div 
        className="absolute inset-0 bg-cover bg-fixed bg-center opacity-20 dark:opacity-10"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&q=80&w=2000")' }}
      />

      <div className="text-center absolute top-24 z-10 w-full px-4">
        <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4 drop-shadow-md">A Letter From My Heart</h2>
        <p className="text-gray-600 dark:text-gray-300 font-light tracking-widest uppercase text-sm">
          For my beloved Anna & Anni
        </p>
      </div>

      <div className="relative z-20 mt-32 w-full max-w-2xl flex justify-center perspective-1000">
        {/* Envelope always stays on page */}
        <motion.div
          key="envelope"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative cursor-pointer group"
          onClick={() => setIsOpen(true)}
        >
          {/* Envelope Body */}
          <div className="w-[320px] md:w-[500px] h-[220px] md:h-[320px] bg-cream dark:bg-[#1a1a1a] rounded-xl shadow-2xl relative overflow-hidden border border-gold/20">
            {/* Envelope Flap */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gold/10 origin-top transform scale-y-100 transition-transform duration-500" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
            
            {/* Wax Seal */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
              <motion.div 
                className="w-16 h-16 bg-red-800 rounded-full flex items-center justify-center shadow-xl border-2 border-red-900 group-hover:scale-110 transition-transform"
                animate={{ boxShadow: ['0 0 0px rgba(153,27,27,0)', '0 0 20px rgba(153,27,27,0.6)', '0 0 0px rgba(153,27,27,0)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="w-6 h-6 text-gold fill-gold" />
              </motion.div>
            </div>

            <p className="absolute bottom-6 w-full text-center font-['Great_Vibes'] text-2xl text-gold/70">
              To Anna & Anni
            </p>
            <p className="absolute bottom-2 w-full text-center text-xs tracking-widest uppercase text-gray-400">
              Tap to Open
            </p>
          </div>
        </motion.div>
      </div>

      {/* Premium Full-Screen Modal Popup for the Letter */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex justify-center items-center p-4 md:p-8 bg-black/80 backdrop-blur-xl"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              key="letter"
              initial={{ y: 100, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
              className="w-full max-w-3xl p-8 md:p-16 rounded-3xl bg-black/60 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] border border-gold/30 relative max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-gold/20 transition-colors text-white/70 hover:text-gold"
              >
                <span className="text-2xl leading-none">&times;</span>
              </button>

              {/* Subtle Gold Paper Texture lines */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #D4AF37 31px, #D4AF37 32px)' }} />

              <h2 className="font-heading text-3xl md:text-5xl mb-10 text-gold text-center drop-shadow-lg">
                Dearest Anna and Anni,
              </h2>
              
              <div className="space-y-8 font-['Great_Vibes'] text-2xl md:text-4xl leading-relaxed text-white/90 px-4 md:px-8 tracking-wide drop-shadow-md">
                <p>
                  Some bonds are just meant to be, written by destiny long before we even realize it. Watching the two of you together doesn't just make me happy—it fills my soul with an overwhelming sense of peace.
                </p>
                <p>
                  Anna, you have always been my hero. And Anni, you are the beautiful magic that our family always needed. Together, you are perfect.
                </p>
                <p>
                  May your journey be filled with endless laughter, unshakable trust, and a love that grows deeper with every single heartbeat. I will always be here, cheering for your happiness.
                </p>
              </div>

              <div className="mt-16 flex flex-col items-center md:items-end md:pr-12">
                <span className="text-white/50 text-xs md:text-sm tracking-[0.2em] uppercase mb-3">With all my love,</span>
                <span className="text-gold text-5xl md:text-6xl font-['Great_Vibes'] drop-shadow-lg">Santhosh</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
