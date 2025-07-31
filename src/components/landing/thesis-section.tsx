import Image from "next/image";

const thesisPoints = [
  {
    title: "Demographic Dividend",
    description: "Young, urbanizing populations creating immense, fundamental demand.",
    dataPoint: "Data Point: Egypt Population: 112.7M // Saudi Arabia: >70% Under 40",
    image: "/images/thesis-demographic-dividend.png",
    aiHint: "city crowd"
  },
  {
    title: "Economic Diversification",
    description: "Aggressive, state-led investment fueling robust non-oil GDP growth.",
    dataPoint: "Data Point: UAE Non-Oil GDP: Surged 5.9% in 2023",
    image: "/images/thesis-economic-diversification.png",
    aiHint: "modern industry"
  },
  {
    title: "Global Capital Magnet",
    description: "The GCC's 'safe haven' status is attracting unprecedented foreign capital and talent.",
    dataPoint: "Projected Nonresident Inflows: $202B by 2025",
    image: "/images/thesis-global-capital.png",
    aiHint: "global finance"
  },
  {
    title: "Geopolitical Resilience",
    description: "Strong financial buffers and a strategic pivot towards regional trade provide insulation from external shocks, creating unique domestic investment avenues.",
    dataPoint: "",
    image: "/images/thesis-geopolitical-resilience.png",
    aiHint: "resilient architecture"
  }
];

export default function ThesisSection() {
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mb-24">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8">
            The Thesis
          </h2>
          <div className="text-lg space-y-4 text-balance">
            <p>
              A unique confluence of ambitious economic diversification, demographic tailwinds, and pro-investment reforms is reshaping the MENA real estate landscape. Passive investment is no longer sufficient.
            </p>
            <p>
              ESTATE is engineered to actively capture this once-in-a-generation value creation opportunity, built on a foundation of profound, synchronized growth.
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col">
        {thesisPoints.map((point, index) => (
          <div key={index} className="relative min-h-[60vh] lg:min-h-[80vh] flex items-center justify-center">
             <Image
                src={point.image}
                alt={point.title}
                layout="fill"
                objectFit="cover"
                className="opacity-20"
                data-ai-hint={point.aiHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              <div className="relative z-10 container mx-auto px-4 w-full">
                <div className={`max-w-2xl ${index % 2 === 0 ? 'ml-auto text-right' : 'mr-auto text-left'}`}>
                  <h3 className="text-4xl md:text-6xl font-bold text-foreground mb-4 tracking-tight" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>{point.title}</h3>
                  <p className="text-lg md:text-xl text-balance text-white" style={{textShadow: '1px 1px 6px rgba(0,0,0,0.7)'}}>
                    {point.description}
                  </p>
                  {point.dataPoint && (
                     <p className="mt-4 text-sm md:text-base text-muted-foreground" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.7)'}}><strong>Data Point:</strong> {point.dataPoint}</p>
                  )}
                </div>
              </div>
          </div>
        ))}
      </div>
       <div className="container mx-auto px-4">
          <div className="w-full h-px bg-border/20 mt-32"></div>
       </div>
    </section>
  );
}
