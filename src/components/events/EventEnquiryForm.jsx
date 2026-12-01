import { useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { buildEventEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { PhoneLinks } from '../common/PhoneLinks';
import { WhatsAppIcon } from '../common/WhatsAppButton';

const initialForm = {
  name: '',
  phone: '',
  eventType: '',
  venuePreference: 'Open-Air Auditorium',
  eventDate: '',
  notes: '',
};

export function EventEnquiryForm() {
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

    const message = buildEventEnquiryMessage(form);
    setSubmittedPreview(message);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="editorial-form" onSubmit={handleSubmit} noValidate>
      <div className="editorial-form__row">
        <div className="form-field">
          <label htmlFor="event-name">Your Name *</label>
          <input
            id="event-name"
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
          <label htmlFor="event-phone">Phone / WhatsApp Number *</label>
          <input
            id="event-phone"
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
          <label htmlFor="event-venue">Space of Interest</label>
          <select
            id="event-venue"
            name="venuePreference"
            value={form.venuePreference}
            onChange={handleChange}
          >
            <option value="Open-Air Auditorium">Open-Air Auditorium</option>
            <option value="Traditional Courtyard">Traditional Courtyard</option>
            <option value="Both Open-Air Auditorium & Courtyard">
              Both Open-Air Auditorium &amp; Courtyard
            </option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="event-date">Preferred Date</label>
          <input
            id="event-date"
            name="eventDate"
            type="date"
            value={form.eventDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="event-type">Nature of Event or Gathering</label>
        <input
          id="event-type"
          name="eventType"
          type="text"
          value={form.eventType}
          onChange={handleChange}
          placeholder="e.g. Family celebration, cultural gathering, ceremony"
        />
      </div>

      <div className="form-field">
        <label htmlFor="event-notes">Additional Notes</label>
        <textarea
          id="event-notes"
          name="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange}
          placeholder="Share any timing preferences or questions"
        />
      </div>

      <p className="form-disclaimer">
        {siteConfig.enquiryDisclaimer} Please note that food is not prepared or
        served at the property; guests and hosts arrange their own food from
        outside.
      </p>

      <div>
        <button type="submit" className="btn btn--whatsapp">
          <WhatsAppIcon size={16} />
          <span>Send Event Enquiry via WhatsApp</span>
        </button>
      </div>

      {submittedPreview && (
        <div className="form-disclaimer" role="status">
          <strong>Enquiry ready for WhatsApp:</strong>{' '}
          <a
            href={buildWhatsAppUrl(submittedPreview)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline', fontWeight: 600 }}
          >
            Click here to open WhatsApp
          </a>{' '}
          if it did not launch automatically.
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
