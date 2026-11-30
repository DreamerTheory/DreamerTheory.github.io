import { ParticleBackground } from '@/components/ParticleBackground';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { Marquee } from '@/components/Marquee';
import { FeaturedGames } from '@/components/FeaturedGames';
import { PhilosophySection } from '@/components/PhilosophySection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { useSpotlight } from '@/hooks/use-spotlight';
import { LiquidGlassDefs } from '@/components/LiquidGlassDefs';

const Index = () => {
  useSpotlight();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink">
      <LiquidGlassDefs />
      <ParticleBackground />
      <div className="grain" aria-hidden />
      <Navigation />

      <main className="relative">
        <HeroSection />
        <Marquee />
        <FeaturedGames />
        <PhilosophySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
