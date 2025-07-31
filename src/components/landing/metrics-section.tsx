import Image from 'next/image';
import AnimatedCounter from '../animated-counter';

const metrics = [
  { value: 1, label: "Fund Size (AUM)", symbol: "$", postSymbol: " Billion", decimals: 0, image: "https://placehold.co/600x600.png", aiHint: "abstract architecture" },
  { value: 18, label: "Target IRR (Net)", symbol: "", postSymbol: "% - 22%", decimals: 0, image: "https://placehold.co/600x600.png", aiHint: "architectural detail" },
  { value: 2.0, label: "Target Equity Multiple", symbol: "", postSymbol: "x - 2.5x", decimals: 1, image: "https://placehold.co/600x600.png", aiHint: "modern building" },
  { value: 7, label: "Investment Horizon", symbol: "", postSymbol: " - 10 Years", decimals: 0, image: "https://placehold.co/600x600.png", aiHint: "building facade" },
];

export default function MetricsSection() {
  return (
    <section className="bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {metrics.map((metric, index) => (
          <div key={index} className="relative aspect-square flex items-center justify-center text-center text-white p-8">
            <Image
              src={metric.image}
              alt={metric.label}
              layout="fill"
              objectFit="cover"
              className="opacity-20"
              data-ai-hint={metric.aiHint}
            />
             <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative z-10">
              <h3 className="text-5xl md:text-7xl font-bold tracking-tighter">
                {metric.symbol}
                <AnimatedCounter 
                  targetValue={metric.value * (metric.decimals ? 10 : 1)} 
                />
                {metric.postSymbol}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground uppercase tracking-widest">{metric.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
