import { galleryCategories, galleryItems } from '../data/gallery';
import { PageHero } from '../components/common/PageHero';
import { Reveal } from '../components/common/Reveal';
import { GalleryGrid } from '../components/gallery/GalleryGrid';

export function GalleryPage() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Gallery"
        title="Inside Anora Heritage"
        subtitle="Explore our restored 60-year-old traditional Kerala home, traditional courtyard with a traditional swing, rooms, and open-air auditorium."
        mediaKey="courtyardMain"
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <GalleryGrid items={galleryItems} categories={galleryCategories} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
