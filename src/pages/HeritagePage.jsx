import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { heritageData } from '../data/heritage';
import { siteConfig } from '../data/siteConfig';
import { PageHero } from '../components/common/PageHero';
import { PolicyCallout } from '../components/common/PolicyCallout';
import { PropertyImage } from '../components/common/PropertyImage';
import { Reveal } from '../components/common/Reveal';
import { SectionHeader } from '../components/common/SectionHeader';
import { WhatsAppButton } from '../components/common/WhatsAppButton';
import './Pages.css';

export function HeritagePage() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Our Heritage"
        title="A Restored 60-Year-Old Traditional Kerala Home"
        subtitle="Preserved in Kottarakkara as a serene setting for heritage stays and meaningful gatherings."
        mediaKey="heritageEntrance"
      />

      {/* Restoration Story */}
      <section className="section">
        <div className="container">
          <div className="split-grid">
            <Reveal className="split-grid__media">
              <PropertyImage
                mediaKey="courtyardMain"
                aspectRatio="4/5"
                zoomOnHover
              />
            </Reveal>
            <Reveal delay={1} className="split-grid__content">
              <SectionHeader
                eyebrow={heritageData.story.eyebrow}
                title={heritageData.story.title}
              />
              {heritageData.story.paragraphs.map((paragraph) => (
                <p key={paragraph} style={{ color: 'var(--color-wood-mid)' }}>
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Courtyard & Dining Highlights */}
      <section className="section section--sand">
        <div className="container" style={{ display: 'grid', gap: '4rem' }}>
          {heritageData.highlights.map((highlight, idx) => (
            <div key={highlight.id} className="split-grid">
              <Reveal
                className="split-grid__media"
                style={idx % 2 === 1 ? { order: 2 } : undefined}
              >
                <PropertyImage
                  mediaKey={highlight.mediaKey}
                  aspectRatio={highlight.aspect || '4/3'}
                  zoomOnHover
                />
              </Reveal>
              <Reveal
                delay={1}
                className="split-grid__content"
                style={idx % 2 === 1 ? { order: 1 } : undefined}
              >
                <SectionHeader
                  eyebrow={highlight.eyebrow}
                  title={highlight.title}
                />
                <p style={{ color: 'var(--color-wood-mid)' }}>
                  {highlight.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Surroundings & Temple Landmark */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          <Reveal>
            <PolicyCallout
              icon="temple"
              title={heritageData.surroundings.title}
              text={heritageData.surroundings.description}
              extra={`${siteConfig.location} • ${siteConfig.diningPolicy.statement}`}
            />
          </Reveal>
          <Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/rooms" className="btn btn--primary">
                <span>Explore Rooms &amp; Suites</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <WhatsAppButton label="Enquire on WhatsApp" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
