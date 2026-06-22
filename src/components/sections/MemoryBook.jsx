import React, { useState, useEffect } from 'react';
import { Send, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MemoryBook() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState({ name: '', message: '' });

  useEffect(() => {
    const saved = localStorage.getItem('wedding-wishes');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      // Add a couple of initial messages
      setMessages([
        { id: 1, name: 'Uncle Bob', message: 'Wishing you a lifetime of joy!', date: new Date().toISOString() }
      ]);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newMessage.name || !newMessage.message) return;

    const msg = {
      id: Date.now(),
      name: newMessage.name,
      message: newMessage.message,
      date: new Date().toISOString()
    };

    const updated = [msg, ...messages];
    setMessages(updated);
    localStorage.setItem('wedding-wishes', JSON.stringify(updated));
    setNewMessage({ name: '', message: '' });
  };

  return (
    <section className="py-24 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <BookOpen className="w-12 h-12 mx-auto text-gold mb-4 opacity-80" />
        <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">Memory Book</h2>
        <div className="w-24 h-1 bg-gold/50 mx-auto rounded-full mb-4" />
        <p className="text-gray-600 dark:text-gray-300 font-light">Leave a wish for the beautiful couple</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div className="glass-card p-8 rounded-3xl h-fit">
          <h3 className="font-heading text-2xl mb-6 dark:text-white">Write your wish</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={newMessage.name}
                onChange={(e) => setNewMessage({ ...newMessage, name: e.target.value })}
                className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition-all dark:text-white placeholder-gray-500"
                required
              />
            </div>
            <div>
              <textarea
                placeholder="Your Message..."
                value={newMessage.message}
                onChange={(e) => setNewMessage({ ...newMessage, message: e.target.value })}
                className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition-all min-h-[120px] resize-y dark:text-white placeholder-gray-500"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-gold hover:bg-[#b5952f] text-white font-medium py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 mt-2 shadow-lg shadow-gold/20"
            >
              <span>Post Wish</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Messages List */}
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 rounded-2xl border-l-4 border-l-gold"
              >
                <p className="text-gray-700 dark:text-gray-200 font-light italic mb-4 leading-relaxed">
                  "{msg.message}"
                </p>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold text-gray-900 dark:text-white">{msg.name}</span>
                  <span className="text-gray-400">
                    {new Date(msg.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {messages.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              No wishes yet. Be the first to leave one!
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
