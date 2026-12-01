import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildContactMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { PageHero } from '../components/common/PageHero';
import { PhoneLinks } from '../components/common/PhoneLinks';
import { PolicyCallout } from '../components/common/PolicyCallout';
import { Reveal } from '../components/common/Reveal';
import { SectionHeader } from '../components/common/SectionHeader';
import { WhatsAppButton, WhatsAppIcon } from '../components/common/WhatsAppButton';
import './Pages.css';

const initialContact = {
  name: '',
  phone: '',
  subject: 'Room Enquiry',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState(initialContact);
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

    const message = buildContactMessage(form);
    setSubmittedPreview(message);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Contact"
        title="Direct Enquiries & Location"
        subtitle="Reach Anora Heritage directly by phone or WhatsApp for stays, events, and directions in Kottarakkara."
        mediaKey="homeHero"
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal className="contact-stack">
              <div className="contact-box">
                <span className="eyebrow">Phone &amp; WhatsApp</span>
                <h2 className="contact-box__title">Speak With Us Directly</h2>
                <p className="contact-box__text">{siteConfig.bookingPolicy}</p>
                <WhatsAppButton
                  label={`WhatsApp ${siteConfig.whatsapp.display}`}
                />
                <div style={{ marginTop: '0.5rem' }}>
                  <PhoneLinks stacked showLabels />
                </div>
              </div>

              <div className="contact-box">
                <span className="eyebrow">Property Location</span>
                <h2 className="contact-box__title">
                  {siteConfig.brandName}, {siteConfig.location}
                </h2>
                <p className="contact-box__text">
                  Use the map link below for the verified Anora Heritage
                  property location in Kottarakkara.
                </p>
                <p className="contact-box__text">
                  <strong>Nearby Landmark:</strong> {siteConfig.templeLandmark}.
                </p>
                {siteConfig.locationLinks.googleMapsEmbedUrl && (
                  <iframe
                    title="Anora Heritage Location Map"
                    src={siteConfig.locationLinks.googleMapsEmbedUrl}
                    className="contact-map-embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                )}
                <div>
                  <a
                    href={siteConfig.locationLinks.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    <MapPin size={15} aria-hidden="true" />
                    <span>View Anora Heritage on Google Maps</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <PolicyCallout
                icon="dining"
                title={siteConfig.diningPolicy.title}
                text={siteConfig.diningPolicy.statement}
              />
            </Reveal>

            <Reveal delay={1} className="editorial-card editorial-card--sand">
              <SectionHeader
                eyebrow="Send a Message"
                title="Quick WhatsApp Enquiry"
                lead="Write to us regarding stays, the open-air auditorium, or courtyard gatherings."
              />

              <form
                className="editorial-form"
                style={{ marginTop: '1.75rem' }}
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                  />
                  {errors.name && (
                    <span className="form-field__error">{errors.name}</span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-phone">Phone / WhatsApp Number *</label>
                  <input
                    id="contact-phone"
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

                <div className="form-field">
                  <label htmlFor="contact-subject">Enquiry Topic</label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                  >
                    <option value="Room Enquiry">Room Enquiry</option>
                    <option value="Open-Air Auditorium / Courtyard Event">
                      Open-Air Auditorium / Courtyard Event
                    </option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Preferred dates or questions for Anora Heritage"
                  />
                </div>

                <p className="form-disclaimer" style={{ backgroundColor: 'var(--color-ivory)' }}>
                  {siteConfig.enquiryDisclaimer}
                </p>

                <div>
                  <button type="submit" className="btn btn--whatsapp">
                    <WhatsAppIcon size={16} />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                </div>

                {submittedPreview && (
                  <div
                    className="form-disclaimer"
                    role="status"
                    style={{ backgroundColor: 'var(--color-ivory)' }}
                  >
                    <strong>Enquiry ready:</strong>{' '}
                    <a
                      href={buildWhatsAppUrl(submittedPreview)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'underline', fontWeight: 600 }}
                    >
                      Open WhatsApp chat
                    </a>{' '}
                    if it did not open automatically.
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
