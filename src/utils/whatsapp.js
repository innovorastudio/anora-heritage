import { siteConfig } from '../data/siteConfig';

/**
 * Builds an encoded WhatsApp URL targeting the primary Anora Heritage WhatsApp number.
 */
export function buildWhatsAppUrl(message) {
  const digits = siteConfig.whatsapp.digits;
  const text = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildGeneralEnquiryMessage() {
  return 'Hello Anora Heritage, I would like to make an enquiry regarding a stay or visit.';
}

export function buildRoomEnquiryMessage({
  name,
  phone,
  checkIn,
  checkOut,
  roomOption,
  roomsRequested,
  notes,
}) {
  const lines = [
    'Hello Anora Heritage, I would like to submit a room enquiry:',
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    roomOption ? `Room Option: ${roomOption}` : null,
    roomsRequested ? `Number of Rooms: ${roomsRequested}` : null,
    checkIn ? `Preferred Check-in: ${checkIn}` : null,
    checkOut ? `Preferred Check-out: ${checkOut}` : null,
    notes ? `Notes: ${notes}` : null,
    'Please let me know availability and tariff details.',
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildEventEnquiryMessage({
  name,
  phone,
  eventType,
  eventDate,
  venuePreference,
  notes,
}) {
  const lines = [
    'Hello Anora Heritage, I would like to enquire about hosting an event:',
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    eventType ? `Event Type: ${eventType}` : null,
    venuePreference ? `Venue Preference: ${venuePreference}` : null,
    eventDate ? `Preferred Date: ${eventDate}` : null,
    notes ? `Notes: ${notes}` : null,
    'Please share availability and details.',
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildContactMessage({ name, phone, subject, message }) {
  const lines = [
    'Hello Anora Heritage, I have an enquiry from your website:',
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    subject ? `Topic: ${subject}` : null,
    message ? `Message: ${message}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}
