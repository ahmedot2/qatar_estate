import Image from "next/image";

export default function ThesisSection() {
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
            The Strategic Imperative
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16">
          <div className="lg:col-span-2 space-y-8 text-lg text-muted-foreground">
            <div>
              <p>
                A unique confluence of ambitious economic diversification, demographic tailwinds, and pro-investment reforms is reshaping the MENA real estate landscape. Passive investment is no longer sufficient.
              </p>
              <br/>
              <p>
                ESTATE is engineered to actively capture this once-in-a-generation value creation opportunity, built on a foundation of profound, synchronized growth.
              </p>
            </div>
            <div className="space-y-6 border-l-2 border-border/20 pl-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Demographic Dividend</h3>
                  <p>
                    Young, urbanizing populations creating immense, fundamental demand.<br/>
                    <span className="font-bold">Data Point: Egypt Population: 112.7M // Saudi Arabia: >70% Under 40</span>
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Economic Diversification</h3>
                  <p>
                    Aggressive, state-led investment fueling robust non-oil GDP growth.<br/>
                     <span className="font-bold">Data Point: UAE Non-Oil GDP: Surged 5.9% in 2023</span>
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Global Capital Magnet</h3>
                  <p>
                    The GCC&apos;s &apos;safe haven&apos; status is attracting unprecedented foreign capital and talent.<br/>
                    <span className="font-bold">Data Point: Projected Nonresident Inflows: $202 Billion by 2025</span>
                  </p>
                </div>
                 <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Geopolitical Resilience</h3>
                  <p>
                    Strong financial buffers and a strategic pivot towards regional trade provide insulation from external shocks, creating unique domestic investment avenues.
                  </p>
                </div>
            </div>
          </div>
          <div className="lg:col-span-3 h-[600px] lg:h-auto lg:sticky top-24">
            <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl shadow-primary/5">
                <Image
                    src="https://placehold.co/800x1200.png"
                    alt="Stark, vertically-oriented black and white architectural photograph"
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 ease-in-out hover:scale-105"
                    data-ai-hint="architectural detail"
                />
                 <div className="absolute inset-0 bg-background/10"></div>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-border/20 mt-32"></div>
      </div>
    </section>
  );
}
