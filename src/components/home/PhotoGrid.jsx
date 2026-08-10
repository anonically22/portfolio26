import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import photosData from '../../data/photos.json';

/**
 * PhotoGrid — reads from src/data/photos.json, renders a responsive masonry-style grid.
 * Scales from 10 to 30+ images without layout assumptions.
 * Clicking a photo opens PhotoLightbox.
 *
 * To add more photos:
 *   1. Drop the image file into public/photos/{subfolder}/
 *   2. Add one line to src/data/photos.json: { "file": "subfolder/filename.jpg", "caption": "..." }
 *   Done.
 */

/* ── Lightbox ────────────────────────────────────── */
function PhotoLightbox({ photos, currentIndex, onClose, onPrev, onNext }) {
  const photo = photos[currentIndex];

  // Keyboard navigation
  React.useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft')  onPrev();
      if (e.key === 'Escape')     onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onNext, onPrev, onClose]);

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/92 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`Photo ${currentIndex + 1} of ${photos.length}`}
      >
        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl w-full px-4 md:px-12 flex flex-col items-center gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={`/photos/${photo.file}`}
            alt={photo.caption || `Photo ${currentIndex + 1}`}
            className="max-h-[80vh] w-auto max-w-full object-contain rounded"
            style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.5)' }}
          />
          {photo.caption && (
            <p className="text-label-sm text-neutral-400 tracking-wide">{photo.caption}</p>
          )}

          {/* Counter */}
          <p className="text-caption text-neutral-600 tracking-widest">
            {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </p>
        </motion.div>

        {/* Prev / Next */}
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors text-2xl p-2"
          aria-label="Previous photo"
        >
          ←
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors text-2xl p-2"
          aria-label="Next photo"
        >
          →
        </button>

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors text-xl p-2"
          aria-label="Close lightbox"
        >
          ✕
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── PhotoGrid ───────────────────────────────────── */
export default function PhotoGrid() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const photos = photosData;

  const openLightbox  = useCallback((i) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevPhoto     = useCallback(() => setLightboxIndex((i) => (i - 1 + photos.length) % photos.length), [photos.length]);
  const nextPhoto     = useCallback(() => setLightboxIndex((i) => (i + 1) % photos.length), [photos.length]);

  return (
    <>
      {/* Responsive multi-column grid — holds up at 10–30+ images */}
      <motion.div
        className="columns-2 md:columns-3 gap-md space-y-md"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
      >
        {photos.map((photo, i) => (
          <motion.div
            key={photo.file}
            variants={{
              hidden:   { opacity: 0, y: 16 },
              visible:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
            }}
            className="break-inside-avoid mb-md overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(i)}
          >
            <div className="relative overflow-hidden bg-fern-mist/40">
              <img
                src={`/photos/${photo.file}`}
                alt={photo.caption || `Photo ${i + 1}`}
                loading="lazy"
                className="w-full h-auto object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-600 ease-in-out"
                onError={(e) => {
                  // Graceful: show a fern-mist placeholder box if image missing
                  e.target.style.display = 'none';
                  e.target.parentElement.style.minHeight = '200px';
                }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/10 transition-colors duration-300" />
            </div>
            {photo.caption && (
              <p className="text-caption text-text-muted mt-1 px-px">{photo.caption}</p>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={photos}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </>
  );
}
