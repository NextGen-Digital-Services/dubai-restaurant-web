import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import { galleryItems } from '../../data/galleryData';

export default function GallerySection() {
  return (
    <section id="gallery" className="gallery-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .gallery-container {
          background-color: var(--color-charcoal);
          box-sizing: border-box;
        }

        .gallery-section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .gallery-grid-mosaic {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 250px;
          gap: 3px;
        }

        .gallery-cell-item {
          background-color: var(--color-surface);
          position: relative;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: var(--transition-base);
          cursor: pointer;
          background-image: repeating-linear-gradient(45deg, rgba(201, 168, 76, 0.015) 0px, rgba(201, 168, 76, 0.015) 1px, transparent 1px, transparent 8px);
        }

        .gallery-cell-item:hover {
          filter: brightness(0.75);
        }

        .gallery-cell-item.large {
          grid-column: span 2;
          grid-row: span 2;
        }

        .gallery-cell-item.span2col {
          grid-column: span 2;
        }

        .gallery-cell-emoji {
          font-size: 5rem;
          opacity: 0.12;
          color: var(--color-gold);
          user-select: none;
          transition: transform 0.4s ease;
        }

        .gallery-cell-item:hover .gallery-cell-emoji {
          transform: scale(1.1);
        }

        .gallery-cell-item.large .gallery-cell-emoji {
          font-size: 8rem;
        }

        .gallery-cell-badge {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background-color: rgba(10, 10, 10, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(201, 168, 76, 0.2);
          padding: 8px 16px;
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-white);
        }

        @media (max-width: 1024px) {
          .gallery-grid-mosaic {
            grid-template-columns: repeat(2, 1fr);
          }

          .gallery-cell-item.large {
            grid-column: span 2;
            grid-row: span 2;
          }

          .gallery-cell-item.span2col {
            grid-column: span 2;
          }
        }

        @media (max-width: 600px) {
          .gallery-grid-mosaic {
            grid-template-columns: 1fr;
            grid-auto-rows: 220px;
          }

          .gallery-cell-item.large {
            grid-column: span 1;
            grid-row: span 1;
          }

          .gallery-cell-item.span2col {
            grid-column: span 1;
          }
        }
      `}} />
      <div className="gallery-section-header">
        <SectionLabel>Luxury Ambience</SectionLabel>
        <h2 className="section-title">
          A Feast for <em>the Eyes</em>
        </h2>
      </div>

      <div className="gallery-grid-mosaic">
        {galleryItems.map((cell, idx) => {
          let extraClass = '';
          if (cell.isLarge) extraClass = 'large';
          else if (cell.isSpan2Col) extraClass = 'span2col';

          return (
            <div key={idx} className={`gallery-cell-item ${extraClass}`}>
              <div className="gallery-cell-emoji">{cell.emoji}</div>
              <span className="gallery-cell-badge">{cell.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
