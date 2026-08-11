import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, Leaf, Award, Heart, Clock, Flame, Star } from 'lucide-react';
import './AboutUsPage.css';

gsap.registerPlugin(ScrollTrigger);

const DISH_TIMELINE = [
  {
    year: '1000+ Years',
    title: 'Ancient Roots',
    desc: 'Appe (Paniyaram) originated in Tamil Nadu and Kerala, crafted by temple priests as an offering to the gods. Its round shape symbolised completeness and divine energy.',
    icon: '🏛️',
  },
  {
    year: 'Medieval Era',
    title: 'Chettinad Refinement',
    desc: 'The Chettinad community elevated appe into a culinary art — using fermented rice-lentil batter, infusing bold spices like mustard seeds, ginger and green chillies.',
    icon: '🌶️',
  },
  {
    year: '19th Century',
    title: 'Street Food Revolution',
    desc: 'Appe moved from temple kitchens to bustling street carts across South India, becoming the beloved morning snack of millions — nutritious, affordable, and irresistible.',
    icon: '🛺',
  },
  {
    year: '2024',
    title: 'Arrives in Lucknow',
    desc: "Shahi Appe brings this centuries-old South Indian treasure to the heart of Uttar Pradesh — giving Lucknow's food lovers a new obsession with a royal twist.",
    icon: '☸️',
  },
];

const CHEF_VALUES = [
  { icon: <Leaf size={22} />, label: 'Fresh Every Day', desc: 'Batter prepared fresh each morning — never frozen, never stored overnight' },
  { icon: <Award size={22} />, label: 'Authentic Recipe', desc: 'Traditional South Indian methods passed down through generations' },
  { icon: <Heart size={22} />, label: 'Cooked with Love', desc: 'Every plate is made with the same care as cooking for family' },
  { icon: <Clock size={22} />, label: 'Slow Fermentation', desc: '12–14 hours of natural fermentation for maximum flavour and nutrition' },
];

