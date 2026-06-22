import React from 'react';
import { motion } from 'framer-motion';

const timelineEvents = [
  {
    year: 'First Meeting',
    title: 'Where It All Began',
    description: 'A magical encounter that changed two lives forever. The universe conspired to bring them together.',
    image: 'https://images.unsplash.com/photo-1518105021235-9cd80f901178?auto=format&fit=crop&q=80&w=1000'
  },
  {
    year: 'Engagement',
    title: 'A Promise Made',
    description: 'Under a sky full of stars, a question was asked and a resounding "Yes!" echoed through their hearts.',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1000'
  },
  {
    year: 'Pre-Wedding',
    title: 'Capturing Love',
    description: 'Moments frozen in time, capturing the laughter, the romance, and the sheer joy of being in love.',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1000'
  },
  {
    year: 'Wedding Day',
    title: 'The Sacred Vows',
    description: 'Surrounded by loved ones, they pledged their eternal love and stepped into a new chapter.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000'
  },
  {
    year: 'Forever',
    title: 'Beginning of Forever',
    description: 'Hand in hand, ready to explore the beautiful journey of life together.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000'
  }
];

export default function StoryTimeline() {
  return (
    <section className="py-24 px-4 max-w-6xl mx-auto relative">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">Our Beautiful Journey</h2>
        <div className="w-24 h-1 bg-gold/50 mx-auto rounded-full" />
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gold/30 hidden md:block" />

        <div className="flex flex-col gap-16 md:gap-24">
          {timelineEvents.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Image side */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 border-2 border-white/20 rounded-2xl m-2 pointer-events-none" />
                  </div>
                </div>

                {/* Content side */}
                <div className={`w-full md:w-1/2 text-center ${isEven ? 'md:text-right' : 'md:text-left'} relative`}>
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-gold rounded-full shadow-[0_0_15px_rgba(212,175,55,0.6)] border-4 border-cream dark:border-[#121212]"
                       style={{ [isEven ? 'left' : 'right']: '-2rem', transform: `translate(${isEven ? '-50%' : '50%'}, -50%)` }} />
                  
                  <div className="glass-card p-8 rounded-3xl inline-block w-full max-w-md">
                    <span className="inline-block px-4 py-1 rounded-full bg-gold/20 text-gold font-semibold tracking-wider text-sm mb-4">
                      {event.year}
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl mb-4 dark:text-white">{event.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
