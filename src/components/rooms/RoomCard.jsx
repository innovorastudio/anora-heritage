import { PropertyImage } from '../common/PropertyImage';
import { WhatsAppButton } from '../common/WhatsAppButton';
import './RoomComponents.css';

export function RoomCard({ room }) {
  return (
    <article className="room-card">
      <PropertyImage
        mediaKey={room.mediaKey || 'roomsOverview'}
        altOverride={room.name}
        aspectRatio="4/3"
        zoomOnHover
      />
      <div className="room-card__body">
        {room.category && <span className="room-card__tag">{room.category}</span>}
        <h3 className="room-card__title">{room.name}</h3>
        {room.description && <p className="room-card__desc">{room.description}</p>}
        <WhatsAppButton
          label="Enquire on WhatsApp"
          message={`Hello Anora Heritage, I would like to enquire about ${room.name}.`}
          size="sm"
        />
      </div>
    </article>
  );
}
