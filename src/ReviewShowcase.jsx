import React, { useRef, useState } from 'react';
import './review-showcase.css';

function Stars({ rating }) {
  return <div className="review-carousel-stars" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: rating }, (_, index) => <svg key={index} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z" fill="currentColor" /></svg>)}
  </div>;
}

const initials = name => name.split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('');

export default function ReviewShowcase({ reviews = [] }) {
  const [active, setActive] = useState(0);
  const touchStart = useRef(null);
  const count = reviews.length;
  const index = active < count ? active : 0;
  const review = reviews[index];

  if (!review) return null;

  const select = next => setActive((next + count) % count);
  const onKeyDown = event => {
    const actions = {
      ArrowLeft: () => select(index - 1),
      ArrowRight: () => select(index + 1),
      Home: () => select(0),
      End: () => select(count - 1),
    };
    if (!actions[event.key]) return;
    event.preventDefault();
    actions[event.key]();
  };
  const onTouchStart = event => {
    if (event.touches.length !== 1) { touchStart.current = null; return; }
    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };
  const onTouchEnd = event => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    // A vertical gesture keeps its normal page scroll; only deliberate horizontal swipes change reviews.
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) select(index + (dx < 0 ? 1 : -1));
  };

  return <div className="review-showcase" role="region" aria-roledescription="carousel" aria-label="Client reviews" tabIndex={0} onKeyDown={onKeyDown}>
    <div className="review-carousel-surface" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onTouchCancel={() => { touchStart.current = null; }}>
      <div className="review-carousel-top"><span>IN THEIR WORDS</span><span className="review-carousel-count" aria-hidden="true">{index + 1} <span>/ {count}</span></span></div>
      <div className="review-carousel-live" aria-live="polite" aria-atomic="true">
        {/* Invisible copies reserve the tallest quote's natural height at every width. */}
        {reviews.map(item => <div key={item.author} className="review-carousel-content review-carousel-measure" aria-hidden="true" inert>
          <Stars rating={item.rating} />
          <blockquote>{item.quote}</blockquote>
          <div className="review-carousel-byline"><span className="review-carousel-avatar">{initials(item.author)}</span><div><h2>{item.author}</h2><p>{item.source}</p></div></div>
        </div>)}
        <article className="review-carousel-content" key={index} role="group" aria-roledescription="slide" aria-label={`Review ${index + 1} of ${count}`}>
          <Stars rating={review.rating} />
          <blockquote>{review.quote}</blockquote>
          <div className="review-carousel-byline"><span className="review-carousel-avatar" aria-hidden="true">{initials(review.author)}</span><div><h2>{review.author}</h2><p>{review.source}</p></div></div>
        </article>
      </div>
      <div className="review-carousel-bottom"><span className="review-carousel-hint">A little care. In their own words.</span><div className="review-carousel-controls"><button type="button" aria-label="Previous review" onClick={() => select(index - 1)} disabled={count < 2}>Previous</button><button type="button" aria-label="Next review" onClick={() => select(index + 1)} disabled={count < 2}>Next</button></div></div>
    </div>
    <div className="review-carousel-selectors" role="group" aria-label="Choose a client review">
      {reviews.map((item, itemIndex) => <button type="button" key={item.author} className="review-carousel-selector" aria-label={`Read review by ${item.author}`} aria-pressed={index === itemIndex} onClick={() => select(itemIndex)}><span className="review-carousel-selector-avatar" aria-hidden="true">{initials(item.author)}</span><span>{item.author}</span></button>)}
    </div>
    <p className="review-carousel-instruction">Swipe to read more, or choose a name.</p>
  </div>;
}
