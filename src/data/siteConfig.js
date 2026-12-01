export const siteConfig = {
  brandName: 'Anora Heritage',
  tagline: 'A Restored 60-Year-Old Traditional Kerala Home',
  location: 'Kottarakkara, Kerala',
  templeLandmark: 'Approximately five minutes’ walk from Sree Mahaganapathy Temple',
  description:
    'Anora Heritage is a restored 60-year-old traditional Kerala home in Kottarakkara offering eight heritage-style rooms, a traditional courtyard with a traditional swing, and an open-air auditorium for gatherings.',

  // Direct booking & enquiry channels (Primary WhatsApp + additional phone numbers)
  whatsapp: {
    display: '+91 94957 95022',
    digits: '919495795022',
    tel: '+919495795022',
  },
  phones: [
    {
      id: 'primary-whatsapp',
      label: 'Primary Phone & WhatsApp',
      display: '+91 94957 95022',
      tel: '+919495795022',
      isWhatsApp: true,
    },
    {
      id: 'secondary-mobile',
      label: 'Contact Number',
      display: '+91 94477 26746',
      tel: '+919447726746',
      isWhatsApp: false,
    },
    {
      id: 'landline',
      label: 'Landline',
      display: '0474-2455022',
      tel: '04742455022',
      isWhatsApp: false,
    },
  ],

  // Verified Anora Heritage property location link (replace with exact Google Maps place/embed URL when ready)
  locationLinks: {
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Anora+Heritage+Kottarakkara+Kerala',
    // Optional: paste an official Google Maps Embed URL for Anora Heritage if you wish to render an embedded iframe map.
    googleMapsEmbedUrl: '',
  },

  // Important verified property policies
  diningPolicy: {
    title: 'Dining Area & Food Arrangement',
    statement:
      'A dedicated dining area is available for guests at Anora Heritage, but food is not prepared or served at the property. Guests arrange their own food from outside.',
  },
  enquiryDisclaimer: 'All enquiries are subject to confirmation by Anora Heritage.',
  bookingPolicy:
    'Reservations and event enquiries are handled personally through phone and WhatsApp.',
};
