"use client";

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';

const markets = [
  {
    name: 'Egypt',
    title: 'The Resurgent Giant',
    image: 'https://placehold.co/1920x1080.png',
    aiHint: 'modern architecture Egypt',
    data: [
      { metric: 'Population Growth', value: '2.5% Annually' },
      { metric: 'Key Sector', value: 'Residential & Logistics' },
      { metric: 'Govt. Initiative', value: 'New Administrative Capital' },
    ],
  },
  {
    name: 'UAE',
    title: 'The Global Hub',
    image: 'https://placehold.co/1920x1080.png',
    aiHint: 'Dubai skyline night',
    data: [
      { metric: 'Economic Diversification', value: 'Non-oil sector 70%+' },
      { metric: 'Key Sector', value: 'Prime Commercial & Hospitality' },
      { metric: 'Foreign Investment', value: 'Top Regional Recipient' },
    ],
  },
  {
    name: 'KSA',
    title: 'The Visionary Kingdom',
    image: 'https://placehold.co/1920x1080.png',
    aiHint: 'futuristic architecture Riyadh',
    data: [
      { metric: 'Giga-Projects', value: 'NEOM, Red Sea Global' },
      { metric: 'Key Sector', value: 'Entertainment & Tourism' },
      { metric: 'Target', value: '100M Tourists by 2030' },
    ],
  },
   {
    name: 'Qatar',
    title: 'The LNG Powerhouse',
    image: 'https://placehold.co/1920x1080.png',
    aiHint: 'Doha modern architecture',
    data: [
      { metric: 'Wealth', value: 'Highest GDP per capita' },
      { metric: 'Key Sector', value: 'Luxury Retail & Offices' },
      { metric: 'Infrastructure', value: 'World Cup Legacy' },
    ],
  },
   {
    name: 'Oman',
    title: 'The Rising Star',
    image: 'https://placehold.co/1920x1080.png',
    aiHint: 'Oman landscape modern',
    data: [
      { metric: 'Vision 2040', value: 'Economic Modernization' },
      { metric: 'Key Sector', value: 'Integrated Tourism Complexes' },
      { metric: 'Investment Law', value: '100% Foreign Ownership' },
    ],
  },
];

const MarketsSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const content = contentRef.current;
    if (!scrollContainer || !content) return;

    const handleScroll = () => {
      const scrollLeft = content.scrollLeft;
      const slideWidth = window.innerWidth;
      const newIndex = Math.round(scrollLeft / slideWidth);
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    };

    content.addEventListener('scroll', handleScroll);
    return () => content.removeEventListener('scroll', handleScroll);
  }, [activeIndex]);

  const scrollToMarket = (index: number) => {
    if (contentRef.current) {
        const slideWidth = window.innerWidth;
        contentRef.current.scrollTo({
            left: index * slideWidth,
            behavior: 'smooth'
        });
    }
  };


  return (
    <section ref={scrollContainerRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div ref={contentRef} className="flex h-full w-full overflow-x-auto snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', 'msOverflowStyle': 'none' }}>
            {markets.map((market, index) => (
                <div key={index} className="flex-shrink-0 w-full h-full snap-start relative flex items-center justify-center">
                    <Image
                        src={market.image}
                        alt={market.title}
                        layout="fill"
                        objectFit="cover"
                        className="opacity-20"
                        data-ai-hint={market.aiHint}
                    />
                     <div className="absolute inset-0 bg-black/50" />
                    <div className="relative z-10 container mx-auto px-4">
                        <Card className="bg-black/50 backdrop-blur-md border-white/20">
                            <CardContent className="p-8 md:p-12">
                                <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">{market.name}: <span className="text-muted-foreground">{market.title}</span></h3>
                                <Table className="mt-8">
                                    <TableBody>
                                        {market.data.map((d, i) => (
                                            <TableRow key={i} className="border-white/10">
                                                <TableCell className="font-semibold text-lg">{d.metric}</TableCell>
                                                <TableCell className="text-right text-lg text-muted-foreground">{d.value}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            ))}
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
          {markets.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToMarket(index)}
              className={cn(
                'h-3 w-3 rounded-full transition-all duration-300',
                activeIndex === index ? 'bg-white w-6' : 'bg-white/30 hover:bg-white/50'
              )}
              aria-label={`Go to market ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketsSection;
