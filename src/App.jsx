import { useState, useEffect } from 'react';

// Menu data for each category
const menuData = {
  grills: [
    { name: "Wagyu Seekh Kebab", price: "AED 185", desc: "Premium hand-minced Wagyu beef, infused with aromatic heritage spices, slow-grilled over white-hot charcoal embers.", tag: "Signature" },
    { name: "Royal Lamb Chops", price: "AED 210", desc: "Tender Australian lamb cutlets marinated in Kashmiri saffron, nutmeg, and thick yogurt, chargrilled to a succulent finish.", tag: "Best Seller" },
    { name: "Whole Roast Chicken", price: "AED 145", desc: "Spiced free-range chicken roasted in our traditional clay oven, glazed with saffron butter and fresh lemon juice.", tag: "" },
    { name: "Saffron Prawn Malai", price: "AED 195", desc: "Jumbo Gulf prawns marinated in fresh cream, cardamom, and premium Iranian saffron, grilled over open coals.", tag: "Chef's Special" },
    { name: "Dubai Mixed Grill Platter", price: "AED 380", desc: "An opulent selection of Wagyu kebab, lamb chops, saffron prawns, and roast chicken. Created for two guests.", tag: "Royal Feast" },
    { name: "Slow-Cooked Nihari", price: "AED 130", desc: "Tender beef shank slow-simmered overnight in a rich marrow gravy, flavored with heritage cardamom and ginger.", tag: "Heritage" }
  ],
  starters: [
    { name: "Truffle Hummus & Warm Naan", price: "AED 65", desc: "Creamy organic chickpeas blended with black truffle paste, extra virgin olive oil, served with fresh clay oven bread.", tag: "Vegetarian" },
    { name: "Spicy Garlic Edamame", price: "AED 55", desc: "Steamed edamame pods tossed in dry-roasted chili flakes, house-infused garlic oil, and coarse sea salt.", tag: "" },
    { name: "Charcoal Falafel Bites", price: "AED 60", desc: "Crispy chickpea and herb croquettes infused with black garlic, served with premium smoked sesame tahini.", tag: "Vegan" },
    { name: "Wagyu Beef Sliders", price: "AED 95", desc: "Mini Wagyu beef patties on toasted brioche, topped with gold leaf, aged white cheddar, and truffle aioli.", tag: "Premium" },
    { name: "Crispy Calamari Fritti", price: "AED 80", desc: "Lightly battered baby squid dusted with local sumac, served with garlic lime dipping sauce.", tag: "" }
  ],
  mains: [
    { name: "Butter Chicken Heritage", price: "AED 155", desc: "Tandoori chicken tikka cooked in a velvety, smoked tomato and cream sauce, finished with dry fenugreek.", tag: "Legendary" },
    { name: "Slow-Roasted Lamb Shank", price: "AED 225", desc: "A 12-hour slow-braised New Zealand lamb shank, glazed with pomegranate molasses, served over saffron rice.", tag: "Must Try" },
    { name: "Seabass Sayadiya", price: "AED 180", desc: "Pan-seared Mediterranean seabass fillet served over caramelized onion rice, topped with toasted pine nuts.", tag: "" },
    { name: "Saffron & Gold Risotto", price: "AED 140", desc: "Creamy Carnaroli rice cooked with Iranian saffron, topped with edible 24k gold leaf and fresh parmesan.", tag: "Vegetarian" },
    { name: "Black Truffle Rigatoni", price: "AED 150", desc: "Artisanal rigatoni tossed in a creamy wild forest mushroom sauce, finished with shaved black winter truffles.", tag: "" }
  ],
  desserts: [
    { name: "Golden Pistachio Baklava", price: "AED 75", desc: "Crispy layers of micro-thin filo pastry filled with roasted Aleppo pistachios, drizzled with orange blossom honey.", tag: "Signature" },
    { name: "Rose & Cardamom Panna Cotta", price: "AED 65", desc: "Velvety cream dessert infused with Damascus rose water and fresh cardamom, served with raspberry coulis.", tag: "" },
    { name: "Saffron Milk Cake", price: "AED 70", desc: "Moist sponge cake soaked in saffron-infused three milks, crowned with whipped cream and pistachio dust.", tag: "Best Seller" },
    { name: "Warm Date Pudding", price: "AED 60", desc: "Rich date sponge cake topped with warm butterscotch sauce and vanilla bean gelato.", tag: "Classic" },
    { name: "Artisan Gelato Trio", price: "AED 45", desc: "Selection of house-made gelatos: Saffron Pistachio, Smoked Fig, and Dark Chocolate Cardamom.", tag: "" }
  ]
};

