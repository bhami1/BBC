import React, { useState, useEffect, useCallback } from 'react';
import img1 from '/images/p1.jpg';
import img2 from '/images/p2.jpg';
import img3 from '/images/p3.jpg';
import img4 from '/images/farewell.jpg';
import img5 from '/images/unleash.jpg';
import img6 from '/images/avalanche.jpg';
import img7 from '/images/cr.jpg';
import { subscribeToGallery } from '../supabase/galleryService';

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

const defaultPhotos: GalleryPhoto[] = [
  { id: 'def-1', src: img1, alt: 'CET BBC club members outdoor group photo', caption: 'Club Members Gathering' },
  { id: 'def-2', src: img2, alt: 'Group discussion and classroom session', caption: 'Interactive Classroom Discussion' },
  { id: 'def-3', src: img3, alt: 'Communication workshop presentation', caption: 'Communication Workshop' },
  { id: 'def-4', src: img4, alt: 'BBC Farewell event celebration', caption: 'BBC Farewell Celebration' },
  { id: 'def-5', src: img5, alt: 'Unleash event presentation on stage', caption: 'Unleash Summit Presentation' },
  { id: 'def-6', src: img6, alt: 'BBC Avalanche flagship event on campus', caption: 'Avalanche Campus Event' },
  { id: 'def-7', src: img7, alt: 'Club gathering in seminar hall auditorium', caption: 'Seminar Hall Session' },
];

const PastEvents: React.FC = () => {
  const [photosList, setPhotosList] = useState<GalleryPhoto[]>(defaultPhotos);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToGallery((items) => {
      if (items && items.length > 0) {
        // Map uploaded items from Supabase
        const uploaded: GalleryPhoto[] = items.map((p, idx) => ({
          id: p.id || `upload-${idx}`,
          src: p.src,
          alt: p.alt || p.caption || 'CET BBC Club photo',
          caption: p.caption || p.alt || 'CET BBC Club photo',
        }));

        // Preserve already existing default images alongside uploaded ones
        const combined = [
          ...uploaded,
          ...defaultPhotos.filter((def) => !uploaded.some((u) => u.src === def.src)),
        ];
        setPhotosList(combined);
      } else {
        setPhotosList(defaultPhotos);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleNext = useCallback(() => {
    setActivePhotoIndex((prev) => (prev !== null ? (prev + 1) % photosList.length : null));
  }, [photosList.length]);

  const handlePrev = useCallback(() => {
    setActivePhotoIndex((prev) => (prev !== null ? (prev - 1 + photosList.length) % photosList.length : null));
  }, [photosList.length]);

  const handleClose = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  useEffect(() => {
    if (activePhotoIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhotoIndex, handleClose, handleNext, handlePrev]);

  return (
    <section id="past-events" className="min-h-screen bg-gray-50 py-16 px-4 sm:px-8 lg:px-12 font-satoshi">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto text-center lg:text-left mb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-jakarta text-xs font-bold uppercase tracking-widest mb-3">
          GALLERY
        </div>
        <h2 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-gray-800 tracking-tight">
          Refreshing Memories
        </h2>
        <p className="font-jakarta text-gray-500 text-base sm:text-lg mt-3 max-w-xl">
          Highlights, memorable milestones, and moments captured across our sessions.
        </p>
      </div>

      {/* Clean, Neat Gallery Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {photosList.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setActivePhotoIndex(index)}
              className="group relative h-64 sm:h-72 overflow-hidden rounded-2xl bg-white border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Clean gradient overlay with caption on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white text-xs sm:text-sm font-medium line-clamp-2 drop-shadow-sm font-jakarta">
                  {photo.caption || photo.alt}
                </p>
                <div className="mt-2 flex items-center justify-between text-white/80 text-[11px] font-semibold">
                  <span className="inline-flex items-center gap-1 text-blue-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    Expand
                  </span>
                  <span>#{index + 1}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Top Controls: Counter & Close */}
          <div
            className="absolute top-4 left-4 right-4 flex items-center justify-between z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-medium tracking-wide">
              {activePhotoIndex + 1} / {photosList.length}
            </span>
            <button
              onClick={handleClose}
              aria-label="Close photo viewer"
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Active Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photosList[activePhotoIndex].src}
              alt={photosList[activePhotoIndex].alt}
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            />
            {photosList[activePhotoIndex].caption && (
              <p className="mt-3 text-white/90 text-sm font-jakarta text-center px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-sm max-w-xl">
                {photosList[activePhotoIndex].caption}
              </p>
            )}
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
};

export default PastEvents;