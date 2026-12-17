import { useCallback, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY } from '@/data/content';

type LightboxProps = {
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function Lightbox({ index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null;

  const prev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + GALLERY.length) % GALLERY.length);
  }, [index, onNavigate]);

  const next = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % GALLERY.length);
  }, [index, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('is-locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [isOpen, onClose, prev, next]);

  if (!isOpen) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding gallery"
      onClick={onClose}
    >
      <img
        key={GALLERY[index].src}
        src={GALLERY[index].src}
        alt={GALLERY[index].alt}
        onClick={(e) => e.stopPropagation()}
      />
      <button className="lightbox__btn lightbox__close" aria-label="Close" onClick={onClose}>
        <X />
      </button>
      <button
        className="lightbox__btn lightbox__prev"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
      >
        <ChevronLeft />
      </button>
      <button
        className="lightbox__btn lightbox__next"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
