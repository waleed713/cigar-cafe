import { useState } from "react";

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-60"
        style={{ background: "var(--gradient-radial)" }}
      />
      <div className="container-luxe relative">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow mb-4 flex items-center justify-center gap-3">
            <span className="gold-divider" /> The Private List <span className="gold-divider" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-6">
            Receive our <span className="italic gold-text">monthly dossier.</span>
          </h2>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            Rare arrivals, members-only releases, and quiet invitations to the lounge.
            Delivered once a month — never more.
          </p>

          <form
            onSubmit={onSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
          >
            <div className="relative flex-1">
              <i className="fa-regular fa-envelope absolute left-5 top-1/2 -translate-y-1/2 text-gold/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@address.com"
                className="w-full bg-onyx/80 border border-border focus:border-gold rounded-sm pl-12 pr-4 py-4 text-cream placeholder:text-muted-foreground/60 focus:outline-none transition-colors"
              />
            </div>
            <button type="submit" className="btn-gold whitespace-nowrap">
              {sent ? (
                <>
                  <i className="fa-solid fa-check" /> Subscribed
                </>
              ) : (
                <>
                  Subscribe <i className="fa-solid fa-arrow-right" />
                </>
              )}
            </button>
          </form>
          <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground mt-6">
            Discretion guaranteed · Unsubscribe anytime
          </p>
        </div>
      </div>
    </section>
  );
};
