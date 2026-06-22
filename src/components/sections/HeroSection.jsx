import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { differenceInDays, differenceInMonths, differenceInYears, differenceInHours } from 'date-fns';

// Dynamically import all images from the memories folder
const imageModules = import.meta.glob('../../assets/memories/*.{png,jpg,jpeg,JPG,JPEG}', { eager: true, import: 'default' });
const availableImages = Object.values(imageModules);

// Pick the specific image the user requested ("Beautiful Memory 25", which is index 24)
const heroBackgroundImage = availableImages.length > 24 
  ? availableImages[24] 
  : (availableImages[0] || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=2069');

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-105 motion-safe:animate-[slowZoom_20s_infinite_alternate]"
        style={{ backgroundImage: `url("${heroBackgroundImage}")` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#121212] dark:to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.8)_100%)]" />
      </div>

      <div className="z-10 text-center px-4 w-full max-w-5xl mx-auto flex flex-col items-center mt-10 md:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="relative w-full"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-gold/80" />
            <p className="text-gold tracking-[0.4em] uppercase text-xs md:text-sm font-semibold">
              Celebrating The Union
            </p>
            <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-gold/80" />
          </div>

          <h1 className="font-heading text-6xl md:text-8xl lg:text-[10rem] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60 mb-2 leading-none drop-shadow-2xl">
            Anna <span className="font-['Great_Vibes'] text-gold mx-2 md:mx-4 font-normal lowercase tracking-normal text-5xl md:text-8xl lg:text-[9rem]">&</span> Anni
          </h1>
          
          <p className="text-white/80 text-xl md:text-3xl font-light tracking-[0.2em] mb-8 md:mb-12 font-heading italic mt-6">
            24th June 2026
          </p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Begin Journey</span>
        <div className="w-[1px] h-12 md:h-16 bg-white/20 relative overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-gold absolute top-0"
            animate={{ top: ['-50%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
