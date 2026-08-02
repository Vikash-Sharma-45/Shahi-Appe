import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 60, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section about-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-inner ornamental-frame">
          <div className="about-reveal">
            <span className="eyebrow">What is Appe?</span>
          </div>

          <h2 className="about-reveal">
            The South Indian Bite That's <br />
            <span style={{ color: 'var(--terracotta)' }}>Taking Over Lucknow</span>
          </h2>

          <div className="dotted-divider about-reveal">
            <span className="leaf-icon">🍃</span>
          </div>

          <p className="about-text about-reveal">
            <strong>Appe</strong> (also called <em>paniyaram</em>) are golden, crispy-on-the-outside, soft-on-the-inside
            balls made from fermented rice and lentil batter — a beloved South Indian street food that's been winning hearts
            for centuries. At Shahi Appe, we bring this humble snack to Lucknow with a royal touch.
          </p>

          <p className="about-text about-reveal">
            Every batch is freshly made, served piping hot with our house-special chutneys. Whether you're craving
            something light and healthy or a flavour-packed masala burst — we've got the perfect appe for you.
          </p>

          <div className="about-highlights about-reveal">
            <div className="about-highlight-card">
              <span className="about-highlight-icon">🔥</span>
              <h4>Served Hot</h4>
              <p>Fresh off the pan, every single plate</p>
            </div>
            <div className="about-highlight-card">
              <span className="about-highlight-icon">💪</span>
              <h4>Naturally Healthy</h4>
              <p>Fermented batter, minimal oil, no maida</p>
            </div>
            <div className="about-highlight-card">
              <span className="about-highlight-icon">😋</span>
              <h4>Irresistibly Delicious</h4>
              <p>5 unique flavours, each one a winner</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
