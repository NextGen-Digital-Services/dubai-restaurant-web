import React from 'react';
import { navLinks } from '../../data/navLinks';

export default function Footer() {
  return (
    <footer className="footer-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .footer-container {
          background-color: var(--color-black);
          border-top: 1px solid var(--color-white-dim);
          padding: 90px 8% 45px 8%;
          box-sizing: border-box;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1fr;
          gap: 60px;
          margin-bottom: 70px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
        }

        .footer-logo {
          font-family: var(--font-display);
          font-size: 2.1rem;
          font-weight: 400;
          color: var(--color-gold);
          margin-bottom: 20px;
          text-decoration: none;
        }

        .footer-tagline {
          font-size: 0.9rem;
          line-height: 1.75;
          color: var(--color-white-muted);
          margin-bottom: 30px;
          max-width: 290px;
        }

        .footer-socials {
          display: flex;
          gap: 12px;
        }

        .footer-social-box {
          width: 36px;
          height: 36px;
          border: 1px solid rgba(201, 168, 76, 0.3);
          display: flex;
          justify-content: center;
          align-items: center;
          color: var(--color-gold);
          text-decoration: none;
          font-size: 0.95rem;
          transition: var(--transition-base);
          border-radius: 0;
        }

        .footer-social-box:hover {
          background-color: var(--color-gold);
          color: var(--color-black);
          border-color: var(--color-gold);
          transform: translateY(-2px);
        }

        .footer-col-title {
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-gold-light);
          margin-bottom: 25px;
        }

        .footer-links-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .footer-links-list a {
          font-family: var(--font-body);
          font-size: 0.88rem;
          color: var(--color-white-muted);
          text-decoration: none;
          transition: var(--transition-base);
        }

        .footer-links-list a:hover {
          color: var(--color-gold);
        }

        .footer-bottom {
          border-top: 1px solid rgba(248, 245, 238, 0.06);
          padding-top: 35px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-copy {
          font-family: var(--font-body);
          font-size: 0.75rem;
          color: var(--color-white-muted);
          opacity: 0.8;
        }

        .footer-certs {
          display: flex;
          gap: 25px;
          font-family: var(--font-body);
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-white-muted);
        }

        .footer-certs span {
          display: flex;
          align-items: center;
          position: relative;
        }

        .footer-certs span::after {
          content: '·';
          position: absolute;
          right: -15px;
          color: rgba(201, 168, 76, 0.3);
        }

        .footer-certs span:last-child::after {
          content: none;
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .footer-tagline {
            max-width: 100%;
          }
        }

        @media (max-width: 600px) {
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }

          .footer-certs {
            flex-direction: column;
            gap: 10px;
          }

          .footer-certs span::after {
            content: none;
          }
        }
      `}} />
      <div className="footer-grid">
        <div className="footer-col">
          <a href="#" className="footer-logo">Dubai Restaurant</a>
          <p className="footer-tagline">
            Reviving ancestral recipes with a premium touch of modern luxury in the heart of Dubai.
          </p>
          <div className="footer-socials">
            <a href="#" className="footer-social-box" aria-label="Instagram">IG</a>
            <a href="#" className="footer-social-box" aria-label="Facebook">FB</a>
            <a href="#" className="footer-social-box" aria-label="Twitter">X</a>
            <a href="#" className="footer-social-box" aria-label="YouTube">YT</a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Explore</h4>
          <ul className="footer-links-list">
            {navLinks.map((link, idx) => (
              <li key={idx}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Experience</h4>
          <ul className="footer-links-list">
            <li><a href="#experience">Shisha Lounge</a></li>
            <li><a href="#experience">Private Rooms</a></li>
            <li><a href="#gallery">Rooftop Views</a></li>
            <li><a href="#menu">Live Grills</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Contact</h4>
          <ul className="footer-links-list">
            <li><a href="tel:+971500000000">T: +971 50 000 0000</a></li>
            <li><a href="mailto:reservations@dubairestaurant.ae">E: reservations@dubairestaurant.ae</a></li>
            <li><a href="#contact">Downtown Dubai, UAE</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">
          © {new Date().getFullYear()} Dubai Restaurant. All Rights Reserved.
        </div>
        <div className="footer-certs">
          <span>Halal Certified</span>
          <span>ISO 22000</span>
          <span>Fully Licensed</span>
        </div>
      </div>
    </footer>
  );
}
