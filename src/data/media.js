/**
 * Centralized, configurable media registry for Anora Heritage.
 *
 * All paths are relative to `src/assets/images/`.
 * To replace any photograph, place the new image in `src/assets/images/<folder>/`
 * and update the corresponding `assetPath` below.
 */

const discoveredAssets = import.meta.glob(
  '../assets/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
);

export function resolveAssetUrl(assetPath) {
  if (!assetPath) return null;
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith('/')) {
    return assetPath;
  }
  const normalized = `../assets/images/${assetPath.replace(/^\/+/, '')}`;
  return discoveredAssets[normalized] || null;
}

export const mediaRegistry = {
  // Official Brand Logo
  brandLogo: {
    assetPath: 'anora-logo-lockup.png',
    alt: 'Anora Heritage — Feel the Aura. Celebrate Happiness.',
    label: 'Anora Heritage',
    aspect: '1883/776',
  },

  // Hero & Exterior
  homeHero: {
    assetPath: 'hero/img1.png',
    alt: 'Anora Heritage — restored 60-year-old traditional Kerala home exterior in Kottarakkara',
    label: 'Anora Heritage Exterior',
    aspect: '16/9',
  },

  // Heritage & Interior
  heritageEntrance: {
    assetPath: 'heritage/Gemini_Generated_Image_77zhb477zhb477zh.png',
    alt: 'Arched entrance gateway leading to Anora Heritage in Kottarakkara',
    label: 'Anora Heritage Entrance',
    aspect: '4/5',
  },
  heritageReception: {
    assetPath: 'heritage/Gemini_Generated_Image_wj8ayiwj8ayiwj8a.png',
    alt: 'Reception and interior welcome area at Anora Heritage',
    label: 'Reception & Welcome Area',
    aspect: '16/9',
  },

  // Courtyard & Traditional Swing
  courtyardMain: {
    assetPath: 'courtyard/Gemini_Generated_Image_i5fkumi5fkumi5fk.png',
    alt: 'Traditional courtyard with stone-paved grounds and shade trees at Anora Heritage',
    label: 'Traditional Courtyard',
    aspect: '4/5',
  },
  traditionalSwing: {
    assetPath: 'courtyard/Gemini_Generated_Image_z4u23uz4u23uz4u2.png',
    alt: 'Traditional swing in the courtyard at Anora Heritage',
    label: 'Traditional Courtyard Swing',
    aspect: '4/5',
  },
  courtyardGrounds: {
    assetPath: 'courtyard/Gemini_Generated_Image_ifjqlwifjqlwifjq.png',
    alt: 'Shaded tree planter and courtyard grounds at Anora Heritage',
    label: 'Courtyard Grounds',
    aspect: '4/5',
  },

  // Heritage-Style Rooms
  roomsOverview: {
    assetPath: 'rooms/Gemini_Generated_Image_aq0236aq0236aq02.png',
    alt: 'Spacious heritage-style room interior at Anora Heritage',
    label: 'Heritage-Style Room Interior',
    aspect: '4/5',
  },
  roomInteriorTwo: {
    assetPath: 'rooms/Gemini_Generated_Image_hojegihojegihoje.png',
    alt: 'Restored heritage-style room at Anora Heritage',
    label: 'Heritage-Style Room',
    aspect: '4/5',
  },
  roomCourtyardView: {
    assetPath: 'rooms/Gemini_Generated_Image_drpfwtdrpfwtdrpf.png',
    alt: 'Room opening directly toward the traditional courtyard at Anora Heritage',
    label: 'Room Opening to Courtyard',
    aspect: '4/5',
  },
  roomBath: {
    assetPath: 'rooms/Gemini_Generated_Image_1hku3g1hku3g1hku.png',
    alt: 'Clean attached bathroom at Anora Heritage',
    label: 'Attached Bath',
    aspect: '4/5',
  },

  // Events & Open-Air Auditorium
  auditoriumMain: {
    assetPath: 'events/Gemini_Generated_Image_pr2xetpr2xetpr2x.png',
    alt: 'Open-air auditorium prepared for gatherings at Anora Heritage',
    label: 'Open-Air Auditorium',
    aspect: '4/3',
  },
  eventsCourtyard: {
    assetPath: 'courtyard/Gemini_Generated_Image_i5fkumi5fkumi5fk.png',
    alt: 'Traditional courtyard space for gatherings at Anora Heritage',
    label: 'Traditional Courtyard',
    aspect: '4/5',
  },
};

export function getMediaItem(key) {
  const item = mediaRegistry[key] || {
    assetPath: '',
    alt: 'Anora Heritage, Kottarakkara',
    label: 'Anora Heritage Photograph',
    aspect: '4/3',
  };
  return {
    ...item,
    src: resolveAssetUrl(item.assetPath),
  };
}
