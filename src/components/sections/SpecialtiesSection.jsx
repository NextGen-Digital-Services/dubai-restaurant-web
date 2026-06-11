import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import { specialties } from '../../data/specialtiesData';
import Button from '../ui/Button';

export default function SpecialtiesSection() {
  return (
    <section id="experience" className="specs-section">
      <style dangerouslySetInnerHTML={{ __html: `
        .specs-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          padding: 0;
          min-height: 720px;
          background-color: var(--color-black);
          box-sizing: border-box;
        }

        .specs-left-col {
          background-color: var(--color-charcoal);
          padding: 7rem 5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          box-sizing: border-box;
        }

        .specs-desc-text {
          font-size: 0.95rem;
          color: var(--color-white-muted);
          line-height: 1.8;
          margin-bottom: 35px;
        }

        .specs-rows-list {
          display: flex;
          flex-direction: column;
          width: 100%;
          margin-bottom: 40px;
        }

        .specs-row-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(201, 168, 76, 0.1);
          padding: 22px 0;
          transition: padding-left 0.3s ease;
          cursor: pointer;
        }

        .specs-row-item:hover {
          padding-left: 20px;
        }

        .specs-row-left-content {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .specs-row-num {
          font-family: var(--font-display);
          font-size: 1.8rem;
          font-weight: 300;
          color: var(--color-gold);
        }

        .specs-row-name {
          font-family: var(--font-body);
          font-size: 1.15rem;
          font-weight: 400;
          color: var(--color-white);
        }

        .specs-row-tag {
          font-family: var(--font-body);
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-white-muted);
          opacity: 0.7;
        }

        .specs-right-col {
          background-color: var(--color-surface);
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 120px 8%;
          box-sizing: border-box;
          background-image: 
            linear-gradient(rgba(201, 168, 76, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201, 168, 76, 0.04) 1px, transparent 1px);
          background-size: 30px 30px;
        }

        .specs-badge {
          width: 200px;
          height: 200px;
          border: 1px solid var(--color-gold);
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background-color: var(--color-surface);
          z-index: 2;
          text-align: center;
          padding: 20px;
          box-sizing: border-box;
        }

        .specs-badge-stars {
          font-family: var(--font-display);
          font-size: 3rem;
          font-weight: 300;
          color: var(--color-gold);
          line-height: 1;
          margin-bottom: 5px;
        }

        .specs-badge-label {
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--color-white);
          line-height: 1.4;
        }

        @media (max-width: 1024px) {
          .specs-section {
            grid-template-columns: 1fr;
          }

          .specs-left-col {
            padding: 80px 8%;
          }

          .specs-right-col {
            padding: 80px 8%;
          }
        }
      `}} />
      <div className="specs-left-col">
        <SectionLabel>The Experience</SectionLabel>
        <h2 className="section-title">
          The <em>Dubai</em> Difference
        </h2>
        <p className="specs-desc-text">
          We combine culinary excellence with immersive theatrical experiences to set the benchmark for luxury dining in Dubai.
        </p>
        <div className="specs-rows-list">
          {specialties.map((spec, idx) => (
            <div key={idx} className="specs-row-item">
              <div className="specs-row-left-content">
                <span className="specs-row-num">{spec.num}</span>
                <span className="specs-row-name">{spec.name}</span>
              </div>
              <span className="specs-row-tag">{spec.tag}</span>
            </div>
          ))}
        </div>
        <Button variant="primary" href="#reserve">
          Make a Reservation
        </Button>
      </div>

      <div className="specs-right-col">
        <div className="specs-badge">
          <div className="specs-badge-stars">5★</div>
          <div className="specs-badge-label">Culinary Excellence</div>
        </div>
      </div>
    </section>
  );
}
