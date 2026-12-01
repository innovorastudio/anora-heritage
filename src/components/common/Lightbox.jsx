import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PropertyImage } from './PropertyImage';
import './Lightbox.css';

export function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && items[currentIndex];
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, isOpen, items.length, onClose, onNavigate]);

  if (!isOpen || !currentItem) return null;

  const formattedIndex = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(items.length).padStart(2, '0');

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      onClick={onClose}
    >
      <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__topbar">
          <span className="lightbox__counter">
            {currentItem.category} • {formattedIndex} / {formattedTotal}
          </span>
          <button
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>
        </div>

        <div className="lightbox__stage">
          {items.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() =>
                onNavigate((currentIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous photograph"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <div className="lightbox__media">
            <PropertyImage
              mediaKey={currentItem.mediaKey}
              altOverride={currentItem.caption}
              loading="eager"
            />
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              aria-label="Next photograph"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div className="lightbox__caption">
          <h3 className="lightbox__title">{currentItem.title}</h3>
          <p className="lightbox__desc">{currentItem.caption}</p>
        </div>
      </div>
    </div>
  );
}
