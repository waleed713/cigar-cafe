const categories = [
  { name: "Premium", count: 48, icon: "fa-solid fa-crown" },
  { name: "Cuban", count: 26, icon: "fa-solid fa-fire" },
  { name: "Limited Edition", count: 12, icon: "fa-solid fa-gem" },
  { name: "Reserve", count: 19, icon: "fa-solid fa-award" },
];

export const Categories = () => {
  return (
    <section id="categories" className="py-24 md:py-32 bg-charcoal/60 border-y border-border/60">
      <div className="container-luxe">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow mb-4 flex items-center justify-center gap-3">
            <span className="gold-divider" /> Categories <span className="gold-divider" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cream">
            Explore by <span className="italic gold-text">Provenance.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c) => (
            <a
              key={c.name}
              href="#"
              className="group relative p-8 md:p-10 border border-border bg-onyx/50 rounded-sm overflow-hidden transition-all duration-500 hover:border-gold/60 hover:-translate-y-1"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                   style={{ background: "var(--gradient-radial)" }} />
              <div className="relative">
                <i className={`${c.icon} text-3xl md:text-4xl text-gold mb-6 block`} />
                <h3 className="font-display text-2xl md:text-3xl text-cream mb-2">{c.name}</h3>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {c.count} Selections
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  Discover <i className="fa-solid fa-arrow-right text-[10px]" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
