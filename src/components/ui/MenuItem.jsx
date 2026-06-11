import React from 'react';

export default function MenuItem({ name, price, currency = 'AED', description, tag }) {
  return (
    <div className="menu-item-card">
      <style dangerouslySetInnerHTML={{ __html: `
        .menu-item-card {
          background-color: var(--color-charcoal);
          padding: 40px 35px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 220px;
          transition: var(--transition-base);
          box-sizing: border-box;
        }

        .menu-item-card:hover {
          background-color: var(--color-surface);
        }

        .menu-item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 12px;
        }

        .menu-item-name {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 400;
          color: var(--color-white);
          line-height: 1.25;
        }

        .menu-item-price {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 300;
          color: var(--color-gold);
          white-space: nowrap;
        }

        .menu-item-desc {
          font-family: var(--font-body);
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.6;
          color: var(--color-white-muted);
          margin-bottom: 20px;
        }

        .menu-item-tag {
          display: inline-block;
          align-self: flex-start;
          border: 1px solid var(--color-gold);
          color: var(--color-gold);
          font-family: var(--font-body);
          font-size: 0.62rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 0;
        }
      `}} />
      <div>
        <div className="menu-item-header">
          <h3 className="menu-item-name">{name}</h3>
          <span className="menu-item-price">{currency} {price}</span>
        </div>
        <p className="menu-item-desc">{description}</p>
      </div>
      {tag && <span className="menu-item-tag">{tag}</span>}
    </div>
  );
}
