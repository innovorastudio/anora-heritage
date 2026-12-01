import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, Landmark, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { roomsConfig } from '../data/rooms';
import { PhoneLinks } from '../components/common/PhoneLinks';
import { PolicyCallout } from '../components/common/PolicyCallout';
import { PropertyImage } from '../components/common/PropertyImage';
import { Reveal } from '../components/common/Reveal';
import { SectionHeader } from '../components/common/SectionHeader';
import { WhatsAppButton } from '../components/common/WhatsAppButton';
import './HomePage.css';

export function HomePage() {
  return (
    <div className="page-enter">
      {/* Architectural Hero */}
      <section className="hero">
        <div className="hero__backdrop">
          <PropertyImage
            mediaKey="homeHero"
            variant="hero"
            aspectRatio="16/9"
            loading="eager"
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="container">
          <div className="hero__content">
            <span className="eyebrow eyebrow--light">
              {siteConfig.location} • {siteConfig.tagline}
            </span>
            <h1 className="hero__title">{siteConfig.brandName}</h1>
            <p className="hero__subtitle">
              A quiet, restored 60-year-old traditional Kerala home offering eight
              heritage-style rooms, a traditional courtyard with a traditional
              swing, and an open-air auditorium—approximately five minutes’ walk
              from Sree Mahaganapathy Temple.
            </p>
            <div className="hero__actions">
              <Link to="/rooms" className="btn btn--primary">
                <span>Explore Rooms &amp; Suites</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <WhatsAppButton
                label="Enquire on WhatsApp"
                variant="outline-light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Highlights Strip */}
      <section className="section section--sand">
        <div className="container">
          <div className="highlights-strip">
            <Reveal className="highlight-card">
              <BedDouble size={22} strokeWidth={1.6} className="highlight-card__icon" />
              <h2 className="highlight-card__title">Eight Heritage-Style Rooms</h2>
              <p className="highlight-card__text">
                Thoughtfully preserved rooms across AC, Non-AC, and Suite options
                within our 60-year-old residence.
              </p>
            </Reveal>

            <Reveal delay={1} className="highlight-card">
              <Sparkles size={22} strokeWidth={1.6} className="highlight-card__icon" />
              <h2 className="highlight-card__title">Courtyard &amp; Traditional Swing</h2>
              <p className="highlight-card__text">
                An unhurried traditional courtyard centered around a traditional
                swing, alongside an open-air auditorium for gatherings.
              </p>
            </Reveal>

            <Reveal delay={2} className="highlight-card">
              <Landmark size={22} strokeWidth={1.6} className="highlight-card__icon" />
              <h2 className="highlight-card__title">Near Sree Mahaganapathy Temple</h2>
              <p className="highlight-card__text">
                {siteConfig.templeLandmark} in Kottarakkara, Kerala.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Heritage & Courtyard Split */}
      <section className="section">
        <div className="container">
          <div className="split-grid">
            <Reveal className="split-grid__media">
              <PropertyImage
                mediaKey="traditionalSwing"
                aspectRatio="4/5"
                zoomOnHover
              />
            </Reveal>
            <Reveal delay={1} className="split-grid__content">
              <SectionHeader
                eyebrow="Our Heritage"
                title="A Living Home Restored with Quiet Care"
                lead="Built sixty years ago, Anora Heritage preserves the calm cadence of a traditional Kerala home in Kottarakkara."
              />
              <p style={{ color: 'var(--color-wood-mid)' }}>
                At the heart of the residence lies a traditional courtyard with a
                traditional swing—inviting morning light, unhurried rest, and warm
                family conversations.
              </p>
              <div>
                <Link to="/heritage" className="btn btn--outline">
                  <span>Discover Our Heritage</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Rooms Overview Section */}
      <section className="section section--sand">
        <div className="container">
          <Reveal>
            <SectionHeader
              eyebrow="Accommodations"
              title={roomsConfig.overview.title}
              lead={roomsConfig.overview.description}
            />
          </Reveal>

          <div className="home-rooms-preview">
            <Reveal>
              <PropertyImage
                mediaKey="roomsOverview"
                aspectRatio="4/5"
                zoomOnHover
              />
            </Reveal>
            <Reveal delay={1}>
              <PropertyImage
                mediaKey="roomCourtyardView"
                aspectRatio="4/5"
                zoomOnHover
              />
            </Reveal>
          </div>

          <div className="options-grid">
            {roomsConfig.options.map((option, idx) => (
              <Reveal key={option.id} delay={idx} className="option-card">
                <span className="option-card__tag">{option.tag}</span>
                <h3 className="option-card__title">{option.name}</h3>
                <p className="option-card__desc">{option.description}</p>
                <div>
                  <WhatsAppButton
                    label="Enquire on WhatsApp"
                    message={option.whatsappPrompt}
                    size="sm"
                  />
                </div>
              </Reveal>
            ))}
          </div>

          <div
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-wood-mid)' }}>
              {roomsConfig.overview.note}
            </p>
            <Link to="/rooms" className="btn btn--outline">
              <span>View Stay Details &amp; Enquiry Form</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Open-Air Auditorium & Events Band */}
      <section className="section section--green">
        <div className="container">
          <div className="split-grid">
            <Reveal className="split-grid__content">
              <SectionHeader
                eyebrow="Events & Gatherings"
                title="Open-Air Auditorium & Traditional Courtyard"
                lead="Host family celebrations, ceremonies, and cultural gatherings in an intimate heritage setting."
                light
              />
              <p style={{ color: 'rgba(251, 248, 241, 0.84)' }}>
                Whether gathered in our open-air auditorium or around the
                traditional courtyard, Anora Heritage welcomes direct event
                enquiries by phone and WhatsApp.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to="/events" className="btn btn--gold">
                  <span>Explore Event Spaces</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  label="Event Enquiry"
                  message="Hello Anora Heritage, I would like to enquire about hosting an event."
                  variant="outline-light"
                />
              </div>
            </Reveal>

            <Reveal delay={1} className="split-grid__media">
              <PropertyImage
                mediaKey="auditoriumMain"
                aspectRatio="4/3"
                zoomOnHover
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dining & Direct Booking Section */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '2.5rem' }}>
          <Reveal>
            <PolicyCallout
              icon="dining"
              title={siteConfig.diningPolicy.title}
              text={siteConfig.diningPolicy.statement}
              extra={`Nearby Landmark: ${siteConfig.templeLandmark}.`}
            />
          </Reveal>

          <Reveal className="cta-band">
            <div>
              <SectionHeader
                eyebrow="Direct Reservations"
                title="Speak With Us Directly"
                lead={siteConfig.bookingPolicy}
              />
              <p
                style={{
                  marginTop: '0.85rem',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-wood-muted)',
                }}
              >
                {siteConfig.enquiryDisclaimer}
              </p>
            </div>
            <div className="cta-band__actions">
              <WhatsAppButton label={`WhatsApp ${siteConfig.whatsapp.display}`} />
              <PhoneLinks stacked showLabels />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
