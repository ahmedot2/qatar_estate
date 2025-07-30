import Image from "next/image";

export default function ThesisSection() {
  return (
    <section className="py-24 sm:py-32 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
            A Region Reimagined
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16">
          <div className="lg:col-span-2 space-y-24 text-lg text-muted-foreground">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">Why Now? The MENA Opportunity.</h3>
              <p>
                The Middle East and North Africa (MENA) is at an inflection point. Unprecedented economic diversification, demographic shifts, and pro-investment reforms are creating a fertile ground for strategic real estate investment.
              </p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">Demographic Tailwinds</h3>
              <p>
                With a population of over <span className="text-white font-bold">112.7 million</span>, Egypt alone represents a massive, youthful consumer base driving demand for residential, commercial, and logistics infrastructure.
              </p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">Capital Inflows & Government Vision</h3>
              <p>
                Projected capital inflows of over <span className="text-white font-bold">$202 Billion</span> into the region, coupled with visionary government projects like KSA's Vision 2030 and Egypt's New Administrative Capital, signal a long-term growth trajectory.
              </p>
            </div>
          </div>
          <div className="lg:col-span-3 h-[600px] lg:h-auto lg:sticky top-24">
            <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl shadow-white/5">
                <Image
                    src="https://placehold.co/800x1200.png"
                    alt="Stark, vertically-oriented black and white architectural photograph"
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 ease-in-out hover:scale-105"
                    data-ai-hint="architectural detail"
                />
                 <div className="absolute inset-0 bg-black/10"></div>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-white/20 mt-32"></div>
      </div>
    </section>
  );
}
