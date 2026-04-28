const reviews = [
  {
    quote:
      "Stepping into Emberleaf is like stepping out of the century. The Réserve du Maître is, quite simply, the finest cigar I have smoked in twenty years.",
    name: "Alistair Whitmore",
    title: "Author & Critic",
  },
  {
    quote:
      "An impeccable humidor, a perfectly poured cognac, and the kind of silence you only find in places that respect their craft. Unmatched.",
    name: "Eleanora Vance",
    title: "Sommelier, The Carlyle",
  },
  {
    quote:
      "Their limited edition Noir is a revelation — woven cedar, dark cocoa, and a finish that lingers like a good memory.",
    name: "Marcus Delaney",
    title: "Connoisseur Society",
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container-luxe">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow mb-4 flex items-center justify-center gap-3">
            <span className="gold-divider" /> Testimonials <span className="gold-divider" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cream">
            Voices from the <span className="italic gold-text">salon.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="relative p-8 md:p-10 bg-card border border-border rounded-sm hover:border-gold/40 transition-colors duration-500"
            >
              <i className="fa-solid fa-quote-left text-gold/40 text-3xl mb-6 block" />
              <blockquote className="text-cream/90 font-display text-xl leading-relaxed italic mb-8">
                "{r.quote}"
              </blockquote>
              <div className="flex items-center gap-1 text-gold mb-4 text-sm">
                {Array.from({ length: 5 }).map((_, i) => (
                  <i key={i} className="fa-solid fa-star" />
                ))}
              </div>
              <figcaption>
                <div className="font-display text-lg text-cream">{r.name}</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground mt-1">
                  {r.title}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
