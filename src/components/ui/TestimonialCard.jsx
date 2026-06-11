import React from 'react';

export default function TestimonialCard({ name, city, quote }) {
  return (
    <div className="testimonial-card">
      <style dangerouslySetInnerHTML={{ __html: `
        .testimonial-card {
          background-color: var(--color-black);
          padding: 3rem 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 300px;
          transition: var(--transition-base);
          box-sizing: border-box;
          text-align: center;
        }

        .testimonial-card:hover {
          background-color: var(--color-charcoal);
        }

        .testimonial-stars {
          color: var(--color-gold);
          font-size: 1.1rem;
          letter-spacing: 3px;
          margin-bottom: 25px;
        }

        .testimonial-quote {
          font-family: var(--font-display);
          font-style: italic;
          font-size: 1.35rem;
          font-weight: 300;
          line-height: 1.65;
          color: var(--color-white);
          margin-bottom: 35px;
        }

        .testimonial-author {
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-gold);
          margin-bottom: 4px;
        }

        .testimonial-city {
          font-family: var(--font-body);
          font-size: 0.65rem;
          color: var(--color-white-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
      `}} />
      <div className="testimonial-stars">★★★★★</div>
      <blockquote className="testimonial-quote">"{quote}"</blockquote>
      <div>
        <div className="testimonial-author">{name}</div>
        <div className="testimonial-city">{city}</div>
      </div>
    </div>
  );
}
