import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import EventsSection from '@/components/EventsSection';
import CircuitSection from '@/components/CircuitSection';
import ExperiencesSection from '@/components/ExperiencesSection';
import CollectionSection from '@/components/CollectionSection';
import NewsSection from '@/components/NewsSection';
import NewsletterSection from '@/components/NewsletterSection';
import PartnersSection from '@/components/PartnersSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Hero with transparent navbar overlay */}
      <div style={{ position: 'relative' }}>
        <Navbar />
        <HeroSection />
      </div>

      <main>
        <EventsSection />
        <CircuitSection />
        <ExperiencesSection />
        <CollectionSection />
        <NewsSection />
        <NewsletterSection />
        <PartnersSection />
      </main>

      <hr className="border-white/[0.08] mx-10" />
      <Footer />
    </>
  );
}
