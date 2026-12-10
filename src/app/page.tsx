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
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <>
      {/* Hero with transparent navbar overlay */}
      <div style={{ position: 'relative' }}>
        <Reveal variant="down" delay={900} className="relative z-50">
          <Navbar />
        </Reveal>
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

      <Reveal variant="line-x" className="mx-10 h-px bg-white/[0.08]" />
      <Footer />
    </>
  );
}
