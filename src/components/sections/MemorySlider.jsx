import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, X, Camera, CheckCircle, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

// Automatically import all images from the memories folder
const imageModules = import.meta.glob('../../assets/memories/*.{png,jpg,jpeg,JPG,JPEG}', { eager: true, import: 'default' });

const autoMemories = Object.keys(imageModules).map((path, index) => {
  return {
    id: `auto_${index}`,
    type: 'photo',
    title: `Beautiful Memory ${index + 1}`,
    date: 'Forever',
    src: imageModules[path]
  };
});

const defaultMemories = [
  ...autoMemories
];

export default function MemorySlider() {
  const [localMemories, setLocalMemories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  
  const fileInputRef = useRef(null);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wedding-local-photos');
      if (saved) {
        setLocalMemories(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load local photos", e);
    }
  }, []);

  const memories = [...localMemories, ...defaultMemories];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === memories.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? memories.length - 1 : prev - 1));
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const MAX_SIZE = 800; 

        if (width > height) {
          if (width > MAX_SIZE) {
            height *= MAX_SIZE / width;
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width *= MAX_SIZE / height;
            height = MAX_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.6);

        const newPhoto = {
          id: Date.now(),
          type: 'photo',
          title: 'Guest Memory',
          date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          src: compressedDataUrl
        };

        const updatedLocalMemories = [newPhoto, ...localMemories];

        try {
          localStorage.setItem('wedding-local-photos', JSON.stringify(updatedLocalMemories));
          setLocalMemories(updatedLocalMemories);
          setCurrentIndex(0); 
          showToast("Photo saved to device memory! 📸");
        } catch (error) {
          console.error(error);
          showToast("Device storage full! Try deleting some browser data.");
        }
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const [selectedIdx, setSelectedIdx] = useState(null);

  return (
    <section className="min-h-screen w-full relative flex flex-col items-center bg-cream dark:bg-[#121212] overflow-hidden py-24">
      
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(212,175,55,0.05)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-24 left-1/2 z-[300] flex items-center gap-3 bg-black/80 backdrop-blur-md border border-gold/50 text-white px-6 py-3 rounded-full shadow-2xl shadow-gold/20"
          >
            <CheckCircle className="w-5 h-5 text-gold" />
            <span className="font-light tracking-wide">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header & Controls */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 md:px-8 mb-16 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-5xl md:text-7xl text-gold mb-6 drop-shadow-md">Our Treasured Memories</h2>
          <p className="text-gray-500 dark:text-gray-400 tracking-[0.3em] uppercase text-sm md:text-base font-light mb-10">
            A Lifetime of Glimpses ({memories.length})
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button 
              onClick={() => setShowQRModal(true)}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full transition-all text-sm shadow-xl w-full sm:w-auto justify-center"
            >
              <QrCode className="w-4 h-4 text-gold" />
              <span className="tracking-widest uppercase text-xs">Scan to Share</span>
            </button>
            <button 
              onClick={() => fileInputRef.current.click()}
              className="flex items-center gap-2 bg-gold/90 hover:bg-gold backdrop-blur-md border border-gold/50 text-white px-8 py-3 rounded-full transition-all text-sm shadow-[0_0_20px_rgba(212,175,55,0.3)] w-full sm:w-auto justify-center"
            >
              <Camera className="w-4 h-4" />
              <span className="tracking-widest uppercase text-xs">Upload Memory</span>
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
          </div>
        </motion.div>
      </div>

      {/* Masonry Gallery Grid */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6">
          {memories.map((mem, idx) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.5, delay: (idx % 10) * 0.05 }}
              className="break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden bg-black/20 border border-white/5 shadow-lg"
              onClick={() => {
                if(mem.type === 'video') setIsVideoOpen(true);
                else setSelectedIdx(idx);
              }}
            >
              <img 
                src={mem.src} 
                alt={mem.title} 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600"; 
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-white font-heading text-xl md:text-2xl drop-shadow-md">{mem.title}</span>
                <span className="text-gold/80 font-['Great_Vibes'] text-xl mt-1">{mem.date}</span>
              </div>
              
              {mem.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 bg-gold/90 rounded-full flex items-center justify-center backdrop-blur-md shadow-[0_0_20px_rgba(212,175,55,0.8)]">
                    <Play className="w-5 h-5 text-white fill-white ml-1" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center"
            onClick={() => setSelectedIdx(null)}
          >
            {/* Top Bar */}
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-[210] bg-gradient-to-b from-black/80 to-transparent">
              <div className="text-white/80">
                <span className="font-heading text-2xl text-white">{memories[selectedIdx].title}</span>
                <span className="ml-4 font-['Great_Vibes'] text-2xl text-gold">{memories[selectedIdx].date}</span>
              </div>
              <button onClick={() => setSelectedIdx(null)} className="text-white/50 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Image View */}
            <div className="relative w-full h-full flex items-center justify-center p-4 md:p-12" onClick={(e) => e.stopPropagation()}>
              <motion.img 
                key={selectedIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={memories[selectedIdx].src}
                className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
              />

              {/* Navigation Arrows */}
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedIdx(prev => prev === 0 ? memories.length - 1 : prev - 1); }}
                className="absolute left-4 md:left-8 w-14 h-14 bg-black/50 hover:bg-black/80 border border-white/20 backdrop-blur-xl rounded-full flex items-center justify-center text-white transition-all shadow-xl z-30"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedIdx(prev => prev === memories.length - 1 ? 0 : prev + 1); }}
                className="absolute right-4 md:right-8 w-14 h-14 bg-black/50 hover:bg-black/80 border border-white/20 backdrop-blur-xl rounded-full flex items-center justify-center text-white transition-all shadow-xl z-30"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>
            
            {/* Image Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[210] text-white/50 tracking-widest text-sm bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
              {selectedIdx + 1} / {memories.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QR Code Modal */}
      <AnimatePresence>
        {showQRModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setShowQRModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#1a1a1a] border border-white/10 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setShowQRModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
              <QrCode className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-heading text-2xl text-white mb-2">Scan & Open</h3>
              <p className="text-gray-400 text-sm mb-6">Scan this QR code to view and upload photos on your phone.</p>
              <div className="bg-white p-4 rounded-xl inline-block mx-auto border border-gray-100 shadow-sm">
                <QRCodeSVG value={window.location.href} size={200} level="H" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4"
          >
            <button onClick={() => setIsVideoOpen(false)} className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white/70 hover:text-white transition-colors z-[210]">
              <X className="w-8 h-8" />
            </button>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <iframe width="100%" height="100%" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0" title="Wedding Highlight" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
