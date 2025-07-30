import Image from "next/image";
import { Table, TableBody, TableCell, TableRow, TableHead, TableHeader } from "@/components/ui/table";

const partnershipData = {
  qiaMandate: [
    "Long-term, sustainable value creation.",
    "Diversification into high-growth emerging markets.",
    "Partnerships with best-in-class operators.",
    "Alignment with Qatar National Vision 2030."
  ],
  estateStrategy: [
    "7-10 year fund life targeting 18-22% IRR.",
    "Focused on Egypt, UAE, KSA, Qatar, Oman.",
    "On-the-ground team with deep regional expertise.",
    "ESG integration as a core strategic pillar."
  ]
};

export default function PartnershipSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-black text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Partners discussing architectural models"
          layout="fill"
          objectFit="cover"
          className="opacity-15"
          data-ai-hint="architects meeting"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-balance">
          Co-Architects of Regional Prosperity
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground text-lg">
          A partnership designed for synergistic growth, aligning the Qatar Investment Authority&apos;s global mandate with ESTATE Fund&apos;s regional expertise and strategic focus.
        </p>
      </div>

      <div className="relative z-10 container mx-auto px-4 mt-16">
        <div className="max-w-5xl mx-auto bg-black/30 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-white/10">
                <TableHead className="w-1/2 text-xl font-semibold text-white">QIA Mandate</TableHead>
                <TableHead className="w-1/2 text-xl font-semibold text-white">ESTATE Strategy</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {partnershipData.qiaMandate.map((_, index) => (
                <TableRow key={index} className="hover:bg-transparent border-b-0">
                  <TableCell className="align-top text-base text-muted-foreground py-3">
                    {partnershipData.qiaMandate[index]}
                  </TableCell>
                  <TableCell className="align-top text-base text-muted-foreground py-3">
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
