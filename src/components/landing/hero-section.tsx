import Image from 'next/image';
import AnimatedCounter from '../animated-counter';

const metrics = [
  { value: 1, label: "Billion Fund Size", symbol: "$" },
  { value: 20, label: "Target IRR", symbol: "%" },
  { value: 2.2, label: "Equity Multiple", symbol: "x", decimals: 1 },
  { value: 8, label: "Year Fund Term", symbol: " " },
];

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex flex-col justify-center items-center text-center text-white overflow-hidden">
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
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
        <h1 className="text-8xl md:text-[180px] font-bold tracking-tighter leading-none animate-fade-in-slow">
          ESTATE
        </h1>
        <p className="mt-4 text-xl md:text-2xl max-w-2xl text-balance animate-fade-in-delay">
          Unlocking Value in MENA&apos;s Growth Corridors
        </p>
      </div>

      <div className="relative z-10 container mx-auto px-4 mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center p-4 border border-white/10 rounded-lg bg-black/20 backdrop-blur-sm">
              <p className="text-4xl md:text-6xl font-bold tracking-tighter">
                {metric.symbol !== ' ' && metric.symbol}
                <AnimatedCounter targetValue={metric.value * (metric.decimals ? 10 : 1)} startVisible={true} />
                {metric.decimals && `.${(metric.value.toString().split('.')[1] || '').padEnd(metric.decimals, '0')}`}
                {metric.symbol === '%' && '%'}
                {metric.symbol === 'x' && 'x'}
              </p>
              <p className="mt-2 text-sm text-muted-foreground uppercase tracking-widest">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
