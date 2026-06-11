import React from 'react';

const marqueeItems = [
  "Fine Dining", "Premium Grills", "Private Dining", "Shisha Lounge",
  "Live Entertainment", "Authentic Flavours", "VIP Experience", "Rooftop Views"
];

export default function MarqueeStrip() {
  const itemsList = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-strip-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .marquee-strip-container {
          overflow: hidden;
          border-top: 1px solid rgba(201, 168, 76, 0.15);
          border-bottom: 1px solid rgba(201, 168, 76, 0.15);
          background-color: var(--color-black);
          padding: 22px 0;
          width: 100%;
          display: flex;
          box-sizing: border-box;
        }

        .marquee-strip-content {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: space-around;
          min-width: 100%;
          animation: marquee 22s linear infinite;
        }

        .marquee-strip-item {
          font-family: var(--font-body);
          font-size: 0.85rem;
          font-weight: 400;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--color-white);
          display: flex;
          align-items: center;
          white-space: nowrap;
          padding: 0 30px;
        }

        .marquee-strip-bullet {
          width: 4px;
          height: 4px;
          background-color: var(--color-gold);
          border-radius: 50%;
          margin-right: 30px;
          display: inline-block;
        }
      `}} />
      <div className="marquee-strip-content">
        {itemsList.map((item, idx) => (
          <div key={`marquee-1-${idx}`} className="marquee-strip-item">
            <span className="marquee-strip-bullet"></span>
            {item}
          </div>
        ))}
      </div>
      <div className="marquee-strip-content" aria-hidden="true">
        {itemsList.map((item, idx) => (
          <div key={`marquee-2-${idx}`} className="marquee-strip-item">
            <span className="marquee-strip-bullet"></span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
