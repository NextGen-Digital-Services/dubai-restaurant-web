import React, { useState } from 'react';
import { menuItems } from '../../data/menuData';
import SectionLabel from '../ui/SectionLabel';
import MenuItem from '../ui/MenuItem';

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState('grills');

  const filteredItems = menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="menu-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .menu-container {
          background-color: var(--color-black);
          box-sizing: border-box;
        }

        .menu-section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .menu-tabs-row {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 60px;
          flex-wrap: wrap;
        }

        .menu-tab-btn {
          background-color: transparent;
          color: var(--color-white-muted);
          border: 1px solid rgba(201, 168, 76, 0.25);
          padding: 14px 32px;
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          cursor: pointer;
          transition: var(--transition-base);
          border-radius: 0;
        }

        .menu-tab-btn:hover {
          border-color: var(--color-gold);
          color: var(--color-gold);
        }

        .menu-tab-btn.active {
          background-color: var(--color-gold);
          color: var(--color-black);
          border-color: var(--color-gold);
        }

        .menu-items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 1px;
          background-color: var(--color-charcoal);
          box-sizing: border-box;
        }

        @media (max-width: 1024px) {
          .menu-items-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
      <div className="menu-section-header">
        <SectionLabel>Royal Flavours</SectionLabel>
        <h2 className="section-title">
          Explore our <em>menu</em>
        </h2>
      </div>

      <div className="menu-tabs-row">
        {['grills', 'starters', 'mains', 'desserts'].map((category) => (
          <button
            key={category}
            type="button"
            className={`menu-tab-btn ${activeTab === category ? 'active' : ''}`}
            onClick={() => setActiveTab(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-items-grid">
        {filteredItems.map((item) => (
          <MenuItem
            key={item.id}
            name={item.name}
            price={item.price}
            currency={item.currency}
            description={item.description}
            tag={item.tag}
          />
        ))}
      </div>
    </section>
  );
}