export default function AboutUsPage({ onNavigateHome }) {
  const heroRef = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        '.au-hero-content > *',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
      );

      // Reveal on scroll
      gsap.utils.toArray('.au-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Timeline items stagger
      gsap.utils.toArray('.au-timeline-item').forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -60 : 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Chef values cards
      gsap.fromTo(
        '.au-value-card',
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.au-values-grid',
            start: 'top 85%',
          },
        }
      );

      // Chef image parallax
      gsap.to('.au-chef-img-wrap', {
        y: -40,
        scrollTrigger: {
          trigger: '.au-chef-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="about-us-page" ref={pageRef}>
      {/* ── Hero Banner ─────────────────────────────── */}
      <section className="au-hero" ref={heroRef}>
        <div className="au-hero-bg" />
        <div className="au-hero-overlay" />

        {/* Floating decorations */}
        <div className="au-hero-decorations">
          <span className="au-deco au-deco-1">☸</span>
          <span className="au-deco au-deco-2">🍃</span>
          <span className="au-deco au-deco-3">✦</span>
          <span className="au-deco au-deco-4">🍃</span>
          <span className="au-deco au-deco-5">✦</span>
        </div>

        <div className="container au-hero-content">
          <button className="au-back-btn" onClick={onNavigateHome} aria-label="Go back to home">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </button>

          <span className="eyebrow">Our Story</span>
          <h1 className="au-hero-title">
            The Soul Behind
            <br />
            <span className="au-hero-accent">Shahi Appe</span>
          </h1>
          <p className="au-hero-subtitle">
            A centuries-old South Indian tradition, reimagined with royal Lucknowi warmth
          </p>

          <div className="au-hero-divider">
            <span className="dotted-divider">
              <span className="leaf-icon">🍃</span>
            </span>
          </div>

          {/* Stats strip */}
          <div className="au-hero-stats">
            <div className="au-stat">
              <span className="au-stat-num">5+</span>
              <span className="au-stat-label">Unique Flavours</span>
            </div>
            <div className="au-stat-divider" />
            <div className="au-stat">
              <span className="au-stat-num">1000</span>
              <span className="au-stat-label">Years of Heritage</span>
            </div>
            <div className="au-stat-divider" />
            <div className="au-stat">
              <span className="au-stat-num">100%</span>
              <span className="au-stat-label">Freshly Made</span>
            </div>
            <div className="au-stat-divider" />
            <div className="au-stat">
              <span className="au-stat-num">0</span>
              <span className="au-stat-label">Preservatives</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Dish Story ──────────────────────────────── */}
      <section className="section au-dish-section">
        <div className="container">
          <div className="au-dish-intro au-reveal">
            <span className="eyebrow">The Dish</span>
            <h2>What is <span style={{ color: 'var(--terracotta)' }}>Appe?</span></h2>
            <p className="au-lead-text">
              Known by many names — <em>Paniyaram, Kuzhi Paniyaram, Paddu, Guliyappa</em> — appe is one of South India's
              most beloved breakfast bites. These small, pillow-soft spheres are made from naturally fermented rice
              and lentil batter cooked in a special moulded pan, giving them their signature crispy exterior and
              cloud-like interior.
            </p>
          </div>

          {/* Dish image + info side-by-side */}
          <div className="au-dish-feature">
            <div className="au-dish-img-wrap au-reveal">
              <img
                src="/appe-story.png"
                alt="Traditional appe (paniyaram) served on a banana leaf with chutneys"
                className="au-dish-img"
              />
              <div className="au-dish-img-badge">
                <Flame size={18} />
                <span>Served Fresh &amp; Hot</span>
              </div>
            </div>

            <div className="au-dish-details">
              <div className="au-reveal">
                <h3>Why Appe is Special</h3>
                <p>
                  Unlike most street foods, appe is naturally healthy. The fermentation process breaks down complex
                  carbohydrates, making it easier to digest and increasing the bioavailability of nutrients. No maida,
                  no artificial additives — just pure, wholesome goodness.
                </p>
              </div>

              <div className="au-dish-traits au-reveal">
                {[
                  { icon: '🌾', label: 'Fermented Batter', sub: 'Rice + urad dal, 12 hrs slow ferment' },
                  { icon: '💧', label: 'Minimal Oil', sub: 'Just a thin coat — not deep fried' },
                  { icon: '🌱', label: '100% Vegetarian', sub: 'Pure veg, no animal fat used' },
                  { icon: '🔥', label: 'Cooked to Order', sub: 'Fresh off the pan, every single plate' },
                ].map((t) => (
                  <div className="au-trait" key={t.label}>
                    <span className="au-trait-icon">{t.icon}</span>
                    <div>
                      <strong>{t.label}</strong>
                      <span>{t.sub}</span>
                    </div>
                  </div>
                ))}
              </div>

              <blockquote className="au-dish-quote au-reveal">
                "Appe is not just food — it is a morning ritual, a warm hug in every bite, a story of patience and
                craft that has nourished South Indian families for over a thousand years."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ── Heritage Timeline ──────────────────────── */}
      <section className="section section-alt au-timeline-section">
        <div className="container">
          <div className="au-reveal" style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }}>
            <span className="eyebrow">A Thousand-Year Journey</span>
            <h2>The Heritage of <span style={{ color: 'var(--terracotta)' }}>Appe</span></h2>
            <p style={{ maxWidth: 560, margin: '0 auto' }}>
              From sacred temple offerings to Lucknow's most exciting new food destination — the journey of appe
              is one of tradition, flavour, and love.
            </p>
          </div>

          <div className="au-timeline">
            <div className="au-timeline-line" />
            {DISH_TIMELINE.map((item, i) => (
              <div
                key={item.year}
                className={`au-timeline-item ${i % 2 === 0 ? 'au-timeline-left' : 'au-timeline-right'}`}
              >
                <div className="au-timeline-card">
                  <span className="au-timeline-icon">{item.icon}</span>
                  <span className="au-timeline-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
                <div className="au-timeline-dot">
                  <Star size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chef Section ────────────────────────────── */}
      <section className="section au-chef-section">
        <div className="container">
          <div className="au-chef-layout">
            {/* Chef image */}
            <div className="au-chef-img-wrap au-reveal">
              <div className="au-chef-img-frame">
                <img
                  src="/chef-portrait.png"
                  alt="Chef Vikash — Founder of Shahi Appe"
                  className="au-chef-img"
                />
              </div>
              <div className="au-chef-img-caption">
                <span className="au-chef-name">Chef Vikash</span>
                <span className="au-chef-role">Founder & Head Chef, Shahi Appe</span>
              </div>
            </div>

            {/* Chef story */}
            <div className="au-chef-story">
              <div className="au-reveal">
                <span className="eyebrow">The Chef</span>
                <h2>
                  A Passion Born in a
                  <br />
                  <span style={{ color: 'var(--terracotta)' }}>South Indian Kitchen</span>
                </h2>
              </div>

              <div className="au-reveal">
                <p>
                  Growing up with relatives from Tamil Nadu, Chef Vikash fell in love with the sizzle of appe on
                  a hot iron pan. The earthy aroma of fermented batter, the gentle pop of mustard seeds in hot oil,
                  the perfect golden crust — these sensory memories became the foundation of a lifelong passion.
                </p>
                <p>
                  After years of quietly perfecting the craft — experimenting with batter ratios, fermentation
                  timings, and unique Lucknowi flavour infusions — Vikash decided it was time to share this love
                  with his city. <strong>Shahi Appe</strong> was born not from a business plan, but from a
                  heartfelt desire to bring something genuinely different to Lucknow's bustling street food scene.
                </p>
                <p>
                  "People deserve food that's both delicious <em>and</em> good for them," Vikash says. "Appe is
                  that rare food — naturally light, nutritious, freshly made, and absolutely bursting with flavour.
                  I want everyone in Lucknow to experience that joy."
                </p>
              </div>

              {/* Signature */}
              <div className="au-chef-signature au-reveal">
                <span className="script-text" style={{ fontSize: 'var(--text-3xl)', color: 'var(--terracotta)' }}>
                  Chef Vikash
                </span>
                <span className="au-chef-sig-title">Founder, Shahi Appe</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Chef Values ─────────────────────────────── */}
      <section className="section section-alt au-values-section">
        <div className="container">
          <div className="au-reveal" style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <span className="eyebrow">Our Promise</span>
            <h2>The Shahi <span style={{ color: 'var(--terracotta)' }}>Commitment</span></h2>
            <p style={{ maxWidth: 520, margin: '0 auto' }}>
              Every plate we serve carries the weight of our promise — to be honest, fresh, and full of heart.
            </p>
          </div>

          <div className="au-values-grid">
            {CHEF_VALUES.map((v) => (
              <div className="au-value-card ornamental-frame" key={v.label}>
                <div className="au-value-icon">{v.icon}</div>
                <h4>{v.label}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────── */}
      <section className="au-cta-section">
        <div className="au-cta-bg" />
        <div className="container au-cta-content au-reveal">
          <span className="script-text" style={{ fontSize: 'var(--text-4xl)', color: 'var(--gold-shimmer)' }}>
            Come taste the story
          </span>
          <h2 style={{ color: 'var(--cream)', marginBottom: 'var(--space-4)' }}>
            Find Us at AKTU Chauraha, Lucknow
          </h2>
          <p style={{ color: 'rgba(251,241,221,0.75)', marginBottom: 'var(--space-8)', maxWidth: 480, margin: '0 auto var(--space-8)' }}>
            Join us every evening for freshly made appe, warm chutneys, and stories worth sharing.
          </p>
          <div className="au-cta-btns">
            <button className="btn btn-primary" onClick={onNavigateHome}>
              🏠 Back to Home
            </button>
            <a
              href="https://maps.app.goo.gl/example"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              🗺️ Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
