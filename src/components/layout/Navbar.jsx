import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { getMediaItem } from '../../data/media';
import { siteConfig } from '../../data/siteConfig';
import { PhoneLinks } from '../common/PhoneLinks';
import { WhatsAppButton } from '../common/WhatsAppButton';
import './Navbar.css';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/heritage', label: 'Our Heritage' },
  { to: '/rooms', label: 'Rooms & Suites' },
  { to: '/events', label: 'Events & Gatherings' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [openPathname, setOpenPathname] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const logo = getMediaItem('brandLogo');
  const menuOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    setOpenPathname((prev) => (prev === pathname ? null : pathname));
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`.trim()}>
        <div className="container navbar__inner">
          <NavLink
            to="/"
            className="navbar__brand"
            aria-label={`${siteConfig.brandName} — Home`}
          >
            {logo.src ? (
              <img
                src={logo.src}
                alt={logo.alt}
                className="navbar__logo"
              />
            ) : (
              <span>{siteConfig.brandName}</span>
            )}
          </NavLink>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `navbar__link ${isActive ? 'active' : ''}`.trim()
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <WhatsAppButton
              label="WhatsApp Enquiry"
              variant="whatsapp"
              size="sm"
            />
          </div>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={toggleMenu}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div
        className={`navbar__drawer ${menuOpen ? 'is-open' : ''}`.trim()}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="navbar__drawer-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `navbar__drawer-link ${isActive ? 'active' : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__drawer-footer">
          <WhatsAppButton label="Enquire on WhatsApp" />
          <PhoneLinks stacked showLabels />
        </div>
      </div>
    </>
  );
}
