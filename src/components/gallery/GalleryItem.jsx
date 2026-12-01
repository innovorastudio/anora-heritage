import { PropertyImage } from '../common/PropertyImage';
import './Gallery.css';

export function GalleryItem({ item, onOpen }) {
  return (
    <button
      type="button"
      className="gallery-item"
      onClick={onOpen}
      aria-label={`View ${item.title} in lightbox`}
    >
      <PropertyImage
        mediaKey={item.mediaKey}
        altOverride={item.caption}
        aspectRatio="1/1"
        zoomOnHover
      />
      <div className="gallery-item__meta">
        <span className="gallery-item__category">{item.category}</span>
        <span className="gallery-item__title">{item.title}</span>
        <span className="gallery-item__caption">{item.caption}</span>
      </div>
    </button>
  );
}
