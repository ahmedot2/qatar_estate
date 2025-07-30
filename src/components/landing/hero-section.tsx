import Image from 'next/image';
import AnimatedCounter from '../animated-counter';

const metrics = [
  { value: 1, label: "Fund Size (AUM)", symbol: "$", postSymbol: " Billion" },
  { value: 18, label: "Target IRR (Net)", symbol: "", postSymbol: "% - 22%" },
  { value: 2.0, label: "Target Equity Multiple", symbol: "", postSymbol: "x - 2.5x", decimals: 1 },
  { value: 7, label: "Investment Horizon", symbol: "", postSymbol: " - 10 Years" },
];

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[900px] flex flex-col justify-center text-foreground overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-20"
            poster="https://placehold.co/1920x1080.png"
            data-ai-hint="light on concrete"
        >
          {/* Replace with actual video file */}
          {/* <source src="/videos/hero-background.mp4" type="video/mp4" /> */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="animate-fade-in-slow">
            <h1 className="text-8xl md:text-[180px] font-bold tracking-tighter leading-none">
              ESTATE
            </h1>
            <p className="mt-4 text-xl md:text-2xl max-w-2xl text-balance">
              Unlocking Value in MENA&apos;s Growth Corridors
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 mt-24 w-full">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg uppercase tracking-widest text-muted-foreground/80 mb-6">Fund at a Glance:</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="p-4 border-t border-border/20">
                <p className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground">
                  {metric.symbol}
                  <AnimatedCounter 
                    targetValue={metric.value * (metric.decimals ? 10 : 1)} 
                    startVisible={true} 
                  />
                  {metric.postSymbol}
                </p>
                <p className="mt-2 text-sm text-muted-foreground uppercase tracking-widest">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
