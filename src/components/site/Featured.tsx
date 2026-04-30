import cigar1 from "@/assets/cigar-1.jpg";
import cigar2 from "@/assets/cigar-2.jpg";
import cigar3 from "@/assets/cigar-3.jpg";
import cigar4 from "@/assets/cigar-4.jpg";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const products = [
  { id: 1, name: "Montecristo Reserva", origin: "Cuba", price: 89, img: cigar1, badge: "Signature" },
  { id: 2, name: "Aged Habano No. VII", origin: "Honduras", price: 64, img: cigar2 },
  { id: 3, name: "Noir Édition Limitée", origin: "Dominican Republic", price: 142, img: cigar3, badge: "Limited" },
  { id: 4, name: "Réserve du Maître", origin: "Nicaragua", price: 78, img: cigar4 },
];

export const Featured = () => {
  const { addItem, openCart } = useCart();

  const handleAdd = (p: (typeof products)[number]) => {
    addItem({ id: p.id, name: p.name, price: p.price, img: p.img, origin: p.origin });
    toast.success(`${p.name} added`, { description: "Sent to your humidor." });
  };

  const handleQuickView = (p: (typeof products)[number]) => {
    handleAdd(p);
    openCart();
  };

  return (
    <section id="featured" className="py-24 md:py-32 relative scroll-mt-24">
      <div className="container-luxe">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="gold-divider" /> Featured Cigars
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream max-w-xl">
              Selections from the <span className="italic gold-text">House Humidor.</span>
            </h2>
          </div>
          <a
            href="#trending"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#trending")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-ghost-gold self-start md:self-end"
          >
            View All <i className="fa-solid fa-arrow-right" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((p) => (
            <article key={p.id} className="product-card group">
              <div className="relative aspect-[4/5] overflow-hidden bg-onyx">
                <img
                  src={p.img}
                  alt={p.name}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {p.badge && (
                  <span className="absolute top-4 left-4 text-[10px] tracking-[0.25em] uppercase bg-onyx/80 backdrop-blur text-gold border border-gold/40 px-3 py-1 rounded-sm">
                    {p.badge}
                  </span>
                )}
                <button
                  onClick={() => handleQuickView(p)}
                  className="absolute inset-x-4 bottom-4 btn-gold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500"
                  aria-label={`Quick view ${p.name}`}
                >
                  <i className="fa-regular fa-eye" /> Quick View
                </button>
              </div>
              <div className="p-6">
                <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-2">
                  {p.origin}
                </p>
                <h3 className="font-display text-2xl text-cream mb-3">{p.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-gold text-lg font-medium">${p.price}</span>
                  <button
                    onClick={() => handleAdd(p)}
                    className="text-cream/60 hover:text-gold transition-colors"
                    aria-label="Add to cart"
                  >
                    <i className="fa-solid fa-bag-shopping" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