// Marquee items
const marqueeItems = [
  "Fine Dining", "Premium Grills", "Private Dining", "Shisha Lounge",
  "Live Entertainment", "Authentic Flavours", "VIP Experience", "Rooftop Views"
];

// Specialties items
const specialtiesData = [
  { num: "01", name: "Premium Halal Meats", tag: "Exclusive" },
  { num: "02", name: "House-Ground Spice Blends", tag: "Organic" },
  { num: "03", name: "Traditional Charcoal Tandoors", tag: "Heritage" },
  { num: "04", name: "VIP & Private Dining", tag: "Luxury" },
  { num: "05", name: "Live Grilling Stations", tag: "Experience" }
];

// Gallery mosaic items
const galleryData = [
  { label: "Signature Grills", emoji: "🥩", isLarge: true },
  { label: "Ambience", emoji: "🕯️", isLarge: false },
  { label: "Heritage Dishes", emoji: "🏺", isLarge: false },
  { label: "Private Dining Room", emoji: "👑", isLarge: false },
  { label: "Fresh Ingredients", emoji: "🌿", isLarge: false },
  { label: "Desserts", emoji: "🍰", isLarge: false },
  { label: "Shisha Lounge", emoji: "🌬️", isLarge: false },
  { label: "Live Music", emoji: "🎻", isLarge: false },
  { label: "Mocktails & Spirits", emoji: "🍹", isLarge: false }
];

