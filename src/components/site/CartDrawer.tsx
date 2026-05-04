import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export const CartDrawer = () => {
  const { items, isOpen, closeCart, updateQty, removeItem, total, clear } = useCart();

  const handleCheckout = () => {
    if (!items.length) return;
    toast.success("Order placed", {
      description: `Thank you. Your reserve of ${items.length} item(s) is being prepared.`,
    });
    clear();
    closeCart();
  };

  return (
    <Sheet open={isOpen} onOpenChange={(o) => (o ? null : closeCart())}>
      <SheetContent
        side="right"
        className="bg-onyx border-l border-border text-cream w-full sm:max-w-md flex flex-col p-0"
      >
        <SheetHeader className="p-6 border-b border-border">
          <SheetTitle className="font-display text-2xl text-cream flex items-center gap-3">
            <span className="gold-divider" />
            <span>Your <span className="gold-text italic">Humidor</span></span>
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {items.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <i className="fa-solid fa-bag-shopping text-4xl text-gold/40 mb-4 block" />
              <p className="text-sm tracking-[0.2em] uppercase">Your humidor is empty</p>
            </div>
          )}

          {items.map((item) => (
            <div key={item.id} className="flex gap-4 border border-border p-3 bg-charcoal/40">
              <img
                src={item.img}
                alt={item.name}
                className="w-20 h-24 object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                {item.origin && (
                  <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-1">
                    {item.origin}
                  </p>
                )}
                <h4 className="font-display text-lg text-cream leading-tight mb-2 truncate">
                  {item.name}
                </h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-7 h-7 text-cream/70 hover:text-gold transition-colors"
                      aria-label="Decrease"
                    >
                      <i className="fa-solid fa-minus text-xs" />
                    </button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-7 h-7 text-cream/70 hover:text-gold transition-colors"
                      aria-label="Increase"
                    >
                      <i className="fa-solid fa-plus text-xs" />
                    </button>
                  </div>
                  <span className="text-gold font-medium">
                    ${(item.price * item.qty).toFixed(0)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-muted-foreground hover:text-destructive transition-colors self-start"
                aria-label="Remove"
              >
                <i className="fa-regular fa-trash-can" />
              </button>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">
                Subtotal
              </span>
              <span className="font-display text-3xl gold-text">${total.toFixed(0)}</span>
            </div>
            <button onClick={handleCheckout} className="btn-gold w-full justify-center">
              Checkout <i className="fa-solid fa-arrow-right" />
            </button>
            <button
              onClick={clear}
              className="w-full text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-gold transition-colors"
            >
              Clear cart
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
