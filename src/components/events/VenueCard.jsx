import { PropertyImage } from '../common/PropertyImage';
import { WhatsAppButton } from '../common/WhatsAppButton';
import './VenueCard.css';

export function VenueCard({ venue, reverse = false }) {
  return (
    <article className={`venue-card ${reverse ? 'venue-card--reverse' : ''}`.trim()}>
      <div className="venue-card__media">
        <PropertyImage
          mediaKey={venue.mediaKey}
          altOverride={venue.title}
          zoomOnHover
        />
      </div>
      <div className="venue-card__content">
        <span className="eyebrow">{venue.subtitle}</span>
        <h3 className="venue-card__title">{venue.title}</h3>
        <p className="venue-card__desc">{venue.description}</p>
        <ul className="venue-card__list">
          {venue.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div style={{ marginTop: '0.5rem' }}>
          <WhatsAppButton
            label={`Enquire About ${venue.title}`}
            message={venue.whatsappPrompt}
          />
        </div>
      </div>
    </article>
  );
}
