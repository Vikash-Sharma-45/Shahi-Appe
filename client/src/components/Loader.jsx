import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Loader.css';

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const circleContainerRef = useRef(null);
  const circleFrontRef = useRef(null);
  const circleBackRef = useRef(null);
  const shimmerRef = useRef(null);

  useEffect(() => {
    const hasSeenLoader = sessionStorage.getItem('shahiAppeLoaderV2');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hasSeenLoader || prefersReducedMotion) {
      gsap.to(loaderRef.current, {
        opacity: 0,
        duration: 0.2,
        onComplete: onComplete
      });
      return;
    }

    sessionStorage.setItem('shahiAppeLoaderV2', 'true');

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          scale: 0.95,
          duration: 0.4,
          ease: 'power2.inOut',
          onComplete: onComplete
        });
      }
    });

    // 1. Circle scales up
    tl.fromTo(circleContainerRef.current,
      { scale: 0 },
      { scale: 1, duration: 0.5, ease: 'back.out(1.5)' }
    )
    // 2. Shimmer sweep
    .fromTo(shimmerRef.current,
      { x: '-100%' },
      { x: '100%', duration: 0.4, ease: 'power1.inOut' }
    )
    // 3. Flip to reveal logo
    .to(circleContainerRef.current, {
      rotationY: 180,
      duration: 0.5,
      ease: 'power2.inOut'
    }, "+=0.2")
    // hold slightly
    .to({}, { duration: 0.4 });

  }, [onComplete]);

  return (
    <div className="site-loader" ref={loaderRef}>
      <div className="loader-circle-container" ref={circleContainerRef}>
        <div className="loader-circle-face loader-front" ref={circleFrontRef}>
          <div className="shimmer-sweep" ref={shimmerRef} />
        </div>
        <div className="loader-circle-face loader-back" ref={circleBackRef}>
          <div className="medallion-circle" style={{ width: 120, height: 120, borderColor: 'var(--cream)' }}>
            <span className="medallion-om" style={{ color: 'var(--cream)', fontSize: '2.5rem' }}>☸</span>
            <div style={{ textAlign: 'center', lineHeight: 1, marginTop: '4px' }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--gold-shimmer)' }}>Shahi</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--cream)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Appe</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
