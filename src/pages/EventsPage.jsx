import { eventsData } from '../data/events';
import { siteConfig } from '../data/siteConfig';
import { PageHero } from '../components/common/PageHero';
import { PolicyCallout } from '../components/common/PolicyCallout';
import { Reveal } from '../components/common/Reveal';
import { SectionHeader } from '../components/common/SectionHeader';
import { EventEnquiryForm } from '../components/events/EventEnquiryForm';
import { VenueCard } from '../components/events/VenueCard';
import './Pages.css';

export function EventsPage() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow={eventsData.intro.eyebrow}
        title={eventsData.intro.title}
        subtitle={eventsData.intro.description}
        mediaKey="auditoriumMain"
      />

      {/* Venues */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '2.5rem' }}>
          {eventsData.venues.map((venue, idx) => (
            <Reveal key={venue.id} delay={idx}>
              <VenueCard venue={venue} reverse={idx % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dining Note */}
      <section className="section section--sand">
        <div className="container">
          <Reveal>
            <PolicyCallout
              surface
              icon="dining"
              title={siteConfig.diningPolicy.title}
              text={eventsData.diningNote}
              extra={siteConfig.enquiryDisclaimer}
            />
          </Reveal>
        </div>
      </section>

      {/* Event Enquiry Form */}
      <section className="section">
        <div className="container container--narrow">
          <Reveal>
            <SectionHeader
              eyebrow="Event Enquiry"
              title="Discuss Your Gathering With Us"
              lead="Share your preferred date and space below to send an enquiry directly to Anora Heritage via WhatsApp."
            />
          </Reveal>
          <Reveal
            delay={1}
            className="editorial-card"
            style={{ marginTop: '2rem' }}
          >
            <EventEnquiryForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
