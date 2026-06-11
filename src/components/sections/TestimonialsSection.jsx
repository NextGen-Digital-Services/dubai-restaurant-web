import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import { testimonials } from '../../data/testimonialsData';
import TestimonialCard from '../ui/TestimonialCard';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="testimonials-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .testimonials-container {
          background-color: var(--color-black);
          text-align: center;
          box-sizing: border-box;
        }

        .testimonials-section-header {
          margin-bottom: 60px;
        }

        .testimonials-grid-wrapper {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          background-color: rgba(201, 168, 76, 0.25);
          padding: 2px;
          box-sizing: border-box;
        }

        @media (max-width: 1024px) {
          .testimonials-grid-wrapper {
            grid-template-columns: 1fr;
          }
        }
      `}} />
      <div className="testimonials-section-header">
        <SectionLabel>Guest Impressions</SectionLabel>
        <h2 className="section-title">
          Voices of our <em>Guests</em>
        </h2>
      </div>

      <div className="testimonials-grid-wrapper">
        {testimonials.map((t, idx) => (
          <TestimonialCard
            key={idx}
            name={t.name}
            city={t.city}
            quote={t.quote}
          />
        ))}
      </div>
    </section>
  );
}
