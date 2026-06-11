import React from 'react';
import useScrolled from '../../hooks/useScrolled';
import { navLinks } from '../../data/navLinks';
import Button from '../ui/Button';

export default function Navbar() {
  const isScrolled = useScrolled();

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: `
        .navbar-header {
          position: fixed;
          top: 38px; /* Offset by banner height */
          left: 0;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 25px 8%;
          z-index: 1000;
          background-color: transparent;
          transition: var(--transition-base);
          box-sizing: border-box;
        }

        .navbar-header.scrolled {
          top: 0;
          background-color: rgba(10, 10, 10, 0.97);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          padding: 18px 8%;
          border-bottom: 1px solid rgba(201, 168, 76, 0.15);
        }

        .navbar-logo {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 600;
          color: var(--color-gold);
          text-decoration: none;
          letter-spacing: 0.05em;
        }

        .navbar-links-list {
          display: flex;
          gap: 35px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .navbar-links-list a {
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-white-muted);
          text-decoration: none;
          transition: var(--transition-base);
        }

        .navbar-links-list a:hover {
          color: var(--color-gold);
        }

        @media (max-width: 1024px) {
          .navbar-links-list {
            display: none;
          }
        }
      `}} />
      <a href="#" className="navbar-logo">
        Dubai Restaurant
      </a>
      <nav>
        <ul className="navbar-links-list">
          {navLinks.map((link, idx) => (
            <li key={idx}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <Button variant="primary" href="#reserve" style={{ padding: '12px 28px', fontSize: '0.75rem' }}>
        Reserve a Table
      </Button>
    </header>
  );
}
