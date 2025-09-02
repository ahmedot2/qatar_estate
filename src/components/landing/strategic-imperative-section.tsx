
export default function StrategicImperativeSection() {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex flex-col justify-center text-foreground overflow-hidden">
      <div className="absolute inset-0 z-0 bg-black">
        <video 
            autoPlay 
            loop 
            muted 
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
            poster="https://placehold.co/1920x1080.png"
            data-ai-hint="abstract geometric animation"
        >
          <source src="/videos/strategic-imperative-background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="max-w-4xl">
          <div className="animate-fade-in-slow text-left">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
              A Region Reimagined
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
