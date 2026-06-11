import React from 'react';

export default function QuoteDivider() {
  return (
    <div className="quote-divider-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .quote-divider-container {
          height: 60vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 0 10%;
          background: 
            repeating-linear-gradient(45deg, rgba(201, 168, 76, 0.03) 0px, rgba(201, 168, 76, 0.03) 2px, transparent 2px, transparent 10px),
            var(--color-charcoal);
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
        }

        .quote-divider-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, transparent 25%, var(--color-black) 100%);
          pointer-events: none;
        }

        .quote-divider-inner {
          position: relative;
          z-index: 1;
          max-width: 850px;
        }

        .quote-divider-text {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-style: italic;
          font-weight: 300;
          color: var(--color-white);
          line-height: 1.45;
          margin-bottom: 25px;
        }

        .quote-divider-attribution {
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--color-gold);
        }
      `}} />
      <div className="quote-divider-inner">
        <blockquote className="quote-divider-text">
          "Every great meal is a conversation between memory and imagination."
        </blockquote>
        <div className="quote-divider-attribution">— Dubai Restaurant, Since 2012</div>
      </div>
    </div>
  );
}
