import React from 'react';
import { motion } from 'framer-motion';

const wishes = [
  {
    name: 'Mom & Dad',
    relation: 'Parents',
    message: 'Seeing you both together fills our hearts with immense joy. May your bond grow stronger with each passing day. God bless you both!',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    name: 'Brother',
    relation: 'Sibling',
    message: 'To my best friend and the newest member of our family, wishing you endless love and laughter. Welcome home!',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    name: 'Sarah & John',
    relation: 'Best Friends',
    message: 'You two are the definition of couple goals. So happy to witness this beautiful journey. Cheers to forever!',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export default function FamilyWishes() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">Blessings & Wishes</h2>
        <div className="w-24 h-1 bg-gold/50 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {wishes.map((wish, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="glass-card p-8 rounded-3xl relative mt-10"
          >
            {/* Profile Image - Half out of the card */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-cream dark:border-[#121212] shadow-xl">
                <img src={wish.image} alt={wish.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="mt-12 text-center">
              <h3 className="font-heading text-xl font-semibold mb-1 text-gray-800 dark:text-gray-100">{wish.name}</h3>
              <span className="text-gold text-xs tracking-widest uppercase mb-4 block">{wish.relation}</span>
              <p className="text-gray-600 dark:text-gray-300 font-light italic leading-relaxed">
                "{wish.message}"
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
