import { Phone } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import './PhoneLinks.css';

export function PhoneLinks({ stacked = false, showLabels = false, className = '' }) {
  return (
    <ul
      className={`phone-links ${stacked ? 'phone-links--stacked' : ''} ${className}`.trim()}
    >
      {siteConfig.phones.map((item) => (
        <li key={item.id}>
          {showLabels && <span className="phone-links__meta">{item.label}</span>}
          <a href={`tel:${item.tel}`} className="phone-links__link">
            <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{item.display}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
