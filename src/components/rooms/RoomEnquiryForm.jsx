import { useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { buildRoomEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { PhoneLinks } from '../common/PhoneLinks';
import { WhatsAppIcon } from '../common/WhatsAppButton';

const initialForm = {
  name: '',
  phone: '',
  roomOption: 'AC Room Option',
  roomsRequested: '',
  checkIn: '',
  checkOut: '',
  notes: '',
};

export function RoomEnquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a contact number.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const message = buildRoomEnquiryMessage(form);
    setSubmittedPreview(message);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="editorial-form" onSubmit={handleSubmit} noValidate>
      <div className="editorial-form__row">
        <div className="form-field">
          <label htmlFor="room-name">Your Name *</label>
          <input
            id="room-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
            required
          />
          {errors.name && <span className="form-field__error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="room-phone">Phone / WhatsApp Number *</label>
          <input
            id="room-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 ..."
            required
          />
          {errors.phone && (
            <span className="form-field__error">{errors.phone}</span>
          )}
        </div>
      </div>

      <div className="editorial-form__row">
        <div className="form-field">
          <label htmlFor="room-option">Preferred Room Option</label>
          <select
            id="room-option"
            name="roomOption"
            value={form.roomOption}
            onChange={handleChange}
          >
            <option value="AC Room Option">AC Room Option</option>
            <option value="Non-AC Room Option">Non-AC Room Option</option>
            <option value="Suite Option">Suite Option</option>
            <option value="Open to Suggestion">Open to Suggestion</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="rooms-requested">Number of Rooms Needed</label>
          <input
            id="rooms-requested"
            name="roomsRequested"
            type="number"
            min="1"
            max="8"
            value={form.roomsRequested}
            onChange={handleChange}
            placeholder="e.g. 2"
          />
        </div>
      </div>

      <div className="editorial-form__row">
        <div className="form-field">
          <label htmlFor="room-checkin">Preferred Check-in Date</label>
          <input
            id="room-checkin"
            name="checkIn"
            type="date"
            value={form.checkIn}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="room-checkout">Preferred Check-out Date</label>
          <input
            id="room-checkout"
            name="checkOut"
            type="date"
            value={form.checkOut}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="room-notes">Additional Notes</label>
        <textarea
          id="room-notes"
          name="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange}
          placeholder="Any stay preferences or questions for Anora Heritage"
        />
      </div>

      <p className="form-disclaimer">
        {siteConfig.enquiryDisclaimer} Submitting this form opens a WhatsApp
        enquiry to {siteConfig.whatsapp.display} and does not confirm or reserve
        a room.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <button type="submit" className="btn btn--whatsapp">
          <WhatsAppIcon size={16} />
          <span>Send Room Enquiry via WhatsApp</span>
        </button>
      </div>

      {submittedPreview && (
        <div className="form-disclaimer" role="status">
          <strong>Enquiry ready for WhatsApp:</strong> If WhatsApp did not open
          automatically,{' '}
          <a
            href={buildWhatsAppUrl(submittedPreview)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline', fontWeight: 600 }}
          >
            click here to open WhatsApp
          </a>{' '}
          or call us directly below.
        </div>
      )}

      <div>
        <p
          style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-wood-muted)',
            marginBottom: '0.5rem',
          }}
        >
          Or call Anora Heritage directly
        </p>
        <PhoneLinks />
      </div>
    </form>
  );
}
