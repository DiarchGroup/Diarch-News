'use client';

import React, { useEffect, useState } from 'react';
import { FiX, FiPlay } from 'react-icons/fi';
import { Video } from '@/types/content';

export default function VideoLightbox() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handlePlayVideo = (e: Event) => {
      const customEvent = e as CustomEvent<{ video: Video }>;
      if (customEvent.detail && customEvent.detail.video) {
        setActiveVideo(customEvent.detail.video);
        setIsOpen(true);
        // Prevent body scroll when lightbox is active
        document.body.style.overflow = 'hidden';
      }
    };

    window.addEventListener('play-video', handlePlayVideo);
    return () => {
      window.removeEventListener('play-video', handlePlayVideo);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
    // Small delay to clear state for smooth exit transitions
    setTimeout(() => {
      setActiveVideo(null);
    }, 250);
  };

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!activeVideo || !isOpen) return null;

  // Render iframe URL — clean and robust
  const embedUrl = activeVideo.embedUrl || `https://www.youtube.com/embed/${activeVideo.slug}`;
  // Ensure autoplay is enabled inside modal player
  const autoplayUrl = embedUrl.includes('?') 
    ? `${embedUrl}&autoplay=1` 
    : `${embedUrl}?autoplay=1`;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={handleClose}
    >
      <div 
        className="w-full max-w-4xl px-4 sm:px-6 relative animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute -top-12 right-4 text-white hover:text-[var(--color-brand-gold)] transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-full shadow-lg"
          aria-label="Close video player"
        >
          <FiX className="w-5 h-5" />
        </button>

        {/* Video Player Frame */}
        <div className="bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10 aspect-video relative">
          <iframe
            src={autoplayUrl}
            title={activeVideo.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Video Metadata Panel */}
        <div className="mt-4 text-white px-1">
          <div className="flex items-center gap-2 mb-2">
            {activeVideo.section && (
              <span 
                className="text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                style={{ 
                  backgroundColor: `${activeVideo.section.color}25`, 
                  color: activeVideo.section.color,
                  border: `1px solid ${activeVideo.section.color}40`
                }}
              >
                {activeVideo.section.name}
              </span>
            )}
            <span className="text-[10px] text-white/50 font-medium">
              Duration: {Math.floor(activeVideo.duration / 60)}m
            </span>
          </div>
          <h3 className="text-base sm:text-xl font-bold font-display tracking-tight text-white mb-2 leading-snug">
            {activeVideo.title}
          </h3>
          {activeVideo.description && (
            <p className="text-xs sm:text-sm text-white/60 line-clamp-2 leading-relaxed">
              {activeVideo.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
