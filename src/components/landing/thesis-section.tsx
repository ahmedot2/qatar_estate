
"use client";

import Image from "next/image";
import ScrollReveal from "../scroll-reveal";
import { useEffect } from "react";

const thesisPoints = [
  {
    id: "demographic-dividend",
    title: "Demographic Dividend",
    description: "Young, urbanizing populations creating immense, fundamental demand.",
    dataPoint: "Data Point: Egypt Population: 112.7M // Saudi Arabia: >70% Under 40",
    image: "/images/thesis-demographic-dividend.png",
    aiHint: "vibrant urban population"
  },
  {
    id: "economic-diversification",
    title: "Economic Diversification",
    description: "Aggressive, state-led investment fueling robust non-oil GDP growth.",
    dataPoint: "Data Point: UAE Non-Oil GDP: Surged 5.9% in 2023",
    image: "/images/thesis-economic-diversification.png",
    aiHint: "modern industry"
  },
  {
    id: "global-capital-magnet",
    title: "Global Capital Magnet",
    description: "The GCC's 'safe haven' status is attracting unprecedented foreign capital and talent.",
    dataPoint: "Projected Nonresident Inflows: $202B by 2025",
    image: "/images/thesis-global-capital.png",
    aiHint: "global finance"
  },
  {
    id: "geopolitical-resilience",
    title: "Geopolitical Resilience",
    description: "Strong financial buffers and a strategic pivot towards regional trade provide insulation from external shocks, creating unique domestic investment avenues.",
    dataPoint: "",
    image: "/images/thesis-geopolitical-resilience.png",
    aiHint: "resilient architecture"
  }
];

export default function ThesisSection() {

  useEffect(() => {
    ['geopolitical-resilience', 'global-capital-magnet', 'demographic-dividend'].forEach(id => {
      const imageElement = document.getElementById(`${id}-image`) as HTMLImageElement;
      const point = thesisPoints.find(p => p.id === id);
      if (imageElement && point) {
        imageElement.src = `${point.image}?v=${new Date().getTime()}`;
      }
    });
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mb-24">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8">
            The Thesis
          </h2>
          <div className="text-lg space-y-4 text-balance">
             <ScrollReveal textClassName="text-lg text-balance">
              A unique confluence of ambitious economic diversification, demographic tailwinds, and pro-investment reforms is reshaping the MENA real estate landscape. Passive investment is no longer sufficient.
            </ScrollReveal>
             <ScrollReveal textClassName="text-lg text-balance">
              ESTATE is engineered to actively capture this once-in-a-generation value creation opportunity, built on a foundation of profound, synchronized growth.
            </ScrollReveal>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col">
        {thesisPoints.map((point, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-2">
            <div className={`relative aspect-square ${index % 2 === 0 ? 'md:order-last' : ''}`}>
               {point.id === 'geopolitical-resilience' || point.id === 'global-capital-magnet' || point.id === 'demographic-dividend' ? (
                  <img
                    id={`${point.id}-image`}
                    alt={point.title}
                    className="w-full h-full object-cover"
                    data-ai-hint={point.aiHint}
                  />
               ) : (
                 <Image
                    src={point.image}
                    alt={point.title}
                    fill
                    objectFit="cover"
                    data-ai-hint={point.aiHint}
                  />
               )}
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                <div className="max-w-md">
                  <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">{point.title}</h3>
                  <ScrollReveal textClassName="text-lg md:text-xl text-balance">
                    {point.description}
                  </ScrollReveal>
                  {point.dataPoint && (
                     <p className="mt-4 text-sm md:text-base text-muted-foreground"><strong>Data Point:</strong> {point.dataPoint}</p>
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
