import cigar4 from "@/assets/cigar-4.jpg";
import cigar2 from "@/assets/cigar-2.jpg";
import cigar1 from "@/assets/cigar-1.jpg";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const trending = [
  { id: 101, rank: "01", name: "Réserve du Maître", strength: "Full-Bodied", price: 78, img: cigar4 },
  { id: 102, rank: "02", name: "Aged Habano No. VII", strength: "Medium", price: 64, img: cigar2 },
  { id: 103, rank: "03", name: "Montecristo Reserva", strength: "Full-Bodied", price: 89, img: cigar1 },
];

export const Trending = () => {
  const { addItem } = useCart();

  const handleAdd = (t: (typeof trending)[number]) => {
    addItem({ id: t.id, name: t.name, price: t.price, img: t.img, origin: t.strength });
    toast.success(`${t.name} added`, { description: "Sent to your humidor." });
  };

  return (
    <section id="trending" className="py-24 md:py-32 bg-charcoal/60 border-y border-border/60 scroll-mt-24">
      <div className="container-luxe">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4 flex items-center justify-center gap-3">
            <span className="gold-divider" /> Best Sellers <span className="gold-divider" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cream">
            Trending in the <span className="italic gold-text">Lounge.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {trending.map((t) => (
            <div
              key={t.rank}
              className="group grid grid-cols-[auto_80px_1fr_auto] md:grid-cols-[auto_100px_1fr_auto_auto] items-center gap-5 md:gap-8 p-4 md:p-6 border border-border bg-onyx/50 rounded-sm hover:border-gold/60 transition-all duration-500"
            >
              <span className="font-display text-3xl md:text-5xl gold-text w-10 md:w-16">
                {t.rank}
              </span>
              <div className="aspect-square rounded-sm overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  width={200}
                  height={200}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div>
                <h3 className="font-display text-xl md:text-2xl text-cream mb-1">{t.name}</h3>
                <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-muted-foreground">
                  {t.strength}
                </p>
              </div>
              <span className="hidden md:block text-gold text-xl font-medium">${t.price}</span>
              <button
                onClick={() => handleAdd(t)}
                className="btn-ghost-gold !px-4 !py-3 md:!px-6"
                aria-label={`Add ${t.name} to cart`}
              >
                <i className="fa-solid fa-bag-shopping" />
                <span className="hidden md:inline">Add</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
