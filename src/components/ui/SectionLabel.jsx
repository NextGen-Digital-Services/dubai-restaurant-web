import React from 'react';

export default function SectionLabel({ children }) {
  return (
    <div className="section-label-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .section-label-container {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .section-label-text {
          font-family: var(--font-body);
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--color-gold-light);
        }

        .section-label-line {
          display: inline-block;
          width: 40px;
          height: 1px;
          background-color: var(--color-gold);
          vertical-align: middle;
        }
      `}} />
      <span className="section-label-line"></span>
      <span className="section-label-text">{children}</span>
      <span className="section-label-line"></span>
    </div>
  );
}
