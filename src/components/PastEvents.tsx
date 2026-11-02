import React, { useState, useEffect, useCallback } from 'react';
import img1 from '/images/p1.jpg';
import img2 from '/images/p2.jpg';
import img3 from '/images/p3.jpg';
import img4 from '/images/farewell.jpg';
import img5 from '/images/unleash.jpg';
import img6 from '/images/avalanche.jpg';
import img7 from '/images/cr.jpg';
import { subscribeToGallery } from '../firebase/galleryService';

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  className?: string;
}

const defaultPhotos: GalleryPhoto[] = [
  { id: '1', src: img1, alt: 'CET BBC club members outdoor group photo', className: 'sm:col-span-2 lg:col-span-2' },
  { id: '2', src: img2, alt: 'Group discussion and classroom session', className: 'col-span-1' },
  { id: '3', src: img3, alt: 'Communication workshop presentation', className: 'col-span-1' },
  { id: '4', src: img4, alt: 'BBC Farewell event celebration', className: 'col-span-1' },
  { id: '5', src: img5, alt: 'Unleash event presentation on stage', className: 'col-span-1' },
  { id: '6', src: img6, alt: 'BBC Avalanche flagship event on campus', className: 'col-span-1' },
  { id: '7', src: img7, alt: 'Club gathering in seminar hall auditorium', className: 'sm:col-span-1 lg:col-span-2' },
];

const PastEvents: React.FC = () => {
  const [photosList, setPhotosList] = useState<GalleryPhoto[]>(defaultPhotos);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToGallery((items) => {
      if (items && items.length > 0) {
        const formatted: GalleryPhoto[] = items.map((p, idx) => ({
          id: p.id || String(idx),
          src: p.src,
          alt: p.alt || 'CET BBC Club photo',
          className: idx === 0 ? 'sm:col-span-2 lg:col-span-2' : 'col-span-1',
        }));
        setPhotosList(formatted);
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
    <section id="past-events" className="min-h-screen bg-gray-50 p-4 lg:p-10 font-satoshi">
      {/* Responsive Headings */}
      <div className="text-center lg:text-left lg:ml-32">
        <h2 className="text-2xl font-bold mb-4 text-gray-300">GALLERY</h2>
        <h2 className="text-4xl lg:text-6xl font-bold mb-4 text-gray-500">Refreshing Memories</h2>
      </div>

      {/* Responsive Main Content Area */}
      <div className="mx-auto lg:mx-32 mt-10 flex gap-8">
        {/* Decorative Brand Gradient Bar */}
        <div className="hidden lg:block bg-gradient-to-b from-custom-blue to-custom-indigo w-3 rounded-full shrink-0 self-stretch"></div>

        {/* Responsive Gallery Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photosList.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setActivePhotoIndex(index)}
              className={`group relative overflow-hidden rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer ${photo.className || ''}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-64 sm:h-72 object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              {/* Subtle hover gradient and action indicator */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-gray-900 text-xs font-semibold shadow-sm backdrop-blur-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <polyline points="9 21 3 21 3 15"></polyline>
                    <line x1="21" y1="3" x2="14" y2="10"></line>
                    <line x1="3" y1="21" x2="10" y2="14"></line>
                  </svg>
                  View
                </span>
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
            className="relative max-w-5xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photosList[activePhotoIndex].src}
              alt={photosList[activePhotoIndex].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            />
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