// Testimonials data
const testimonialsData = [
  {
    stars: "★★★★★",
    quote: "The Wagyu Seekh Kebab is an absolute masterpiece. The smoky charcoal aroma combined with the premium meat quality is unmatched in the region.",
    author: "Khalid Al Mansoori",
    city: "Abu Dhabi"
  },
  {
    stars: "★★★★★",
    quote: "Reminds us of ancestral recipes but presented with a high-end luxury touch. Truly a legendary dining experience in the heart of Downtown Dubai.",
    author: "Zara & Hassan Malik",
    city: "Lahore"
  },
  {
    stars: "★★★★★",
    quote: "Outstanding service and unmatched ambience. The private dining room was perfect for our corporate feast. Five stars are not enough.",
    author: "Arjun Mehta",
    city: "London"
  }
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('grills');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    date: '',
    time: '7:30 PM',
    guests: '2 Guests',
    occasion: 'None',
    requests: ''
  });

  // Track scroll position for header styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Inject custom luxury CSS styles dynamically */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Font rules */
        body {
          font-family: 'Outfit', sans-serif;
          font-weight: 300;
          line-height: 1.85;
          background-color: #0A0A0A;
          color: #F8F5EE;
          margin: 0;
          padding: 0;
        }

        /* Typography scale */
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 300;
          margin: 0;
        }

        em {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          color: #C9A84C;
          font-weight: 300;
        }

        .section-title {
          font-size: clamp(2.4rem, 4.5vw, 4rem);
          font-weight: 300;
          line-height: 1.25;
          color: #F8F5EE;
          margin-bottom: 25px;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          font-family: 'Outfit', sans-serif;
          font-size: clamp(0.68rem, 1.5vw, 0.72rem);
          font-weight: 500;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #E8D5A3;
          margin-bottom: 20px;
        }

        .eyebrow::before,
        .eyebrow::after {
          content: "";
          display: inline-block;
          width: 40px;
          height: 1px;
          background-color: #C9A84C;
          vertical-align: middle;
        }

        /* Luxury Gold Dividers */
        .gold-divider {
          border: none;
          height: 1px;
          background-color: rgba(201, 168, 76, 0.15);
          margin: 0;
          width: 100%;
        }

        /* Section margins and paddings */
        section {
          padding: 120px 8%;
          position: relative;
          box-sizing: border-box;
        }

        /* Buttons styles (sharp corners, no border-radius) */
        .btn {
          font-family: 'Outfit', sans-serif;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 16px 36px;
          border-radius: 0;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }

        .btn-gold {
          background-color: #C9A84C;
          color: #0A0A0A;
        }

        .btn-gold:hover {
          background-color: #E8D5A3;
          transform: translateY(-2px);
        }

        .btn-ghost {
          background-color: transparent;
          color: #F8F5EE;
          border: 1px solid #F8F5EE;
        }

        .btn-ghost:hover {
          background-color: #F8F5EE;
          color: #0A0A0A;
          transform: translateY(-2px);
        }

        /* 1. Announcement Banner */
        .banner-container {
          background-color: #C9A84C;
          color: #0A0A0A;
          text-align: center;
          padding: 10px 20px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          position: relative;
          z-index: 1002;
        }

        /* 2. Navbar */
        .nav-container {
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
          transition: all 0.35s ease;
          box-sizing: border-box;
        }

        .nav-container.scrolled {
          top: 0;
          background-color: rgba(10, 10, 10, 0.97);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          padding: 18px 8%;
          border-bottom: 1px solid rgba(201, 168, 76, 0.1);
        }

        .nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.8rem;
          font-weight: 400;
          color: #C9A84C;
          text-decoration: none;
          letter-spacing: 0.05em;
        }

        .nav-links {
          display: flex;
          gap: 35px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          font-family: 'Outfit', sans-serif;
          font-size: 0.85rem;
          font-weight: 400;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(248, 245, 238, 0.6);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .nav-links a:hover {
          color: #C9A84C;
        }

        .nav-cta {
          padding: 12px 28px;
          font-size: 0.75rem;
        }

        /* 3. Hero Section */
        .hero-section {
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.07) 0%, rgba(10, 10, 10, 1) 85%);
          padding: 0 8%;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 950px;
          z-index: 2;
          margin-top: 50px;
        }

        .hero-title {
          font-size: clamp(3.5rem, 8vw, 8.5rem);
          font-weight: 300;
          line-height: 1.05;
          color: #F8F5EE;
          margin-bottom: 25px;
          letter-spacing: -0.01em;
        }

        .hero-subtitle {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.2rem, 2.5vw, 1.8rem);
          font-style: italic;
          color: rgba(248, 245, 238, 0.7);
          margin-bottom: 45px;
          font-weight: 300;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        .hero-scroll-indicator {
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
        }

        .scroll-text {
          font-family: 'Outfit', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #E8D5A3;
        }

        .scroll-line-container {
          width: 1px;
          height: 45px;
          background-color: rgba(201, 168, 76, 0.25);
          position: relative;
          overflow: hidden;
        }

        .scroll-line-fill {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 15px;
          background-color: #C9A84C;
          animation: bounceScroll 2.2s infinite ease-in-out;
        }

        @keyframes bounceScroll {
          0% { top: -15px; }
          50% { top: 45px; }
          100% { top: -15px; }
        }

        /* 4. Marquee Strip */
        .marquee-container {
          overflow: hidden;
          border-top: 1px solid rgba(201, 168, 76, 0.15);
          border-bottom: 1px solid rgba(201, 168, 76, 0.15);
          background-color: #0A0A0A;
          padding: 22px 0;
          width: 100%;
          display: flex;
        }

        .marquee-content {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: space-around;
          min-width: 100%;
          animation: marqueeScroll 22s linear infinite;
        }

        .marquee-item {
          font-family: 'Outfit', sans-serif;
          font-size: 0.85rem;
          font-weight: 400;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #F8F5EE;
          display: flex;
          align-items: center;
          white-space: nowrap;
          padding: 0 30px;
        }

        .marquee-bullet {
          width: 4px;
          height: 4px;
          background-color: #C9A84C;
          border-radius: 50%;
          margin-right: 30px;
        }

        @keyframes marqueeScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }

        /* 5. About Section */
        .about-section {
          background-color: #0A0A0A;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .about-left {
          display: flex;
          flex-direction: column;
        }

        .about-story {
          font-size: 1rem;
          line-height: 1.85;
          color: rgba(248, 245, 238, 0.65);
          margin-top: 15px;
        }

        .about-story p {
          margin-bottom: 20px;
        }

        .about-right {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 2px;
          background-color: rgba(201, 168, 76, 0.25);
          padding: 2px;
        }

        .stat-box {
          background-color: #141414;
          padding: 50px 30px;
          text-align: center;
          transition: background-color 0.3s ease;
        }

        .stat-box:hover {
          background-color: #0A0A0A;
        }

        .stat-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.2rem;
          font-weight: 300;
          color: #C9A84C;
          line-height: 1.1;
          margin-bottom: 8px;
        }

        .stat-label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(248, 245, 238, 0.5);
        }

        /* 6. Menu Section */
        .menu-section {
          background-color: #0A0A0A;
        }

        .menu-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .menu-tabs {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 60px;
          flex-wrap: wrap;
        }

        .menu-tab {
          background-color: transparent;
          color: #F8F5EE;
          border: 1px solid rgba(201, 168, 76, 0.25);
          padding: 14px 32px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 0;
        }

        .menu-tab:hover {
          border-color: #C9A84C;
          color: #C9A84C;
        }

        .menu-tab.active {
          background-color: #C9A84C;
          color: #0A0A0A;
          border-color: #C9A84C;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 1px;
          background-color: rgba(201, 168, 76, 0.15);
        }

        .menu-card {
          background-color: #141414;
          padding: 40px 35px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 220px;
          transition: background-color 0.3s ease;
          box-sizing: border-box;
        }

        .menu-card:hover {
          background-color: #1C1C1C;
        }

        .menu-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 12px;
        }

        .menu-card-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.35rem;
          font-weight: 400;
          color: #F8F5EE;
          line-height: 1.25;
        }

        .menu-card-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          font-weight: 300;
          color: #C9A84C;
          white-space: nowrap;
        }

        .menu-card-desc {
          font-family: 'Outfit', sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.6;
          color: rgba(248, 245, 238, 0.6);
          margin-bottom: 20px;
        }

        .menu-card-badge {
          display: inline-block;
          align-self: flex-start;
          border: 1px solid #C9A84C;
          color: #C9A84C;
          font-family: 'Outfit', sans-serif;
          font-size: 0.62rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 10px;
        }

        /* 7. Quote Divider */
        .quote-section {
          height: 60vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 0 10%;
          background: 
            repeating-linear-gradient(45deg, rgba(201, 168, 76, 0.03) 0px, rgba(201, 168, 76, 0.03) 2px, transparent 2px, transparent 10px),
            #141414;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
        }

        .quote-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, transparent 25%, #0A0A0A 100%);
          pointer-events: none;
        }

        .quote-container {
          position: relative;
          z-index: 1;
          max-width: 850px;
        }

        .quote-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-style: italic;
          font-weight: 300;
          color: #F8F5EE;
          line-height: 1.45;
          margin-bottom: 25px;
        }

        .quote-attribution {
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #C9A84C;
        }

        /* 8. Specialties Section */
        .specialties-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          padding: 0;
          min-height: 720px;
          background-color: #0A0A0A;
        }

        .specialties-left {
          background-color: #111111;
          padding: 120px 8%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          box-sizing: border-box;
        }

        .specialties-list {
          display: flex;
          flex-direction: column;
          margin-top: 40px;
        }

        .specialties-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(201, 168, 76, 0.1);
          padding: 25px 0;
          transition: padding-left 0.3s ease;
          cursor: pointer;
        }

        .specialties-row:hover {
          padding-left: 20px;
        }

        .spec-left-side {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .spec-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.8rem;
          font-weight: 300;
          color: #C9A84C;
        }

        .spec-name {
          font-family: 'Outfit', sans-serif;
          font-size: 1.15rem;
          font-weight: 400;
          color: #F8F5EE;
        }

        .spec-tag {
          font-family: 'Outfit', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(248, 245, 238, 0.4);
        }

        .specialties-right {
          background-color: #1A1A1A;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 120px 8%;
          box-sizing: border-box;
          background-image: 
            linear-gradient(rgba(201, 168, 76, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201, 168, 76, 0.04) 1px, transparent 1px);
          background-size: 30px 30px;
        }

        .circular-badge {
          width: 200px;
          height: 200px;
          border: 1px solid #C9A84C;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background-color: #1A1A1A;
          z-index: 2;
          text-align: center;
          padding: 20px;
          box-sizing: border-box;
        }

        .badge-stars {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3rem;
          font-weight: 300;
          color: #C9A84C;
          line-height: 1;
          margin-bottom: 5px;
        }

        .badge-label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #F8F5EE;
          line-height: 1.4;
        }

        /* 9. Gallery Section */
        .gallery-section {
          background-color: #0A0A0A;
        }

        .gallery-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .gallery-mosaic {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 260px;
          gap: 15px;
        }

        .gallery-cell {
          background-color: #141414;
          position: relative;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: filter 0.4s ease;
          cursor: pointer;
          background-image: repeating-linear-gradient(45deg, rgba(201, 168, 76, 0.015) 0px, rgba(201, 168, 76, 0.015) 1px, transparent 1px, transparent 8px);
        }

        .gallery-cell:hover {
          filter: brightness(0.75);
        }

        .gallery-cell.large {
          grid-column: span 2;
          grid-row: span 2;
        }

        .gallery-emoji {
          font-size: 5rem;
          opacity: 0.12;
          color: #C9A84C;
          user-select: none;
          transition: transform 0.4s ease;
        }

        .gallery-cell:hover .gallery-emoji {
          transform: scale(1.1);
        }

        .gallery-cell.large .gallery-emoji {
          font-size: 8rem;
        }

        .gallery-badge {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background-color: rgba(10, 10, 10, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(201, 168, 76, 0.2);
          padding: 8px 16px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #F8F5EE;
        }

        /* 10. Testimonials Section */
        .testimonials-section {
          background-color: #0A0A0A;
        }

        .testimonials-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          background-color: rgba(201, 168, 76, 0.25);
          padding: 2px;
        }

        .testimonial-card {
          background-color: #141414;
          padding: 50px 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 300px;
          transition: background-color 0.3s ease;
          box-sizing: border-box;
        }

        .testimonial-card:hover {
          background-color: #1C1C1C;
        }

        .card-stars {
          color: #C9A84C;
          font-size: 1.1rem;
          letter-spacing: 3px;
          margin-bottom: 25px;
        }

        .card-quote {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 1.35rem;
          font-weight: 300;
          line-height: 1.65;
          color: #F8F5EE;
          margin-bottom: 35px;
        }

        .card-author {
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #C9A84C;
          margin-bottom: 4px;
        }

        .card-city {
          font-family: 'Outfit', sans-serif;
          font-size: 0.65rem;
          color: rgba(248, 245, 238, 0.45);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        /* 11. Reservation Section */
        .reservation-section {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          background-color: #0A0A0A;
        }

        .reservation-left {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .contacts-list {
          display: flex;
          flex-direction: column;
          gap: 30px;
          margin-top: 40px;
        }

        .contact-row {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .icon-box {
          width: 44px;
          height: 44px;
          border: 1px solid #C9A84C;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #C9A84C;
          font-size: 1.1rem;
          flex-shrink: 0;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
        }

        .info-label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(248, 245, 238, 0.4);
          margin-bottom: 4px;
        }

        .info-value {
          font-family: 'Outfit', sans-serif;
          font-size: 0.98rem;
          font-weight: 300;
          color: #F8F5EE;
        }

        .reservation-right {
          background-color: #141414;
          padding: 55px;
          border: 1px solid rgba(201, 168, 76, 0.1);
          box-sizing: border-box;
        }

        .reservation-form {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .fields-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .input-group label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(248, 245, 238, 0.5);
        }

        .input-group input,
        .input-group select,
        .input-group textarea {
          background-color: #1A1A1A;
          border: 1px solid rgba(248, 245, 238, 0.12);
          color: #F8F5EE;
          padding: 15px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem;
          font-weight: 300;
          transition: all 0.3s ease;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
        }

        .input-group input:focus,
        .input-group select:focus,
        .input-group textarea:focus {
          outline: none;
          border-color: #C9A84C;
          background-color: #222222;
        }

        .input-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .reservation-submit {
          width: 100%;
          margin-top: 10px;
          padding: 18px;
          letter-spacing: 0.25em;
        }

        .confirm-wrapper {
          text-align: center;
          padding: 50px 20px;
        }

        .confirm-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-style: italic;
          color: #C9A84C;
          line-height: 1.4;
          margin-bottom: 20px;
        }

        .confirm-subtext {
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem;
          color: rgba(248, 245, 238, 0.6);
          line-height: 1.7;
          margin-bottom: 35px;
        }

        /* 12. Footer */
        .footer {
          background-color: #0D0D0D;
          border-top: 1px solid rgba(201, 168, 76, 0.15);
          padding: 90px 8% 45px 8%;
          box-sizing: border-box;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1fr;
          gap: 60px;
          margin-bottom: 70px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
        }

        .footer-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.1rem;
          font-weight: 400;
          color: #C9A84C;
          margin-bottom: 20px;
          text-decoration: none;
        }

        .footer-tagline {
          font-size: 0.9rem;
          line-height: 1.75;
          color: rgba(248, 245, 238, 0.6);
          margin-bottom: 30px;
          max-width: 290px;
        }

        .footer-social-strip {
          display: flex;
          gap: 12px;
        }

        .social-button {
          width: 36px;
          height: 36px;
          border: 1px solid rgba(201, 168, 76, 0.3);
          display: flex;
          justify-content: center;
          align-items: center;
          color: #C9A84C;
          text-decoration: none;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .social-button:hover {
          background-color: #C9A84C;
          color: #0A0A0A;
          border-color: #C9A84C;
          transform: translateY(-2px);
        }

        .footer-col-title {
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #E8D5A3;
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
          font-family: 'Outfit', sans-serif;
          font-size: 0.88rem;
          color: rgba(248, 245, 238, 0.5);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-links-list a:hover {
          color: #C9A84C;
        }

        .footer-bottom-bar {
          border-top: 1px solid rgba(248, 245, 238, 0.06);
          padding-top: 35px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-copyright {
          font-family: 'Outfit', sans-serif;
          font-size: 0.75rem;
          color: rgba(248, 245, 238, 0.4);
        }

        .footer-certs {
          display: flex;
          gap: 25px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(248, 245, 238, 0.5);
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

        /* RESPONSIVE BREAKPOINTS */

        /* Tablet (<=1024px) */
        @media (max-width: 1024px) {
          .nav-links {
            display: none; /* Hide standard navigation links */
          }

          .about-section {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .menu-grid {
            grid-template-columns: 1fr;
          }

          .specialties-section {
            grid-template-columns: 1fr;
          }

          .specialties-right {
            padding: 80px 8%;
          }

          .gallery-mosaic {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 240px;
          }

          .gallery-cell.large {
            grid-column: span 2;
            grid-row: span 2;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
          }

          .reservation-section {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .footer-tagline {
            max-width: 100%;
          }
        }

        /* Mobile (<=600px) */
        @media (max-width: 600px) {
          section {
            padding: 80px 6%;
          }

          .hero-title {
            font-size: 3.2rem !important;
          }

          .hero-subtitle {
            font-size: 1.1rem;
            margin-bottom: 35px;
          }

          .hero-buttons {
            flex-direction: column;
            width: 100%;
            gap: 15px;
          }

          .hero-buttons .btn {
            width: 100%;
          }

          .gallery-mosaic {
            grid-template-columns: 1fr;
            grid-auto-rows: 220px;
          }

          .gallery-cell.large {
            grid-column: span 1;
            grid-row: span 1;
          }

          .fields-row {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .reservation-right {
            padding: 40px 25px;
          }

          .footer-bottom-bar {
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
      ` }} />

      {/* 1. Announcement Banner */}
      <div className="banner-container">
        Now Accepting Reservations · Eid Special Menu · Call +971 50 000 0000
      </div>

      {/* 2. Navbar */}
      <header className={`nav-container ${isScrolled ? 'scrolled' : ''}`}>
        <a href="#" className="nav-logo">
          Dubai Restaurant
        </a>
        <nav>
          <ul className="nav-links">
            <li><a href="#menu">Menu</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <a href="#contact" className="btn btn-gold nav-cta">
          Reserve a Table
        </a>
      </header>

      {/* 3. Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="eyebrow">Est. in the heart of Dubai</div>
          <h1 className="hero-title">
            Where <em>legends</em> dine
          </h1>
          <p className="hero-subtitle">
            An exquisite culinary journey through heritage recipes, luxury ambience, and premium charcoal grills.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-gold">Book Reservation</a>
            <a href="#menu" className="btn btn-ghost">View Our Menu</a>
          </div>
        </div>
        <a href="#menu" className="hero-scroll-indicator" aria-label="Scroll down">
          <span className="scroll-text">Scroll</span>
          <div className="scroll-line-container">
            <div className="scroll-line-fill"></div>
          </div>
        </a>
      </section>

      {/* 4. Marquee Strip */}
      <div className="marquee-container">
        <div className="marquee-content">
          {marqueeItems.map((item, idx) => (
            <div key={`marquee-1-${idx}`} className="marquee-item">
              <span className="marquee-bullet"></span>
              {item}
            </div>
          ))}
        </div>
        <div className="marquee-content" aria-hidden="true">
          {marqueeItems.map((item, idx) => (
            <div key={`marquee-2-${idx}`} className="marquee-item">
              <span className="marquee-bullet"></span>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* 5. About Section */}
      <section id="about" className="about-section">
        <div className="about-left">
          <div className="eyebrow" style={{ alignSelf: 'flex-start' }}>Our Story</div>
          <h2 className="section-title">
            Crafting <em>moments</em> since 2014
          </h2>
          <div className="about-story">
            <p>
              Dubai Restaurant is a testament to culinary heritage. Born in the vibrant heart of the emirate, we have revived centuries-old recipes, refining them with modern precision and the absolute finest ingredients available.
            </p>
            <p>
              Our authentic grills are prepared over selected charcoal embers, infusing premium meats with a rich, smoky flavor profile that has defined regional hospitality for generations. Step into a world of ultimate luxury and taste.
            </p>
          </div>
        </div>

        <div className="about-right">
          <div className="stat-box">
            <div className="stat-number">12+</div>
            <div className="stat-label">Years</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">80+</div>
            <div className="stat-label">Dishes</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">4.9★</div>
            <div className="stat-label">Rating</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">500+</div>
            <div className="stat-label">Covers / Wk</div>
          </div>
        </div>
      </section>

      <hr className="gold-divider" />

      {/* 6. Menu Section */}
      <section id="menu" className="menu-section">
        <div className="menu-header">
          <div className="eyebrow">Royal Flavours</div>
          <h2 className="section-title">
            Explore our <em>menu</em>
          </h2>
        </div>

        <div className="menu-tabs">
          <button 
            className={`menu-tab ${activeTab === 'grills' ? 'active' : ''}`}
            onClick={() => setActiveTab('grills')}
          >
            Grills
          </button>
          <button 
            className={`menu-tab ${activeTab === 'starters' ? 'active' : ''}`}
            onClick={() => setActiveTab('starters')}
          >
            Starters
          </button>
          <button 
            className={`menu-tab ${activeTab === 'mains' ? 'active' : ''}`}
            onClick={() => setActiveTab('mains')}
          >
            Mains
          </button>
          <button 
            className={`menu-tab ${activeTab === 'desserts' ? 'active' : ''}`}
            onClick={() => setActiveTab('desserts')}
          >
            Desserts
          </button>
        </div>

        <div className="menu-grid">
          {menuData[activeTab].map((item, idx) => (
            <div key={idx} className="menu-card">
              <div>
                <div className="menu-card-header">
                  <h3 className="menu-card-name">{item.name}</h3>
                  <span className="menu-card-price">{item.price}</span>
                </div>
                <p className="menu-card-desc">{item.desc}</p>
              </div>
              {item.tag && <span className="menu-card-badge">{item.tag}</span>}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Quote Divider */}
      <div className="quote-section">
        <div className="quote-container">
          <blockquote className="quote-text">
            "Every great meal is a conversation between memory and imagination."
          </blockquote>
          <div className="quote-attribution">— Chef De Cuisine</div>
        </div>
      </div>

      {/* 8. Specialties Section */}
      <section id="experience" className="specialties-section">
        <div className="specialties-left">
          <div className="eyebrow" style={{ alignSelf: 'flex-start' }}>The Experience</div>
          <h2 className="section-title">
            A legacy of <em>excellence</em>
          </h2>
          <div className="specialties-list">
            {specialtiesData.map((spec, idx) => (
              <div key={idx} className="specialties-row">
                <div className="spec-left-side">
                  <span className="spec-num">{spec.num}</span>
                  <span className="spec-name">{spec.name}</span>
                </div>
                <span className="spec-tag">{spec.tag}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="specialties-right">
          <div className="circular-badge">
            <div className="badge-stars">5★</div>
            <div className="badge-label">Culinary Excellence</div>
          </div>
        </div>
      </section>

      <hr className="gold-divider" />

      {/* 9. Gallery Section */}
      <section id="gallery" className="gallery-section">
        <div className="gallery-header">
          <div className="eyebrow">Luxury Ambience</div>
          <h2 className="section-title">
            Visions of <em>luxury</em>
          </h2>
        </div>

        <div className="gallery-mosaic">
          {galleryData.map((item, idx) => (
            <div key={idx} className={`gallery-cell ${item.isLarge ? 'large' : ''}`}>
              <div className="gallery-emoji">{item.emoji}</div>
              <span className="gallery-badge">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <hr className="gold-divider" />

      {/* 10. Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-header">
          <div className="eyebrow">Guest Impressions</div>
          <h2 className="section-title">
            What our <em>guests</em> say
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonialsData.map((t, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="card-stars">{t.stars}</div>
              <blockquote className="card-quote">"{t.quote}"</blockquote>
              <div>
                <div className="card-author">{t.author}</div>
                <div className="card-city">{t.city}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="gold-divider" />

      {/* 11. Reservation Section */}
      <section id="contact" className="reservation-section">
        <div className="reservation-left">
          <div className="eyebrow" style={{ alignSelf: 'flex-start' }}>Reservations</div>
          <h2 className="section-title">
            Secure your <em>table</em>
          </h2>
          <p style={{ marginBottom: '40px', color: 'rgba(248, 245, 238, 0.6)' }}>
            Experience the culinary heritage of Dubai Restaurant. We recommend booking in advance to ensure availability in our main hall or private dining rooms.
          </p>

          <div className="contacts-list">
            <div className="contact-row">
              <div className="icon-box">📞</div>
              <div className="contact-info">
                <span className="info-label">Phone</span>
                <span className="info-value">+971 4 000 0000</span>
              </div>
            </div>
            <div className="contact-row">
              <div className="icon-box">📍</div>
              <div className="contact-info">
                <span className="info-label">Address</span>
                <span className="info-value">Downtown Dubai, near Burj Khalifa</span>
              </div>
            </div>
            <div className="contact-row">
              <div className="icon-box">🕒</div>
              <div className="contact-info">
                <span className="info-label">Hours</span>
                <span className="info-value">Daily 12PM–1AM, Friday Brunch 1–5PM</span>
              </div>
            </div>
            <div className="contact-row">
              <div className="icon-box">✉️</div>
              <div className="contact-info">
                <span className="info-label">Email</span>
                <span className="info-value">reservations@dubairestaurant.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="reservation-right">
          {submitted ? (
            <div className="confirm-wrapper">
              <div className="confirm-text">
                Thank you, {formData.firstName}. Your table for {formData.guests} is <em>reserved</em>.
              </div>
              <div className="confirm-subtext">
                We look forward to welcoming you on {formData.date} at {formData.time}. A confirmation summary has been sent to {formData.email}.
              </div>
              <button 
                type="button"
                className="btn btn-gold" 
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    firstName: '',
                    lastName: '',
                    phone: '',
                    email: '',
                    date: '',
                    time: '7:30 PM',
                    guests: '2 Guests',
                    occasion: 'None',
                    requests: ''
                  });
                }}
              >
                Book Another Table
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="reservation-form">
              <div className="fields-row">
                <div className="input-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter first name"
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="fields-row">
                <div className="input-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+971 50 000 0000"
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="fields-row">
                <div className="input-group">
                  <label htmlFor="date">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="time">Time</label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  >
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="1:30 PM">1:30 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="2:30 PM">2:30 PM</option>
                    <option value="6:00 PM">6:00 PM</option>
                    <option value="6:30 PM">6:30 PM</option>
                    <option value="7:00 PM">7:00 PM</option>
                    <option value="7:30 PM">7:30 PM</option>
                    <option value="8:00 PM">8:00 PM</option>
                    <option value="8:30 PM">8:30 PM</option>
                    <option value="9:00 PM">9:00 PM</option>
                    <option value="9:30 PM">9:30 PM</option>
                    <option value="10:00 PM">10:00 PM</option>
                    <option value="10:30 PM">10:30 PM</option>
                    <option value="11:00 PM">11:00 PM</option>
                    <option value="11:30 PM">11:30 PM</option>
                  </select>
                </div>
              </div>

              <div className="fields-row">
                <div className="input-group">
                  <label htmlFor="guests">Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5 Guests">5 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="7 Guests">7 Guests</option>
                    <option value="8+ Guests">8+ Guests</option>
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="occasion">Occasion</label>
                  <select
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                  >
                    <option value="None">None</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Business Dinner">Business Dinner</option>
                    <option value="Date Night">Date Night</option>
                    <option value="Family Gathering">Family Gathering</option>
                    <option value="Special Celebration">Special Celebration</option>
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="requests">Special Requests</label>
                <textarea
                  id="requests"
                  name="requests"
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="Any dietary restrictions, seat preferences, or celebration notes..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-gold reservation-submit">
                Submit Reservation Request
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-column">
            <a href="#" className="footer-brand">Dubai Restaurant</a>
            <p className="footer-tagline">
              Reviving ancestral recipes with a premium touch of modern luxury in the heart of Dubai.
            </p>
            <div className="footer-social-strip">
              <a href="#" className="social-button" aria-label="Instagram">IG</a>
              <a href="#" className="social-button" aria-label="Facebook">FB</a>
              <a href="#" className="social-button" aria-label="Twitter">X</a>
              <a href="#" className="social-button" aria-label="YouTube">YT</a>
            </div>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Explore</h4>
            <ul className="footer-links-list">
              <li><a href="#menu">The Menu</a></li>
              <li><a href="#experience">The Experience</a></li>
              <li><a href="#gallery">The Gallery</a></li>
              <li><a href="#about">Our Story</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Locations</h4>
            <ul className="footer-links-list">
              <li><a href="#contact">Downtown Dubai</a></li>
              <li><a href="#contact">Private Dining</a></li>
              <li><a href="#contact">Catering Services</a></li>
              <li><a href="#contact">Shisha Lounge</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-col-title">Contact</h4>
            <ul className="footer-links-list">
              <li><a href="tel:+97140000000">T: +971 4 000 0000</a></li>
              <li><a href="mailto:reservations@dubairestaurant.com">E: reservations@dubairestaurant.com</a></li>
              <li><a href="#contact">Downtown, Dubai, UAE</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            © {new Date().getFullYear()} Dubai Restaurant. All Rights Reserved.
          </div>
          <div className="footer-certs">
            <span>Halal Certified</span>
            <span>ISO 22000</span>
            <span>Fully Licensed</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
