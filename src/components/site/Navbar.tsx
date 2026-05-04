import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const links = [
  { label: "Shop", href: "#featured" },
  { label: "Categories", href: "#categories" },
  { label: "Lounge", href: "#about" },
  { label: "Trending", href: "#trending" },
  { label: "Journal", href: "#testimonials" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-onyx/90 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container-luxe flex items-center justify-between">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 group"
        >
          <span className="text-2xl font-display font-semibold tracking-wide gold-text">
            Emberleaf
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button aria-label="Search" className="text-cream/80 hover:text-gold transition-colors">
            <i className="fa-solid fa-magnifying-glass" />
          </button>
          <button aria-label="Account" className="hidden sm:block text-cream/80 hover:text-gold transition-colors">
            <i className="fa-regular fa-user" />
          </button>
          <button
            onClick={openCart}
            aria-label="Cart"
            className="relative text-cream/80 hover:text-gold transition-colors"
          >
            <i className="fa-solid fa-bag-shopping" />
            {count > 0 && (
              <span className="absolute -top-2 -right-3 text-[10px] bg-gold text-primary-foreground rounded-full w-4 h-4 flex items-center justify-center font-medium">
                {count}
              </span>
            )}
          </button>
          <button
            className="md:hidden text-cream"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-onyx/95 backdrop-blur-md mt-3">
          <div className="container-luxe py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="text-sm uppercase tracking-[0.25em] text-muted-foreground hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
