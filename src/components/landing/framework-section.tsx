
"use client";

import { useState, useEffect, useRef } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileSearch, Sparkles, ShieldCheck, Leaf } from "lucide-react";
import { cn } from '@/lib/utils';

const frameworkPillars = [
  {
    id: "item-1",
    icon: FileSearch,
    title: "DUE DILIGENCE",
    content: [
      "Macro-Driven Sourcing Aligned with National Visions",
      "Rigorous Financial Underwriting (IRR, MOIC)",
      "On-the-Ground Market Validation",
      "Comprehensive Technical & Legal Review"
    ],
  },
  {
    id: "item-2",
    icon: Sparkles,
    title: "VALUE CREATION",
    content: [
      "Active Asset Management, Not Passive Ownership",
      "PropTech for Operational Efficiency & Cost Reduction",
      "Strategic Repositioning to Elevate Asset Class",
      "Integrated Brokerage for Optimal Occupancy & Exits"
    ],
  },
  {
    id: "item-3",
    icon: ShieldCheck,
    title: "RISK MANAGEMENT",
    content: [
      "Geographic & Asset-Class Diversification",
      "Deep Local Partnerships & In-House Legal Expertise",
      "Focus on Resilient 'Safe Haven' GCC Markets",
      "Tier-1 Developer Partnerships & Rigorous Monitoring"
    ],
  },
  {
    id: "item-4",
    icon: Leaf,
    title: "ESG INTEGRATION",
    content: [
      "Prioritizing Green Building Certifications (LEED, Estidama)",
      "Investing in Livability, Wellness & Community Impact",
      "Transparent Reporting Aligned with GRESB, TCFD",
      "A Core Driver of Asset Resilience & Financial Performance"
    ],
  }
];

export default function FrameworkSection() {
  const [activeItem, setActiveItem] = useState(frameworkPillars[0].id);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-id');
            if (id) {
              setActiveItem(id);
            }
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
      }
    );

    pillarRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      pillarRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-left mb-16 max-w-4xl">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
            Our Integrated Framework
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-balance">
            A disciplined framework designed to unlock value and mitigate risk at every stage of the investment lifecycle.
          </p>
        </div>
        
        <Accordion type="single" value={activeItem} onValueChange={setActiveItem} collapsible className="w-full max-w-5xl">
          {frameworkPillars.map((pillar, index) => (
             <div key={pillar.id} ref={el => pillarRefs.current[index] = el} data-id={pillar.id}>
                <AccordionItem value={pillar.id} className={cn("border-border/20 transition-opacity duration-300", activeItem !== pillar.id && "opacity-50")}>
                  <AccordionTrigger>
                    <div className="flex items-center space-x-6 text-left">
                      <pillar.icon className="w-10 h-10 text-foreground" />
                      <h3 className="text-2xl lg:text-3xl font-semibold tracking-tight text-foreground">{pillar.title}</h3>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pl-[76px]">
                    <ul className="space-y-2 list-disc pl-5 pt-2">
                      {pillar.content.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
             </div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
