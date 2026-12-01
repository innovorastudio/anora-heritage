import { useMemo, useState } from 'react';
import { roomsConfig } from '../data/rooms';
import { siteConfig } from '../data/siteConfig';
import { PageHero } from '../components/common/PageHero';
import { PolicyCallout } from '../components/common/PolicyCallout';
import { PropertyImage } from '../components/common/PropertyImage';
import { Reveal } from '../components/common/Reveal';
import { SectionHeader } from '../components/common/SectionHeader';
import { WhatsAppButton } from '../components/common/WhatsAppButton';
import { RoomCard } from '../components/rooms/RoomCard';
import { RoomEnquiryForm } from '../components/rooms/RoomEnquiryForm';
import { RoomFilter } from '../components/rooms/RoomFilter';
import './HomePage.css';
import './Pages.css';

export function RoomsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const showIndividualRooms =
    roomsConfig.showConfirmedIndividualRooms &&
    roomsConfig.individualRooms.length > 0;

  const categories = useMemo(() => {
    const set = new Set(roomsConfig.individualRooms.map((r) => r.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredRooms = useMemo(() => {
    if (activeCategory === 'All') return roomsConfig.individualRooms;
    return roomsConfig.individualRooms.filter(
      (room) => room.category === activeCategory,
    );
  }, [activeCategory]);

  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Rooms & Suites"
        title={roomsConfig.overview.title}
        subtitle={roomsConfig.overview.subtitle}
        mediaKey="roomsOverview"
      />

      {/* Overview of 8 Heritage-Style Rooms & AC / Non-AC / Suite Options */}
      <section className="section">
        <div className="container">
          <div className="rooms-overview-panel">
            <Reveal className="rooms-overview-panel__media">
              <PropertyImage
                mediaKey="roomsOverview"
                aspectRatio="4/5"
                zoomOnHover
              />
            </Reveal>
            <Reveal delay={1} className="rooms-overview-panel__content">
              <SectionHeader
                eyebrow="Stay Overview"
                title="Eight Heritage-Style Rooms"
                lead={roomsConfig.overview.description}
              />
              <p style={{ color: 'var(--color-wood-mid)' }}>
                Guests enjoy access to our traditional courtyard with its
                traditional swing and a dedicated dining area, located
                approximately five minutes’ walk from Sree Mahaganapathy Temple.
              </p>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--color-wood-brown)',
                }}
              >
                {roomsConfig.overview.note}
              </p>
            </Reveal>
          </div>

          <div className="rooms-gallery-grid">
            {[
              {
                key: 'roomsOverview',
                caption: 'Heritage-style room interior',
              },
              {
                key: 'roomInteriorTwo',
                caption: 'Restored room accommodation',
              },
              {
                key: 'roomCourtyardView',
                caption: 'Room opening toward the courtyard',
              },
              {
                key: 'roomBath',
                caption: 'Clean attached bathroom',
              },
            ].map((photo, idx) => (
              <Reveal key={photo.key} delay={idx % 3} className="rooms-gallery-card">
                <PropertyImage
                  mediaKey={photo.key}
                  aspectRatio="4/5"
                  zoomOnHover
                />
                <p className="rooms-gallery-card__caption">{photo.caption}</p>
              </Reveal>
            ))}
          </div>

          <div className="options-grid" style={{ marginTop: '3.25rem' }}>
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

          {/* Configurable Individual Room Cards (active only once room details are confirmed) */}
          {showIndividualRooms && (
            <div style={{ marginTop: '4rem', display: 'grid', gap: '1.75rem' }}>
              <RoomFilter
                categories={categories}
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
              />
              <div className="options-grid" style={{ marginTop: 0 }}>
                {filteredRooms.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Dining Area Policy */}
      <section className="section section--sand">
        <div className="container">
          <Reveal>
            <PolicyCallout
              surface
              icon="dining"
              title={siteConfig.diningPolicy.title}
              text={siteConfig.diningPolicy.statement}
              extra={siteConfig.bookingPolicy}
            />
          </Reveal>
        </div>
      </section>

      {/* Room Enquiry Form */}
      <section className="section">
        <div className="container container--narrow">
          <Reveal>
            <SectionHeader
              eyebrow="Stay Enquiry"
              title="Enquire About Room Availability"
              lead="Share your preferred dates and room option below to open a direct WhatsApp enquiry with Anora Heritage."
            />
          </Reveal>
          <Reveal
            delay={1}
            className="editorial-card"
            style={{ marginTop: '2rem' }}
          >
            <RoomEnquiryForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
