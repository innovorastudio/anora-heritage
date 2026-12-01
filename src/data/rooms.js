/**
 * Configurable room configuration for Anora Heritage.
 *
 * Currently set to `showConfirmedIndividualRooms: false` so only the verified overview
 * of eight heritage-style rooms (with AC, Non-AC, and Suite options) is displayed.
 *
 * When exact room names, allocations, and details are finalized:
 * 1. Populate `individualRooms` below following the documented shape.
 * 2. Set `showConfirmedIndividualRooms: true` to enable individual room cards and category filters.
 */

export const roomsConfig = {
  totalRooms: 8,
  showConfirmedIndividualRooms: false,

  overview: {
    title: 'Eight Heritage-Style Rooms',
    subtitle: 'AC, Non-AC, and Suite Options in a Restored 60-Year-Old Kerala Home',
    description:
      'Anora Heritage features eight heritage-style rooms thoughtfully preserved within our 60-year-old traditional Kerala home in Kottarakkara. Guests may enquire about AC, Non-AC, and Suite options tailored to their stay.',
    note: 'All enquiries are subject to confirmation by Anora Heritage.',
  },

  options: [
    {
      id: 'suite',
      name: 'Suite Option',
      tag: 'Suite',
      description:
        'Heritage-style suite option within Anora Heritage. Please contact us directly via phone or WhatsApp for current availability and details.',
      whatsappPrompt:
        'Hello Anora Heritage, I would like to enquire about the Suite room option.',
    },
    {
      id: 'ac',
      name: 'AC Rooms',
      tag: 'AC Option',
      description:
        'Air-conditioned heritage-style rooms offering calm comfort within the restored traditional home.',
      whatsappPrompt:
        'Hello Anora Heritage, I would like to enquire about an AC heritage-style room.',
    },
    {
      id: 'non-ac',
      name: 'Non-AC Rooms',
      tag: 'Non-AC Option',
      description:
        'Non-AC heritage-style rooms for guests seeking a quiet, traditional stay near Sree Mahaganapathy Temple.',
      whatsappPrompt:
        'Hello Anora Heritage, I would like to enquire about a Non-AC heritage-style room.',
    },
  ],

  /**
   * Optional individual room records for future activation.
   * Shape when populated:
   * {
   *   id: 'room-1',
   *   name: 'Room Name',
   *   category: 'Suite' | 'AC' | 'Non-AC',
   *   mediaKey: 'roomsOverview',
   *   description: 'Verified room description',
   * }
   */
  individualRooms: [],
};
