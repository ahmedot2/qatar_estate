"use client";

import { useRef, useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"


const markets = [
  {
    name: 'Egypt',
    title: 'The Resurgent Giant',
    image: 'https://placehold.co/1920x1080.png',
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
    image: 'https://placehold.co/1920x1080.png',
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
    image: 'https://placehold.co/1920x1080.png',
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
    image: 'https://placehold.co/1920x1080.png',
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
    image: 'https://placehold.co/1920x1080.png',
    aiHint: 'Oman landscape modern',
    data: [
      { metric: 'Economic Driver', value: 'Vision 2040' },
      { metric: 'Expat Population Growth', value: '+33% Spike (by 2023)' },
      { metric: 'Market Dynamic', value: 'Lower Entry Threshold' },
    ],
  },
];

const MarketsSection = () => {
  const [api, setApi] = useState<CarouselApi>()
  const [scrollProgress, setScrollProgress] = useState(0)

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return
    const progress = Math.max(0, Math.min(1, api.scrollProgress()))
    setScrollProgress(progress * 100)
  }, [])

  useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("select", onSelect)
    api.on("reInit", onSelect)
  }, [api, onSelect])


  return (
    <section className="bg-background">
      <div className="container mx-auto px-4 pt-16 text-left">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">Deep Dive</h2>
      </div>

      <Carousel setApi={setApi} className="w-full group" opts={{loop: true}}>
        <CarouselContent className="-ml-0">
          {markets.map((market, index) => (
            <CarouselItem key={index} className="pl-0 relative h-[70vh] md:h-[80vh]">
              <div className="p-1 h-full w-full">
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <Image
                      src={market.image}
                      alt={market.title}
                      layout="fill"
                      objectFit="cover"
                      className="opacity-20"
                      data-ai-hint={market.aiHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="relative z-10 container mx-auto px-4 w-full">
                      <Card className="bg-transparent backdrop-blur-sm border-0 md:border-l-2 border-border/20 rounded-none md:max-w-md lg:max-w-lg">
                          <CardContent className="p-0 md:pl-12">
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
                          </CardContent>
                      </Card>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="container mx-auto px-4 py-10">
          <div className="w-full h-1 bg-border/20 rounded-full">
              <div 
                  className="h-1 bg-foreground rounded-full transition-all duration-300" 
                  style={{ width: `${scrollProgress}%` }}
              ></div>
          </div>
      </div>
    </section>
  );
};

export default MarketsSection;
