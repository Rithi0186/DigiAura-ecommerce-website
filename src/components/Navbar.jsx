import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import digiauraLogo from '../assets/digi_clean.png';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo-container">
          <img src={digiauraLogo} alt="DigiAura logo" className="brand-logo" />
          <span className="logo-descriptor">Made for growing businesses.</span>
        </Link>
        <ul className={`nav-links ${menuActive ? 'active' : ''}`}>
          <li>
            <Link to="/" onClick={() => setMenuActive(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/testimonials" onClick={() => setMenuActive(false)}>
              Testimonial
            </Link>
          </li>
          <li>
            {isHomePage ? (
              <a href="#services" onClick={() => setMenuActive(false)}>Services</a>
            ) : (
              <Link to="/#services" onClick={() => setMenuActive(false)}>Services</Link>
            )}
          </li>
          <li>
            {isHomePage ? (
              <a href="#about" onClick={() => setMenuActive(false)}>About</a>
            ) : (
              <Link to="/#about" onClick={() => setMenuActive(false)}>About</Link>
            )}
          </li>
          <li>
            {isHomePage ? (
              <a href="#contact" onClick={() => setMenuActive(false)}>Contact</a>
            ) : (
              <Link to="/#contact" onClick={() => setMenuActive(false)}>Contact</Link>
            )}
          </li>
          <li>
            {isHomePage ? (
              <a href="#contact" className="btn btn-primary" onClick={() => setMenuActive(false)}>
                Start a project &rarr;
              </a>
            ) : (
              <Link to="/#contact" className="btn btn-primary" onClick={() => setMenuActive(false)}>
                Start a project &rarr;
              </Link>
            )}
          </li>
        </ul>
        <div className="hamburger" onClick={() => setMenuActive(!menuActive)}>
          <i className={`fas ${menuActive ? 'fa-times' : 'fa-bars'}`}></i>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
