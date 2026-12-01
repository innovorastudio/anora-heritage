import { Link } from 'react-router-dom';
import { getMediaItem } from '../../data/media';
import { siteConfig } from '../../data/siteConfig';
import { PhoneLinks } from '../common/PhoneLinks';
import { WhatsAppButton } from '../common/WhatsAppButton';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const logo = getMediaItem('brandLogo');

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            {logo.src ? (
              <Link
                to="/"
                className="footer__logo-plate"
                aria-label={`${siteConfig.brandName} — Home`}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="footer__logo"
                />
              </Link>
            ) : (
              <h2 className="footer__brand">{siteConfig.brandName}</h2>
            )}
            <p className="footer__desc">{siteConfig.description}</p>
          </div>

          <div>
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              <li>
                <Link to="/" className="footer__link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/heritage" className="footer__link">
                  Our Heritage
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="footer__link">
                  Rooms &amp; Suites
                </Link>
              </li>
              <li>
                <Link to="/events" className="footer__link">
                  Events &amp; Gatherings
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="footer__link">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer__link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Guest Notes</h3>
            <p className="footer__note">
              {siteConfig.location} • {siteConfig.templeLandmark}.
            </p>
            <p className="footer__note">{siteConfig.diningPolicy.statement}</p>
          </div>

          <div>
            <h3 className="footer__heading">Direct Enquiries</h3>
            <PhoneLinks stacked showLabels />
            <div style={{ marginTop: '1.15rem' }}>
              <WhatsAppButton
                label="Chat on WhatsApp"
                variant="gold"
                size="sm"
              />
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {currentYear} {siteConfig.brandName}, {siteConfig.location}.
          </span>
          <span>{siteConfig.enquiryDisclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
