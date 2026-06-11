import React from 'react';

export default function StatBox({ number, label }) {
  return (
    <div className="stat-box">
      <style dangerouslySetInnerHTML={{ __html: `
        .stat-box {
          background-color: var(--color-surface);
          padding: 2.5rem;
          text-align: center;
          transition: var(--transition-base);
          box-sizing: border-box;
        }

        .stat-box:hover {
          background-color: var(--color-surface-2);
        }

        .stat-box-number {
          font-family: var(--font-display);
          font-size: 3.2rem;
          font-weight: 300;
          color: var(--color-gold);
          line-height: 1.1;
          margin-bottom: 8px;
        }

        .stat-box-label {
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-white-muted);
        }
      `}} />
      <div className="stat-box-number">{number}</div>
      <div className="stat-box-label">{label}</div>
    </div>
  );
}
