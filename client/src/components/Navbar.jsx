import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
];

// Page-level links (not scroll-to sections)
const PAGE_LINKS = [
  { page: 'about-us', label: 'Our Story' },
];

export default function Navbar({ currentPage = 'home', onNavigateTo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const navbarRef = useRef(null);

  // Smooth scroll to section
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 72; // navbar height
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map(l => l.id);
    const observers = [];

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  // Scroll-based background change
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${isOpen ? 'navbar-open' : ''}`}
      ref={navbarRef}
    >
      <div className="container nav-container">
        {/* Logo */}
        <button className="nav-logo" onClick={() => scrollTo('hero')} aria-label="Go to top">
          <span className="nav-logo-icon">☸</span>
          <div className="nav-logo-text">
            <span className="nav-logo-shahi">Shahi</span>
            <span className="nav-logo-appe">Appe</span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
          {NAV_LINKS.map(link => (
            <button
              key={link.id}
              className={`nav-link ${currentPage === 'home' && activeSection === link.id ? 'active' : ''}`}
              onClick={() => {
                if (currentPage !== 'home') {
                  onNavigateTo?.('home');
                  // slight delay so the page mounts before scrolling
                  setTimeout(() => scrollTo(link.id), 150);
                } else {
                  scrollTo(link.id);
                }
              }}
            >
              {link.label}
              {currentPage === 'home' && activeSection === link.id && <span className="nav-active-dot" />}
            </button>
          ))}

          {/* Page-level links */}
          {PAGE_LINKS.map(link => (
            <button
              key={link.page}
              className={`nav-link nav-link-page ${currentPage === link.page ? 'active' : ''}`}
              onClick={() => { onNavigateTo?.(link.page); setIsOpen(false); }}
            >
              {link.label}
              {currentPage === link.page && <span className="nav-active-dot" />}
            </button>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {isOpen && <div className="nav-overlay" onClick={() => setIsOpen(false)} />}
    </header>
  );
}
