import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function WhatsAppButton({
  message,
  label = 'Enquire on WhatsApp',
  variant = 'whatsapp',
  size = 'md',
  className = '',
}) {
  const href = buildWhatsAppUrl(message || buildGeneralEnquiryMessage());
  const variantClass = `btn--${variant}`;
  const sizeClass = size === 'sm' ? 'btn--sm' : '';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variantClass} ${sizeClass} ${className}`.trim()}
    >
      <WhatsAppIcon size={16} />
      <span>{label}</span>
    </a>
  );
}

export { WhatsAppIcon };
