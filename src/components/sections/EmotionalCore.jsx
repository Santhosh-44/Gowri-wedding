import React, { useState, useEffect } from 'react';
import SpecialMessage from './SpecialMessage';
import { motion, AnimatePresence } from 'framer-motion';

// Dynamically import images for the crossfade gallery
const imageModules = import.meta.glob('../../assets/memories/*.{png,jpg,jpeg,JPG,JPEG}', { eager: true, import: 'default' });
const availableImages = Object.values(imageModules);

// Use up to 10 images for the gallery cycle
const galleryImages = availableImages.length > 0 
  ? availableImages.slice(0, 10) 
  : ['https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600'];

export default function EmotionalCore() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black py-20">
      
      {/* Shared Ambient Background */}
      <div 
        className="absolute inset-0 bg-cover bg-fixed bg-center opacity-10"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&q=80&w=2000")' }}
      />
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-[#08080c]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-12 lg:gap-8 items-center justify-center lg:items-stretch">
        
        {/* Left Side: The Envelope */}
        <div className="w-full lg:w-1/2 flex items-center justify-center lg:border-r border-white/10 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent blur-3xl pointer-events-none" />
          <SpecialMessage />
        </div>

        {/* Right Side: Premium Mixed-Geometry Grid of Glimpses */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center relative min-h-[500px] px-2 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-xl mx-auto"
          >
            <h3 className="font-heading text-3xl md:text-5xl text-gold mb-10 text-center lg:text-left drop-shadow-md">
              A Lifetime of Glimpses
            </h3>
            
            <div className="grid grid-cols-2 gap-4 md:gap-6 h-[400px] md:h-[500px]">
              {/* Left Tall Portrait - ARCH SHAPE */}
              <motion.div 
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                className="col-span-1 row-span-2 overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-gold/30 group cursor-pointer"
                style={{ borderRadius: '10rem 10rem 1rem 1rem' }} // Elegant Arch
              >
                <img src={galleryImages[0]} alt="Memory 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
              
              {/* Top Right - CIRCULAR/OVAL SHAPE */}
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ duration: 0.4 }}
                className="col-span-1 row-span-1 rounded-full overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-2 border-white/20 group cursor-pointer aspect-square mx-auto w-[90%]"
              >
                <img src={galleryImages[1]} alt="Memory 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
              </motion.div>

              {/* Bottom Right - CLASSIC SHARP RECTANGLE with Overlay */}
              <motion.div 
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ duration: 0.4 }}
                className="col-span-1 row-span-1 rounded-sm overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-gold/20 group cursor-pointer mt-4"
              >
                <img src={galleryImages[2]} alt="Memory 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-colors duration-300 flex items-center justify-center backdrop-blur-[2px]">
                   <span className="font-['Great_Vibes'] text-3xl md:text-4xl text-white drop-shadow-lg transform transition-transform duration-300 group-hover:scale-110">Forever</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

      </div>

    </section>
  );
}
