import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import MetricsSection from '@/components/landing/metrics-section';
import StrategicImperativeSection from '@/components/landing/strategic-imperative-section';
import ThesisSection from '@/components/landing/thesis-section';
import StrategyIntroSection from '@/components/landing/strategy-intro-section';
import StrategySection from '@/components/landing/strategy-section';
import MarketsIntroSection from '@/components/landing/markets-intro-section';
import MarketsSection from '@/components/landing/markets-section';
import FrameworkIntroSection from '@/components/landing/framework-intro-section';
import FrameworkSection from '@/components/landing/framework-section';
import PartnershipIntroSection from '@/components/landing/partnership-intro-section';
import PartnershipSection from '@/components/landing/partnership-section';
import PitchDeckSection from '@/components/landing/pitch-deck-section';
import ContactIntroSection from '@/components/landing/contact-intro-section';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MetricsSection />
        <StrategicImperativeSection />
        <ThesisSection />
        <StrategyIntroSection />
        <StrategySection />
        <MarketsIntroSection />
        <MarketsSection />
        <FrameworkIntroSection />
        <FrameworkSection />
        <PartnershipIntroSection />
        <PartnershipSection />
        <PitchDeckSection />
        <ContactIntroSection />
      </main>
      <Footer />
    </div>
  );
}
