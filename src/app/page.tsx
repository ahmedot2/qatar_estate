import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import ThesisSection from '@/components/landing/thesis-section';
import StrategySection from '@/components/landing/strategy-section';
import MarketsSection from '@/components/landing/markets-section';
import FrameworkSection from '@/components/landing/framework-section';
import PartnershipSection from '@/components/landing/partnership-section';
import AiMockupSection from '@/components/landing/ai-mockup-section';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ThesisSection />
        <StrategySection />
        <MarketsSection />
        <FrameworkSection />
        <PartnershipSection />
        <AiMockupSection />
      </main>
      <Footer />
    </div>
  );
}
