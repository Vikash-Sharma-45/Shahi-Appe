import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { menuData } from '../data/menuData';
import MenuCard from './MenuCard';
import './Menu.css';

gsap.registerPlugin(ScrollTrigger);

export default function Menu() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(
        '.menu-header-reveal',
        { y: 60, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Staggered card reveal
      gsap.fromTo(
        '.menu-card-anim',
        { y: 80, opacity: 0, rotateX: 10 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.menu-grid',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-alt menu-section" id="menu" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="menu-header text-center menu-header-reveal">
          <span className="ribbon-banner">Our Menu</span>
          <h2>
            Freshly Made, <span style={{ color: 'var(--terracotta)' }}>Served Hot</span>
          </h2>
          <div className="dotted-divider">
            <span className="leaf-icon">🍃</span>
          </div>
          <p className="menu-subtitle">
            Every appe is made to order — crispy, golden, and piping hot. Choose your favourite!
          </p>
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {menuData.map((item) => (
            <div key={item.id} className="menu-card-anim">
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
