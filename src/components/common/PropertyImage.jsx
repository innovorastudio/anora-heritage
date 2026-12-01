import { Camera } from 'lucide-react';
import { getMediaItem } from '../../data/media';
import './PropertyImage.css';

export function PropertyImage({
  mediaKey,
  altOverride,
  aspectRatio,
  className = '',
  variant = 'default',
  zoomOnHover = false,
  loading = 'lazy',
}) {
  const item = getMediaItem(mediaKey);
  const ratio = aspectRatio || item.aspect || '4/3';

  return (
    <div
      className={`property-image ${
        variant === 'hero' ? 'property-image--hero' : ''
      } ${zoomOnHover ? 'property-image--zoom' : ''} ${className}`.trim()}
      style={{ aspectRatio: ratio }}
    >
      {item.src ? (
        <img
          src={item.src}
          alt={altOverride || item.alt}
          className="property-image__img"
          loading={loading}
        />
      ) : (
        <div
          className="property-image__frame"
          role="img"
          aria-label={altOverride || item.alt}
        >
          <Camera size={22} strokeWidth={1.4} className="property-image__icon" />
          <span className="property-image__label">{item.label}</span>
          <span className="property-image__path">
            Photo slot: src/assets/images/{item.assetPath}
          </span>
        </div>
      )}
    </div>
  );
}
