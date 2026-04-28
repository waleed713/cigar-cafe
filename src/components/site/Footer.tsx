export const Footer = () => {
  return (
    <footer className="border-t border-border bg-onyx pt-20 pb-10">
      <div className="container-luxe">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <h3 className="font-display text-3xl gold-text mb-4">Emberleaf</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              A private cigar boutique and lounge, curating the world's finest hand-rolled
              tobacco since 1924.
            </p>
            <div className="flex gap-3">
              {["fa-instagram", "fa-x-twitter", "fa-facebook-f", "fa-pinterest-p"].map((i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={i}
                  className="w-10 h-10 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold transition-colors"
                >
                  <i className={`fa-brands ${i}`} />
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: "Boutique",
              links: ["New Arrivals", "Cuban Selection", "Limited Edition", "Reserve", "Accessories"],
            },
            {
              title: "The House",
              links: ["Our Story", "The Lounge", "Membership", "Private Events", "Journal"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gold mb-6">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-muted-foreground hover:text-cream transition-colors text-sm">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-gold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <i className="bi bi-geo-alt-fill text-gold mt-1" />
                <span>14 Old Burlington Street<br />Mayfair, London W1S 3BG</span>
              </li>
              <li className="flex gap-3">
                <i className="bi bi-telephone-fill text-gold mt-1" />
                <span>+44 20 7946 0000</span>
              </li>
              <li className="flex gap-3">
                <i className="bi bi-envelope-fill text-gold mt-1" />
                <span>concierge@emberleaf.co</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Emberleaf Cigar Lounge. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-gold transition-colors">Age Verification</a>
          </div>
        </div>
        <p className="mt-6 text-[10px] tracking-[0.25em] uppercase text-muted-foreground/60 text-center">
          Tobacco products are intended for adults aged 21+. Please enjoy responsibly.
        </p>
      </div>
    </footer>
  );
};
