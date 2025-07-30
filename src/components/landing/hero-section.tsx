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
    <section className="relative h-screen min-h-[800px] flex flex-col justify-center items-center text-center text-foreground overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Abstract architectural background"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          priority
          data-ai-hint="brutalist concrete"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
        <h1 className="text-8xl md:text-[180px] font-bold tracking-tighter leading-none animate-fade-in-slow">
          ESTATE
        </h1>
        <p className="mt-4 text-xl md:text-2xl max-w-2xl text-balance animate-fade-in-delay">
          Unlocking Value in MENA&apos;s Growth Corridors
        </p>
      </div>

      <div className="relative z-10 container mx-auto px-4 mt-16 md:mt-24">
        <h2 className="text-lg uppercase tracking-widest text-muted-foreground mb-6">Fund at a Glance:</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center p-4 border border-border/10 rounded-lg bg-background/20 backdrop-blur-sm">
              <p className="text-4xl md:text-6xl font-bold tracking-tighter">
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
    </section>
  );
}
