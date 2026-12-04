import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import { FEATURED_CATEGORIES } from '../../constants';
import './FeactureCard.css';

const FeactureCard = () => {
  const {
    title,
    viewAll,
    items,
    scrollLeftLabel,
    scrollRightLabel,
    autoScrollSpeed,
    scrollStep,
    touchResumeDelay,
  } = FEATURED_CATEGORIES;

  const trackRef = useRef(null);
  const resumeTimer = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationId;

    const autoScroll = () => {
      if (!isPaused && track) {
        track.scrollLeft += autoScrollSpeed;

        // Loop back when reaching the end
        if (track.scrollLeft >= track.scrollWidth - track.clientWidth) {
          track.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(autoScroll);
    };

    animationId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused, autoScrollSpeed]);

  // Don't leave a pending timer behind when the component unmounts
  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  const pause = () => {
    clearTimeout(resumeTimer.current);
    setIsPaused(true);
  };

  const resume = (delay = 0) => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setIsPaused(false), delay);
  };

  // Mouse: pause while hovering. Touch: pause while the finger is down and for a
  // moment afterwards (swipe momentum) so auto-scroll never fights the user.
  // Pointer events are filtered to "mouse" because touch taps also fire emulated
  // mouse events, which would otherwise leave the carousel paused forever.
  const handlePointerEnter = (e) => e.pointerType === 'mouse' && pause();
  const handlePointerLeave = (e) => e.pointerType === 'mouse' && resume();

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction === 'left' ? -scrollStep : scrollStep,
      behavior: 'smooth',
    });
  };

  return (
    <section className="featured-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="featured-header d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
          <h2 className="featured-title">
            <span className="section-accent"></span> {title}
          </h2>
          <Link to={viewAll.to} className="featured-view-all">
            {viewAll.label} <FiArrowRight size={16} />
          </Link>
        </div>

        {/* Carousel */}
        <div className="featured-carousel">
          <button
            className="featured-arrow featured-arrow-left"
            onClick={() => scroll('left')}
            aria-label={scrollLeftLabel}
          >
            <FiChevronLeft size={22} />
          </button>

          <div
            className="featured-track"
            ref={trackRef}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onTouchStart={pause}
            onTouchEnd={() => resume(touchResumeDelay)}
            onTouchCancel={() => resume(touchResumeDelay)}
          >
            {items.map((cat) => (
              <Link to={cat.link} className="featured-card" key={cat.id}>
                <div className="featured-card-img">
                  <img src={cat.image} alt={cat.name} loading="lazy" decoding="async" />
                </div>
                <span className="featured-card-name">{cat.name}</span>
              </Link>
            ))}
          </div>

          <button
            className="featured-arrow featured-arrow-right"
            onClick={() => scroll('right')}
            aria-label={scrollRightLabel}
          >
            <FiChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeactureCard;
