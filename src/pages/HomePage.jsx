import React from 'react';
import AnnouncementBanner from '../components/layout/AnnouncementBanner';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/sections/HeroSection';
import MarqueeStrip from '../components/sections/MarqueeStrip';
import AboutSection from '../components/sections/AboutSection';
import MenuSection from '../components/sections/MenuSection';
import QuoteDivider from '../components/sections/QuoteDivider';
import SpecialtiesSection from '../components/sections/SpecialtiesSection';
import GallerySection from '../components/sections/GallerySection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import ReservationSection from '../components/sections/ReservationSection';
import Footer from '../components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <AnnouncementBanner />
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <MenuSection />
        <QuoteDivider />
        <SpecialtiesSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}
