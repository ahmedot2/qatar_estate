
export default function StrategyIntroSection() {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex flex-col justify-center text-foreground overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover"
            poster="https://placehold.co/1920x1080.png"
            data-ai-hint="data visualization animation"
        >
          <source src="/videos/strategy-background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="max-w-4xl">
          <div className="animate-fade-in-slow text-left">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
              Strategic Allocation
            </h2>
             <p className="mt-4 max-w-2xl text-lg text-balance">
              Strategic allocation across key MENA markets to optimize for growth, stability, and long-term value creation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
