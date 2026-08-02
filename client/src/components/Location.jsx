import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Navigation } from 'lucide-react';
import './Location.css';

gsap.registerPlugin(ScrollTrigger);

export default function Location() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.location-reveal',
        { y: 60, opacity: 0, rotateX: 6 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section location-section" id="location" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="text-center location-reveal" style={{ marginBottom: 'var(--space-12)' }}>
          <span className="ribbon-banner">Find Us</span>
          <h2>
            Visit Our <span style={{ color: 'var(--terracotta)' }}>First Outlet</span>
          </h2>
          <div className="dotted-divider">
            <span className="leaf-icon">🍃</span>
          </div>
        </div>

        <div className="location-grid">
          {/* Info */}
          <div className="location-info location-reveal">
            {/* Address */}
            <div className="location-detail-card">
              <div className="location-detail-icon">
                <MapPin size={24} />
              </div>
              <div>
                <h4>Our Address</h4>
                <p className="location-address">
                  AKTU Chauraha, Jankipuram Extension,<br />
                  Lucknow, Uttar Pradesh
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="location-detail-card">
              <div className="location-detail-icon">
                <Clock size={24} />
              </div>
              <div>
                <h4>Opening Hours</h4>
                <p>
                  <strong>Grand Opening:</strong> 10 August 2026<br />
                  <strong>Timings:</strong> 4:00 PM – 10:00 PM<br />
                  <strong>Open:</strong> All days of the week
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://www.google.com/maps/search/AKTU+Chauraha+Jankipuram+Extension+Lucknow"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary location-cta"
            >
              <Navigation size={18} />
              Get Directions on Google Maps
            </a>
          </div>

          {/* Map */}
          <div className="location-map-wrap location-reveal">
            <iframe
              title="Shahi Appe Location — AKTU Chauraha, Jankipuram Extension, Lucknow"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.5!2d80.94!3d26.92!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU1JzEyLjAiTiA4MMKwNTYnMjQuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
