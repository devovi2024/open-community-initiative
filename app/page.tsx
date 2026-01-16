import HeroSection from '@/components/HeroSection';
import PurposeVisionSection from '@/components/PurposeVisionSection';
import StatsSection from '@/components/StatsSection';
import ContributeSection from '@/components/ContributeSection';
import FooterSection from '@/components/FooterSection';
import GlobeBackground from '@/components/GlobeBackground';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <GlobeBackground />
      <HeroSection />
      <PurposeVisionSection />
      <StatsSection />
      <ContributeSection />
      <FooterSection />
    </main>
  );
}