import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-section">
          <h3 className="footer-title">Sri Veranjaneya Engineering Works</h3>
          <p className="footer-text">
            Your Trusted Partner for Road Safety, Traffic Management & Government Tender Solutions.
          </p>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/tenders">Tenders</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Contact Info</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>Auto Complex, Shivamogga, Karnataka</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <span>+91 80883 95445<br/>+91 98867 31687</span>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <span>veranjaneyaenterprises@vesafetytech.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Sri Veranjaneya Engineering Works. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
