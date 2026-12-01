import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppButton';
import './FloatingWhatsApp.css';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Enquire on WhatsApp"
    >
      <WhatsAppIcon size={18} />
      <span className="floating-wa__text">WhatsApp Us</span>
    </a>
  );
}
