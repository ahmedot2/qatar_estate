import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileSearch, Sparkles, ShieldCheck, Leaf } from "lucide-react";

const frameworkPillars = [
  {
    icon: FileSearch,
    title: "DUE DILIGENCE",
    content: [
      "Macro-Driven Sourcing Aligned with National Visions",
      "Rigorous Financial Underwriting (IRR, MOIC)",
      "On-the-Ground Market Validation",
      "Comprehensive Technical & Legal Review"
    ],
    value: "item-1"
  },
  {
    icon: Sparkles,
    title: "VALUE CREATION",
    content: [
      "Active Asset Management, Not Passive Ownership",
      "PropTech for Operational Efficiency & Cost Reduction",
      "Strategic Repositioning to Elevate Asset Class",
      "Integrated Brokerage for Optimal Occupancy & Exits"
    ],
    value: "item-2"
  },
  {
    icon: ShieldCheck,
    title: "RISK MANAGEMENT",
    content: [
      "Geographic & Asset-Class Diversification",
      "Deep Local Partnerships & In-House Legal Expertise",
      "Focus on Resilient 'Safe Haven' GCC Markets",
      "Tier-1 Developer Partnerships & Rigorous Monitoring"
    ],
    value: "item-3"
  },
  {
    icon: Leaf,
    title: "ESG INTEGRATION",
    content: [
      "Prioritizing Green Building Certifications (LEED, Estidama)",
      "Investing in Livability, Wellness & Community Impact",
      "Transparent Reporting Aligned with GRESB, TCFD",
      "A Core Driver of Asset Resilience & Financial Performance"
    ],
    value: "item-4"
  }
];

export default function FrameworkSection() {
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
        
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-5xl">
          {frameworkPillars.map((pillar) => (
            <AccordionItem key={pillar.value} value={pillar.value} className="border-border/20 transition-opacity duration-300 data-[state=closed]:opacity-50">
              <AccordionTrigger>
                <div className="flex items-center space-x-6 text-left">
                  <pillar.icon className="w-10 h-10 text-foreground" />
                  <h3 className="text-2xl lg:text-3xl font-semibold tracking-tight text-foreground">{pillar.title}</h3>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-[76px]">
                <ul className="space-y-2 list-disc pl-5 pt-2">
                  {pillar.content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
