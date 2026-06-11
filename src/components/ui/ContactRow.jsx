import React from 'react';

export default function ContactRow({ icon, label, value }) {
  return (
    <div className="contact-row">
      <style dangerouslySetInnerHTML={{ __html: `
        .contact-row {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 25px;
        }

        .contact-row:last-child {
          margin-bottom: 0;
        }

        .contact-icon-box {
          width: 36px;
          height: 36px;
          border: 1px solid var(--color-gold);
          display: flex;
          justify-content: center;
          align-items: center;
          color: var(--color-gold);
          font-size: 1.1rem;
          flex-shrink: 0;
          border-radius: 0;
        }

        .contact-row-info {
          display: flex;
          flex-direction: column;
        }

        .contact-row-label {
          font-family: var(--font-body);
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-gold);
          margin-bottom: 4px;
        }

        .contact-row-value {
          font-family: var(--font-body);
          font-size: 0.88rem;
          font-weight: 300;
          color: var(--color-white-muted);
          line-height: 1.5;
        }
      `}} />
      <div className="contact-icon-box">{icon}</div>
      <div className="contact-row-info">
        <span className="contact-row-label">{label}</span>
        <span className="contact-row-value">{value}</span>
      </div>
    </div>
  );
}
