import { useMemo, useState } from 'react';
import { Lightbox } from '../common/Lightbox';
import { GalleryItem } from './GalleryItem';
import './Gallery.css';

export function GalleryGrid({ items, categories }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div>
      <div
        className="gallery-filters"
        role="tablist"
        aria-label="Filter photographs by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`gallery-filters__btn ${
              activeCategory === category ? 'is-active' : ''
            }`.trim()}
            onClick={() => handleCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredItems.map((item, idx) => (
          <GalleryItem
            key={item.id}
            item={item}
            onOpen={() => setLightboxIndex(idx)}
          />
        ))}
      </div>

      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
