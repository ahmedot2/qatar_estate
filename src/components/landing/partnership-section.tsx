"use client";

import { Table, TableBody, TableCell, TableRow, TableHead, TableHeader } from "@/components/ui/table";
import TextType from "../text-type";
import { useState, useEffect } from "react";

const partnershipData = {
  qiaMandate: [
    "Economic Diversification",
    "Long-Term Value Creation",
    "Supporting Regional Growth",
    "Investing in Real Assets",
    "Commitment to Sustainability"
  ],
  estateStrategy: [
    "Fueling non-oil growth sectors across the region.",
    "A 7-10 year horizon focused on sustainable appreciation.",
    "Investing directly in the infrastructure of key partners.",
    "A pure-play on tangible, inflation-hedging real estate.",
    "ESG is integrated into our core investment thesis."
  ]
};

export default function PartnershipSection() {
  const partnershipText = "A partnership designed for synergistic growth, aligning the Qatar Investment Authority's global mandate with ESTATE Fund's regional expertise and strategic focus.";
  const [bgImageUrl, setBgImageUrl] = useState('');

  useEffect(() => {
    // This runs only on the client, after the component has mounted.
    // Appending a timestamp busts the cache definitively.
    setBgImageUrl(`/images/partnership-background.png?t=${new Date().getTime()}`);
  }, []);
  
  return (
    <section className="relative py-24 sm:py-32 bg-background text-foreground">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-10 transition-opacity duration-500"
        style={{ 
          backgroundImage: bgImageUrl ? `url('${bgImageUrl}')` : 'none',
          opacity: bgImageUrl ? 0.1 : 0
        }}
        data-ai-hint="architects meeting"
      >
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-background/50 to-background/80"></div>

      <div className="relative z-10 container mx-auto px-4 text-left">
        <div className="max-w-4xl">
            <div className="mt-4 max-w-3xl text-lg text-balance">
              <TextType 
                text={partnershipText}
                as="p"
                typingSpeed={20}
                startOnVisible={true}
                loop={false}
              />
            </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 mt-16">
        <div className="max-w-6xl bg-transparent backdrop-blur-md border border-border/10 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-border/10">
                <TableHead className="w-1/2 text-xl font-semibold text-foreground">QIA Mandate</TableHead>
                <TableHead className="w-1/2 text-xl font-semibold text-foreground">ESTATE Strategy</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {partnershipData.qiaMandate.map((_, index) => (
                <TableRow key={index} className="hover:bg-transparent border-b-0">
                  <TableCell className="align-top text-base py-3 text-foreground font-medium">
                    {partnershipData.qiaMandate[index]}
                  </TableCell>
                  <TableCell className="align-top text-base py-3">
                    {partnershipData.estateStrategy[index]}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
