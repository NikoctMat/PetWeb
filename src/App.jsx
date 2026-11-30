import React, { lazy, Suspense, useMemo, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { TrustSection } from './components/sections/TrustSection';
import { TrustBanner } from './components/sections/TrustBanner';
import { ServicesSection } from './components/sections/ServicesSection';
import { AboutSection } from './components/sections/AboutSection';
import { VetSection } from './components/sections/VetSection';
import { ReviewsMarquee } from './components/sections/ReviewsMarquee';
import { JournalSection } from './components/sections/JournalSection';
import { AppointmentCTA } from './components/sections/AppointmentCTA';
import { BookingModal } from './components/booking/BookingModal';
import { ChatWidget } from './components/ui/ChatWidget';

const LazyCatPoC = lazy(() =>
  import('./components/hero/CatPoC').then((m) => ({ default: m.CatPoC }))
);

export default function App() {
  const isCatPoC = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('poc') === 'cat';
  }, []);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  if (isCatPoC) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#FAF7EF] p-8 text-sm text-[#71685E]">Loading 3D Cat PoC...</div>}>
        <LazyCatPoC />
      </Suspense>
    );
  }

  const openBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#171717]">
      <Navbar />

      <main>
        <HeroSection onBookClick={() => openBooking()} />
        <TrustSection />
        <TrustBanner />
        <ServicesSection onBookService={(serviceName) => openBooking(serviceName)} />
        <AboutSection />
        <VetSection />
        <ReviewsMarquee />
        <JournalSection />
        <AppointmentCTA onBookClick={() => openBooking()} />
      </main>

      <Footer />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialService={selectedService}
      />

      <ChatWidget onBookClick={() => openBooking()} />
    </div>
  );
}
