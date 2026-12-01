import { PropertyImage } from './PropertyImage';
import './PageHero.css';

export function PageHero({ eyebrow, title, subtitle, mediaKey, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__grid">
          <div className="page-hero__content">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 className="page-hero__title">{title}</h1>
            {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
            {children}
          </div>
          {mediaKey && (
            <div className="page-hero__media">
              <PropertyImage mediaKey={mediaKey} loading="eager" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
