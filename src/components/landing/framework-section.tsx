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
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
            Our Integrated Framework
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            A disciplined framework designed to unlock value and mitigate risk at every stage of the investment lifecycle.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {frameworkPillars.map((pillar) => (
            <AccordionItem key={pillar.value} value={pillar.value} className="border-b-0">
              <AccordionTrigger className="text-left hover:no-underline">
                <div className="flex flex-col items-start space-y-4">
                  <pillar.icon className="w-10 h-10 text-foreground" />
                  <h3 className="text-2xl font-semibold tracking-tight">{pillar.title}</h3>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 text-muted-foreground list-disc pl-5 pt-2">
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
