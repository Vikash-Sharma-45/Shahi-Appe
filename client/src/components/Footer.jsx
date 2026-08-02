import React from 'react';
import { Phone, Mail, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-icon">☸</span>
              <div>
                <span className="footer-logo-shahi">Shahi</span>
                <span className="footer-logo-appe">Appe</span>
              </div>
            </div>
            <p className="footer-tagline script-text" style={{ fontSize: 'var(--text-2xl)', color: 'var(--terracotta-light)' }}>
              Tasty Bites, Happy Moments
            </p>
            <p className="footer-hindi hindi-tagline" style={{ color: 'var(--gold-light)' }}>
              स्वाद भी सेहत भी
            </p>

            {/* Medallion motif */}
            <div className="footer-medallion">
              <div className="medallion-circle" style={{ borderColor: 'var(--gold-light)', opacity: 0.3, width: 80, height: 80 }}>
                <span className="medallion-om" style={{ fontSize: '1.5rem' }}>☸</span>
                <span className="medallion-text" style={{ fontSize: '0.45rem' }}>South Indian Swaad</span>
              </div>
            </div>
          </div>

          {/* Contact Column */}
          <div className="footer-contact">
            <h4 className="footer-heading">Get In Touch</h4>

            <a href="tel:+918090525631" className="footer-contact-item">
              <div className="footer-contact-icon">
                <Phone size={18} />
              </div>
              <div>
                <span className="footer-contact-label">Call Us</span>
                <span className="footer-contact-value">8090525631</span>
              </div>
            </a>

            <a href="mailto:appewalalucknow@gmail.com" className="footer-contact-item">
              <div className="footer-contact-icon">
                <Mail size={18} />
              </div>
              <div>
                <span className="footer-contact-label">Email</span>
                <span className="footer-contact-value">appewalalucknow@gmail.com</span>
              </div>
            </a>
          </div>

          {/* Quick Links Column */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Quick Links</h4>
            <nav className="footer-nav">
              {['hero', 'about', 'menu', 'location'].map(id => (
                <button
                  key={id}
                  className="footer-nav-link"
                  onClick={() => {
                    const el = document.getElementById(id);
                    if (el) {
                      const top = el.getBoundingClientRect().top + window.scrollY - 72;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }
                  }}
                >
                  {id === 'hero' ? 'Home' : id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-support">
            <Heart size={14} style={{ color: 'var(--terracotta)', verticalAlign: 'middle' }} />
            {' '}Thank you for supporting local!
          </p>
          <p className="footer-copyright">
            © {new Date().getFullYear()} Shahi Appe. Made with love in Lucknow.
          </p>
        </div>
      </div>
    </footer>
  );
}
