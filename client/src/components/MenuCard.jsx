import React, { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';
import './MenuCard.css';

export default function MenuCard({ item }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = cardRef.current;

    if (!prefersReducedMotion && el) {
      VanillaTilt.init(el, {
        max: 8,
        speed: 400,
        glare: true,
        'max-glare': 0.15,
        perspective: 800,
        scale: 1.02,
      });
    }

    return () => {
      if (el && el.vanillaTilt) {
        el.vanillaTilt.destroy();
      }
    };
  }, []);

  return (
    <div className="menu-card" ref={cardRef}>
      {/* Tag badge */}
      {item.tag && (
        <span className={`menu-card-tag tag-${item.tag.toLowerCase().replace(/\s/g, '-')}`}>
          {item.tag}
        </span>
      )}

      {/* Image area */}
      <div className="menu-card-image">
        {item.image ? (
          <img src={item.image} alt={item.name} className="menu-card-real-image" />
        ) : (
          <>
            <div className="menu-card-image-gradient" />
            <span className="menu-card-emoji">{item.emoji}</span>
          </>
        )}
      </div>

      {/* Content */}
      <div className="menu-card-content">
        <h3 className="menu-card-name">{item.name}</h3>
        <p className="menu-card-description">{item.description}</p>

        {/* Pricing */}
        <div className="menu-card-pricing">
          {item.priceHalf && (
            <div className="price-group">
              <span className="price-label">Half</span>
              <span className="price-value">{item.priceHalf}</span>
            </div>
          )}
          <div className="price-group price-group-full">
            <span className="price-label">{item.priceHalf ? 'Full' : 'Price'}</span>
            <span className="price-value price-value-primary">{item.priceFull}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
