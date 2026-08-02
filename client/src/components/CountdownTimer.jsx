import React, { useState, useEffect, useRef } from 'react';
import './CountdownTimer.css';

// Target: 10 August 2026, 4:00 PM IST (UTC+5:30)
const TARGET_DATE = new Date('2026-08-10T10:30:00Z'); // 4 PM IST = 10:30 UTC

function getTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isOver: false,
  };
}

/* ---------- Single Digit Flip Card ---------- */
function FlipDigit({ value, label }) {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (value !== current) {
      setPrevious(current);
      setCurrent(value);
      if (!prefersReducedMotion.current) {
        setIsFlipping(true);
        const timer = setTimeout(() => setIsFlipping(false), 500);
        return () => clearTimeout(timer);
      }
    }
  }, [value, current]);

  const display = String(value).padStart(2, '0');
  const prevDisplay = String(previous).padStart(2, '0');

  return (
    <div className="countdown-unit">
      <div className={`flip-card ${isFlipping ? 'flipping' : ''}`}>
        {/* Top half */}
        <div className="flip-card-top">
          <span>{display}</span>
        </div>

        {/* Bottom half */}
        <div className="flip-card-bottom">
          <span>{prevDisplay}</span>
        </div>

        {/* Animated flap (top half flips down) */}
        <div className="flip-card-flap-top">
          <span>{prevDisplay}</span>
        </div>
        <div className="flip-card-flap-bottom">
          <span>{display}</span>
        </div>

        {/* Center line */}
        <div className="flip-card-line" />
      </div>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

/* ---------- CountdownTimer Component ---------- */
export default function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (time.isOver) {
    return (
      <div className="countdown-container countdown-live">
        <div className="countdown-live-pulse" />
        <span className="countdown-live-text">🎉 We're OPEN! Come visit us!</span>
      </div>
    );
  }

  return (
    <div className="countdown-container">
      <FlipDigit value={time.days} label="Days" />
      <span className="countdown-colon">:</span>
      <FlipDigit value={time.hours} label="Hours" />
      <span className="countdown-colon">:</span>
      <FlipDigit value={time.minutes} label="Min" />
      <span className="countdown-colon">:</span>
      <FlipDigit value={time.seconds} label="Sec" />
    </div>
  );
}
