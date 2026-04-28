import aboutImg from "@/assets/about-lounge.jpg";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container-luxe grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-sm border border-border">
            <img
              src={aboutImg}
              alt="Interior of Emberleaf cigar lounge with leather seating and antique bar"
              width={1200}
              height={1400}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden md:flex absolute -bottom-10 -right-10 w-44 h-44 bg-gold text-primary-foreground flex-col items-center justify-center rounded-sm shadow-[var(--shadow-gold)]">
            <span className="font-display text-5xl leading-none">100</span>
            <span className="text-[10px] tracking-[0.3em] uppercase mt-2">Years of Craft</span>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4 flex items-center gap-3">
            <span className="gold-divider" /> Our Story
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream mb-8 leading-tight">
            A century of <br />
            <span className="italic gold-text">slow ceremony.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Founded above a quiet apothecary in 1924, Emberleaf began as a private smoking
            club for diplomats, writers, and restless dreamers. Four generations later, our
            humidor still answers to the same uncompromising standard — only the rarest
            leaves, aged on our own terms.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Every cigar in our collection is hand-selected by our master blenders, sourced
            from estates we have known for decades. Step inside, and time loosens its grip.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            {[
              { n: "240+", l: "Rare Blends" },
              { n: "32", l: "Estates" },
              { n: "4.9★", l: "Connoisseur Rating" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl md:text-4xl gold-text mb-1">{s.n}</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
