import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import '../styles/navbar.css';

const routes = [
  { to: '/', label: 'Home' },
  { to: '/resume', label: 'Resume' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 12);
    handler();
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    // Prevent body scroll when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="logo" role="button" tabIndex={0} onClick={() => navigate('/')}>
        <span>Portfolio</span>
      </div>
      <button 
        className="mobile-menu-toggle" 
        aria-label="Toggle menu"
        onClick={toggleMobileMenu}
        aria-expanded={isMobileMenuOpen}
      >
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>
      <ul className={isMobileMenuOpen ? 'mobile-open' : ''}>
        {routes.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} className={pathname === to ? 'active' : undefined}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
      {isMobileMenuOpen && <div className="mobile-menu-overlay" onClick={toggleMobileMenu} />}
    </nav>
  );
};

export default Navbar;


