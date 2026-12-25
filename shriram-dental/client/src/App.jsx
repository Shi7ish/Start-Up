import { useState } from 'react';
import { clinic } from './content.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import About from './components/About.jsx';
import Reviews from './components/Reviews.jsx';
import Visit from './components/Visit.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';
import MobileBar from './components/MobileBar.jsx';

export default function App() {
  const [concern, setConcern] = useState('');

  return (
    <div className="bg-white font-sans text-ink antialiased pb-24 md:pb-0">
      <Header />
      <main>
        <Hero concern={concern} onPick={setConcern} />
        <Services />
        <About />
        {clinic.reviews.length > 0 && <Reviews />}
        <Visit />
        <Booking concern={concern} onConcern={setConcern} />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}
