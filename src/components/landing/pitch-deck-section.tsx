
export default function PitchDeckSection() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-16">
          THE PITCH
        </h2>
        <div className="relative aspect-video w-full max-w-6xl mx-auto overflow-hidden rounded-lg border border-border/10 shadow-2xl">
          <video 
              controls
              preload="metadata"
              className="w-full h-full object-cover"
              poster="https://placehold.co/1920x1080.png"
              data-ai-hint="business presentation"
          >
            <source src="/videos/pitch-deck.mp4#t=0.1" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}
