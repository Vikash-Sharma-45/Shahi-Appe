import React, { useEffect, useRef, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CountdownTimer from './CountdownTimer';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

// Lazy load the 3D scene
const AppeScene = lazy(() => import('../three/AppeScene'));

export default function Hero() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const parallaxBgRef = useRef(null);
  const medallion1Ref = useRef(null);
  const medallion2Ref = useRef(null);
  const leafsRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero content entrance
      const contentElements = contentRef.current?.children;
      if (contentElements) {
        gsap.fromTo(
          contentElements,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.5 }
        );
      }

      // Parallax layers on scroll
      if (parallaxBgRef.current) {
        gsap.to(parallaxBgRef.current, {
          y: 150,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      if (medallion1Ref.current) {
        gsap.to(medallion1Ref.current, {
          y: 80,
          rotate: 15,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }

      if (medallion2Ref.current) {
        gsap.to(medallion2Ref.current, {
          y: 50,
          rotate: -10,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 2,
          },
        });
      }

      if (leafsRef.current) {
        gsap.to(leafsRef.current, {
          y: 120,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero" ref={heroRef}>
      {/* Parallax Background Layer */}
      <div className="hero-bg" ref={parallaxBgRef} />

      {/* Floating decorative elements */}
      <div className="hero-parallax-elements">
        {/* Medallion 1 */}
        <div className="hero-medallion hero-medallion-1" ref={medallion1Ref}>
          <div className="medallion-circle">
            <span className="medallion-om">☸</span>
            <span className="medallion-text">SHAHI APPE</span>
          </div>
        </div>

        {/* Medallion 2 */}
        <div className="hero-medallion hero-medallion-2" ref={medallion2Ref}>
          <div className="medallion-circle">
            <span className="medallion-om">☸</span>
            <span className="medallion-text">South Indian Swaad</span>
          </div>
        </div>

        {/* Floating leaf/steam elements */}
        <div className="hero-floating-elements" ref={leafsRef}>
          <span className="floating-el el-1">🍃</span>
          <span className="floating-el el-2">✦</span>
          <span className="floating-el el-3">🍃</span>
          <span className="floating-el el-4">〰️</span>
          <span className="floating-el el-5">✦</span>
        </div>
      </div>

      {/* Content */}
      <div className="container hero-container">
        <div className="hero-content" ref={contentRef}>
          <div className="hero-eyebrow">
            <span className="ribbon-banner">Grand Opening</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-shahi">Shahi</span>
            <span className="hero-title-appe">Appe</span>
          </h1>

          <p className="hero-script-tagline script-text">Tasty Bites, Happy Moments</p>
          <p className="hindi-tagline">स्वाद भी सेहत भी</p>

          <div className="hero-opening-info">
            <span className="hero-date">Opening 10 August, 4 PM onwards</span>
            <span className="hero-location-brief">📍 AKTU Chauraha, Lucknow</span>
          </div>

          <div className="hero-countdown-wrap">
            <CountdownTimer />
          </div>

          <div className="hero-cta-group">
            <button className="btn btn-primary" onClick={() => scrollToSection('location')}>
              🗺️ Get Directions
            </button>
            <button className="btn btn-outline-light" onClick={() => scrollToSection('menu')}>
              📋 View Menu
            </button>
          </div>
        </div>

        {/* 3D Appe Visual */}
        <div className="hero-3d-wrap">
          <Suspense fallback={
            <div className="hero-3d-fallback">
              <span>🟤</span>
            </div>
          }>
            <AppeScene />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
