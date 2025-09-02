import Image from 'next/image';
import AnimatedCounter from '../animated-counter';
import GradientText from '../gradient-text';

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[900px] flex flex-col justify-end text-foreground overflow-hidden pb-32">
      <div className="absolute inset-0 z-0 bg-black">
        <video 
            autoPlay 
            loop 
            muted 
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
            poster="https://placehold.co/1920x1080.png"
            data-ai-hint="light on concrete"
            style={{ transform: 'translateZ(0)' }}
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="animate-fade-in-slow text-left">
            <GradientText as="h1" className="text-8xl md:text-[180px] font-bold tracking-tighter leading-none -ml-1 md:-ml-2">
              ESTATE
            </GradientText>
            <p className="mt-4 text-xl md:text-2xl max-w-2xl text-balance">
              Unlocking Value in MENA&apos;s Growth Corridors
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
