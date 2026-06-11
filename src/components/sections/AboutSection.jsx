import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import StatBox from '../ui/StatBox';

export default function AboutSection() {
  return (
    <section id="about" className="about-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .about-container {
          background-color: var(--color-charcoal);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          box-sizing: border-box;
        }

        .about-left-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .about-story-text {
          font-size: 1rem;
          line-height: 1.85;
          color: var(--color-white-muted);
          margin-top: 15px;
        }

        .about-story-text p {
          margin-bottom: 20px;
        }

        .about-story-text p:last-child {
          margin-bottom: 0;
        }

        .about-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 2px;
          background-color: rgba(201, 168, 76, 0.25);
          padding: 2px;
          box-sizing: border-box;
        }

        @media (max-width: 1024px) {
          .about-container {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
      `}} />
      <div className="about-left-content">
        <SectionLabel>Our Story</SectionLabel>
        <h2 className="section-title">
          A table set for <em>the extraordinary</em>
        </h2>
        <div className="about-story-text">
          <p>
            Dubai Restaurant is a testament to culinary heritage. Born in the vibrant heart of the emirate, we have revived centuries-old recipes, refining them with modern precision and the absolute finest ingredients available.
          </p>
          <p>
            Our authentic grills are prepared over selected charcoal embers, infusing premium meats with a rich, smoky flavor profile that has defined regional hospitality for generations. Step into a world of ultimate luxury and taste.
          </p>
        </div>
      </div>

      <div className="about-stats-grid">
        <StatBox number="12+" label="Years" />
        <StatBox number="80+" label="Dishes" />
        <StatBox number="4.9★" label="Rating" />
        <StatBox number="500+" label="Covers / Wk" />
      </div>
    </section>
  );
}
