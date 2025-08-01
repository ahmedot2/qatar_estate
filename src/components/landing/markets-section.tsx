
"use client";

import Image from 'next/image';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';

const markets = [
  {
    name: 'Egypt',
    title: 'The Resurgent Giant',
    image: '/images/market-egypt.png',
    aiHint: 'modern architecture Egypt',
    data: [
      { metric: 'FDI Inflow', value: '$46.1 Billion (Past Year)' },
      { metric: 'Residential Price Surge', value: 'Up to +95% YoY' },
      { metric: 'Prime Rental Yields', value: '13.33%' },
    ],
  },
  {
    name: 'UAE',
    title: 'The Global Gateway',
    image: '/images/market-uae.png',
    aiHint: 'Dubai skyline night',
    data: [
      { metric: 'FDI Inflow (2023)', value: '$30.7 Billion' },
      { metric: 'Dubai Sales Growth', value: '+20% in 2024' },
      { metric: 'Industrial Rent Growth', value: '+28% YoY' },
    ],
  },
  {
    name: 'KSA',
    title: 'Visionary Transformation',
    image: '/images/market-ksa.png',
    aiHint: 'futuristic architecture Riyadh',
    data: [
      { metric: 'Riyadh Sales Growth', value: '+10% YoY (H1 2024)' },
      { metric: 'Riyadh Rental Yields', value: 'Avg. 8.89%' },
      { metric: 'Housing Shortfall', value: '1.5 Million Units' },
    ],
  },
   {
    name: 'Qatar',
    title: 'Post-World Cup Momentum',
    image: '/images/market-qatar.png',
    aiHint: 'Doha modern architecture',
    data: [
      { metric: 'Future GDP Growth', value: 'Forecast +14.2% (2027)' },
      { metric: 'Legal Framework', value: '100% Foreign Ownership (Designated Zones)' },
      { metric: 'Population Growth', value: '+2.8% Annually (Doha)' },
    ],
  },
   {
    name: 'Oman',
    title: 'Emerging Potential',
    image: '/images/market-oman.png',
    aiHint: 'Oman landscape modern',
    data: [
      { metric: 'Economic Driver', value: 'Vision 2040' },
      { metric: 'Expat Population Growth', value: '+33% Spike (by 2023)' },
      { metric: 'Market Dynamic', value: 'Lower Entry Threshold' },
    ],
  },
];

const MarketsSection = () => {
  // The animation is now handled entirely by CSS for better performance.
  // The outer div's height determines the scroll duration.
  // The inner `sticky` div contains the horizontal scrolling track.
  return (
    <section 
      className="relative bg-background" 
      style={{ height: `calc(100vh + ${markets.length - 1} * 100vw)` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div 
          className="flex h-full"
          style={{ 
            width: `${markets.length * 100}vw`,
            // This translates the container horizontally based on the parent's scroll position
            transform: `translateX(calc(-1 * (100% - 100vw) * (clamp(0, (100vh - 100%) / (100vh - 100%), 1))))`
          }}
        >
          {markets.map((market, index) => (
              <div key={index} className="relative w-screen h-screen flex-shrink-0">
                <div className="flex w-full h-full items-stretch flex-row">
                  <div className="relative w-1/2 h-full">
                     <Image
                        src={market.image}
                        alt={market.title}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={market.aiHint}
                    />
                     <div className="absolute inset-0 bg-black/10"></div>
                  </div>
                  <div className="w-1/2 h-full flex items-center justify-center p-8 md:p-12 lg:p-16">
                    <div className="max-w-md w-full">
                      <h3 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">{market.name}: <span className="text-muted-foreground">{market.title}</span></h3>
                      <Table className="mt-8">
                          <TableBody>
                              {market.data.map((d, i) => (
                                  <TableRow key={i} className="border-border/10">
                                      <TableCell className="font-semibold text-lg p-2 pl-0 text-foreground">{d.metric}</TableCell>
                                      <TableCell className="text-right text-lg text-muted-foreground p-2">{d.value}</TableCell>
                                  </TableRow>
                              ))}
                          </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketsSection;
