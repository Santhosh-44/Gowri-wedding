import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, QrCode, Camera } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const defaultPhotos = [
  { id: 1, category: 'Pre-Wedding', src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=800', size: 'large' },
  { id: 2, category: 'Engagement', src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800', size: 'small' },
  { id: 3, category: 'Wedding', src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800', size: 'medium' },
  { id: 4, category: 'Childhood', src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800', size: 'small' },
  { id: 5, category: 'Family', src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800', size: 'large' },
  { id: 6, category: 'Pre-Wedding', src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800', size: 'medium' },
];

const categories = ['All', 'Guest Uploads', 'Childhood', 'Engagement', 'Pre-Wedding', 'Wedding', 'Family'];

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [guestPhotos, setGuestPhotos] = useState([]);
  const [showQRModal, setShowQRModal] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const savedPhotos = localStorage.getItem('guest-photos');
    if (savedPhotos) {
      setGuestPhotos(JSON.parse(savedPhotos));
    }
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        const newPhoto = {
          id: Date.now(),
          category: 'Guest Uploads',
          src: base64String,
          size: 'medium'
        };
        const updatedPhotos = [newPhoto, ...guestPhotos];
        
        try {
          localStorage.setItem('guest-photos', JSON.stringify(updatedPhotos));
          setGuestPhotos(updatedPhotos);
          setActiveCategory('Guest Uploads'); // Switch to the new upload's category
        } catch (error) {
          alert("Storage quota exceeded! Cannot save more photos locally. They will disappear on refresh.");
          setGuestPhotos(updatedPhotos);
          setActiveCategory('Guest Uploads');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const allPhotos = [...guestPhotos, ...defaultPhotos];
  const filteredPhotos = activeCategory === 'All' 
    ? allPhotos 
    : allPhotos.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">Captured Moments</h2>
        <div className="w-24 h-1 bg-gold/50 mx-auto rounded-full mb-8" />
        
        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button 
            onClick={() => setShowQRModal(true)}
            className="flex items-center gap-2 bg-white/20 dark:bg-black/20 hover:bg-white/40 dark:hover:bg-black/40 border border-gold/30 text-gray-800 dark:text-gray-200 px-6 py-3 rounded-full transition-all shadow-md backdrop-blur-sm font-medium"
          >
            <QrCode className="w-5 h-5 text-gold" />
            <span>Scan to Upload via Phone</span>
          </button>

          <button 
            onClick={() => fileInputRef.current.click()}
            className="flex items-center gap-2 bg-gold hover:bg-[#b5952f] text-white px-6 py-3 rounded-full transition-all shadow-lg shadow-gold/30 font-medium"
          >
            <Camera className="w-5 h-5" />
            <span>Upload a Photo</span>
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full transition-all duration-300 font-medium text-sm ${
                activeCategory === cat 
                  ? 'bg-gold text-white shadow-lg shadow-gold/30' 
                  : 'bg-white/50 dark:bg-black/50 hover:bg-gold/20 text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat} {cat === 'Guest Uploads' && guestPhotos.length > 0 && `(${guestPhotos.length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Grid (simulated with CSS columns) */}
      <motion.div 
        layout
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        <AnimatePresence>
          {filteredPhotos.map((photo) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              key={photo.id}
              className="break-inside-avoid cursor-pointer group relative"
              onClick={() => setSelectedPhoto(photo.src)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg border border-white/10">
                <img 
                  src={photo.src} 
                  alt={photo.category} 
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-heading text-xl tracking-wider border border-white/50 px-6 py-2 rounded-full backdrop-blur-sm">
                    View
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
          {filteredPhotos.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              No photos in this category yet. Upload one!
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedPhoto}
              alt="Enlarged"
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}

        {/* QR Code Modal */}
        {showQRModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowQRModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                onClick={() => setShowQRModal(false)}
              >
                <X className="w-6 h-6" />
              </button>
              
              <QrCode className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-heading text-2xl text-gray-800 dark:text-white mb-2">Scan to Upload</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                Scan this QR code with your mobile phone camera to open the gallery and upload your photos!
              </p>
              
              <div className="bg-white p-4 rounded-xl inline-block mx-auto border border-gray-100 shadow-sm">
                <QRCodeSVG value={window.location.href} size={200} level="H" />
              </div>
              
              <p className="text-xs text-gray-400 mt-6">
                Or share this link: <br/> <span className="text-gold break-all">{window.location.href}</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
