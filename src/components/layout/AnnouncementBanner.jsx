import React from 'react';

export default function AnnouncementBanner() {
  return (
    <div className="announcement-banner">
      <style dangerouslySetInnerHTML={{ __html: `
        .announcement-banner {
          background-color: var(--color-gold);
          color: var(--color-black);
          text-align: center;
          padding: 10px 20px;
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          position: relative;
          z-index: 1002;
          width: 100%;
          box-sizing: border-box;
        }
      `}} />
      Now Accepting Reservations · Eid Special Menu · +971 50 000 0000
    </div>
  );
}
