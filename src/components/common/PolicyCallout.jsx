import { MapPin, UtensilsCrossed } from 'lucide-react';
import './PolicyCallout.css';

export function PolicyCallout({
  icon = 'dining',
  title,
  text,
  extra,
  surface = false,
  className = '',
}) {
  const Icon = icon === 'temple' ? MapPin : UtensilsCrossed;

  return (
    <aside
      className={`policy-callout ${
        surface ? 'policy-callout--surface' : ''
      } ${className}`.trim()}
    >
      <Icon size={20} strokeWidth={1.65} className="policy-callout__icon" aria-hidden="true" />
      <div>
        <h3 className="policy-callout__title">{title}</h3>
        <p className="policy-callout__text">{text}</p>
        {extra && <p className="policy-callout__extra">{extra}</p>}
      </div>
    </aside>
  );
}
