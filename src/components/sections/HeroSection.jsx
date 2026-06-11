import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import Button from '../ui/Button';

export default function HeroSection() {
  return (
    <section id="home" className="hero-container">
      <style dangerouslySetInnerHTML={{ __html: `
        .hero-container {
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.07) 0%, var(--color-black) 85%);
          padding: 0 8%;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
        }

        .hero-inner {
          max-width: 950px;
          z-index: 2;
          margin-top: 50px;
          animation: fadeInUp 0.8s forwards ease-out;
        }

        .hero-title-main {
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 8vw, 8.5rem);
          font-weight: 300;
          line-height: 1.05;
          color: var(--color-white);
          margin-bottom: 25px;
          letter-spacing: -0.01em;
        }

        .hero-title-main em {
          font-style: italic;
          color: var(--color-gold);
          font-weight: 300;
        }

        .hero-subtitle-main {
          font-family: var(--font-display);
          font-size: clamp(1.1rem, 2.5vw, 1.7rem);
          font-style: italic;
          color: var(--color-white-muted);
          margin-bottom: 45px;
          font-weight: 300;
        }

        .hero-buttons-wrapper {
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        .hero-scroll-btn {
          position: absolute;
          bottom: 35px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          z-index: 2;
          cursor: pointer;
          text-decoration: none;
        }

        .hero-scroll-text {
          font-family: var(--font-body);
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--color-gold-light);
        }

        .hero-scroll-line-container {
          width: 1px;
          height: 40px;
          background-color: rgba(201, 168, 76, 0.25);
          position: relative;
          overflow: hidden;
        }

        .hero-scroll-line-fill {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 15px;
          background-color: var(--color-gold);
          animation: bounce 2.2s infinite ease-in-out;
        }

        @media (max-width: 600px) {
          .hero-title-main {
            font-size: 3.2rem !important;
          }

          .hero-buttons-wrapper {
            flex-direction: column;
            width: 100%;
            gap: 15px;
          }

          .hero-buttons-wrapper .btn {
            width: 100%;
          }
        }
      `}} />
      <div className="hero-inner">
        <SectionLabel>Est. in the heart of Dubai</SectionLabel>
        <h1 className="hero-title-main">
          Where <em>legends</em> dine
        </h1>
        <p className="hero-subtitle-main">
          An exquisite culinary journey through heritage recipes, luxury ambience, and premium charcoal grills.
        </p>
        <div className="hero-buttons-wrapper">
          <Button variant="primary" href="#reserve">Book Reservation</Button>
          <Button variant="ghost" href="#menu">View Our Menu</Button>
        </div>
      </div>
      <a href="#menu" className="hero-scroll-btn" aria-label="Scroll down">
        <span className="hero-scroll-text">Scroll</span>
        <div className="hero-scroll-line-container">
          <div className="hero-scroll-line-fill"></div>
        </div>
      </a>
    </section>
  );
}
