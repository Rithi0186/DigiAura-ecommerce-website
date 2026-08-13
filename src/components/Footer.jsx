import { Link } from 'react-router-dom';
import digiauraLogo from '../assets/digi_clean.png';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <img src={digiauraLogo} alt="DigiAura logo" className="brand-logo" />
            <p>Made for growing businesses.</p>
            <p style={{marginTop: '10px', fontSize: '0.9rem', color: 'var(--color-surface)'}}>Get online. Get found. Get noticed.</p>
          </div>
          <div className="footer-links">
              <div className="footer-col">
                  <h4>Navigate</h4>
                  <ul>
                      <li><Link to="/testimonials">Testimonial</Link></li>
                      <li><Link to="/#services">Services</Link></li>
                      <li><Link to="/#about">About</Link></li>
                      <li><Link to="/#contact">Contact</Link></li>
                  </ul>
              </div>
              <div className="footer-col">
                  <h4>Connect</h4>
                  <ul>
                      <li><a href="https://www.instagram.com/madeby_digiaura.in/" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i> Instagram</a></li>
                      <li><a href="https://wa.me/919345839889" target="_blank" rel="noreferrer"><i className="fab fa-whatsapp"></i> WhatsApp</a></li>
                  </ul>
              </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} DigiAura.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
