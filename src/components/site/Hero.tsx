import heroImg from "@/assets/hero-lounge.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      <img
        src={heroImg}
        alt="Luxurious cigar lounge with leather chesterfield armchairs and golden ambient light"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
      <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />

      <div className="container-luxe relative z-10 pb-24 md:pb-32 pt-40">
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="gold-divider" />
            Est. 1924 — A Cigar Sanctuary
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-cream mb-8">
            Where Smoke <br />
            Becomes <span className="gold-text italic">Ritual.</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
            A curated boutique of the world's rarest hand-rolled cigars, paired with the
            unhurried ambiance of an old-world gentlemen's lounge.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#featured" className="btn-gold">
              Shop the Collection <i className="fa-solid fa-arrow-right" />
            </a>
            <a href="#about" className="btn-ghost-gold">
              <i className="fa-regular fa-circle-play" /> Explore the Lounge
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-3 text-gold/70">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="w-px h-12 bg-gradient-to-b from-gold/70 to-transparent" />
      </div>
    </section>
  );
};
