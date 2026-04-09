import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../hooks/useCart";

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

const CATEGORY_EMOJI: Record<string, string> = {
  ranks: "⚔️",
  cosmetics: "✨",
  crates: "📦",
  coins: "🪙",
};

const CATEGORY_COLORS: Record<string, string> = {
  ranks: "text-primary border-primary/40 bg-primary/10",
  cosmetics: "text-purple-400 border-purple-400/40 bg-purple-400/10",
  crates: "text-yellow-400 border-yellow-400/40 bg-yellow-400/10",
  coins: "text-accent border-accent/40 bg-accent/10",
};

export function Cart() {
  const { items, totalItems, totalInCents, updateQuantity, removeItem } =
    useCart();

  if (items.length === 0) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center"
        data-ocid="cart-empty-state"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="space-y-5"
        >
          <div className="w-20 h-20 mx-auto bg-muted border-2 border-border rounded-sm flex items-center justify-center">
            <ShoppingBag size={40} className="text-muted-foreground" />
          </div>
          <h2 className="font-display font-black text-2xl tracking-wider uppercase text-foreground">
            YOUR CART IS EMPTY
          </h2>
          <p className="text-muted-foreground font-body max-w-xs mx-auto">
            Browse the store and add some items to get started on your Minecraft
            journey.
          </p>
          <Button asChild className="btn-accent-minecraft gap-2 rounded-none">
            <Link to="/">
              BROWSE STORE
              <ArrowRight size={14} />
            </Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display font-black text-3xl tracking-tight uppercase text-foreground mb-8">
          YOUR CART{" "}
          <span className="text-primary">
            ({totalItems} {totalItems === 1 ? "ITEM" : "ITEMS"})
          </span>
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {items.map((item, index) => {
              const subtotal =
                item.product.priceInCents * BigInt(item.quantity);
              const catColor =
                CATEGORY_COLORS[item.product.category.toLowerCase()] ??
                "text-muted-foreground border-muted bg-muted/20";
              const catEmoji =
                CATEGORY_EMOJI[item.product.category.toLowerCase()] ?? "🎮";
              return (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="card-minecraft flex items-center gap-4 p-4"
                  data-ocid={`cart-item-${item.product.id}`}
                >
                  {/* Image */}
                  <div className="w-16 h-16 flex-shrink-0 bg-muted border border-border flex items-center justify-center rounded-sm overflow-hidden">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl">{catEmoji}</span>
                    )}
                  </div>

                  {/* Name / Category / Price */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-sm tracking-wider uppercase text-foreground truncate">
                      {item.product.name}
                    </h3>
                    <span
                      className={`inline-block text-xs font-display tracking-widest px-1.5 py-0.5 rounded-sm border uppercase mt-0.5 mb-1 ${catColor}`}
                    >
                      {item.product.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-muted-foreground font-mono">
                        {formatPrice(item.product.priceInCents)} each
                      </p>
                      <span className="text-muted-foreground text-xs">→</span>
                      <p className="font-display font-black text-accent text-sm">
                        {formatPrice(subtotal)}
                      </p>
                    </div>
                  </div>

                  {/* Qty Controls */}
                  <div className="flex items-center border border-border rounded-none overflow-hidden flex-shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="w-8 h-8 flex items-center justify-center bg-muted hover:bg-muted/60 text-muted-foreground hover:text-primary transition-smooth"
                      aria-label="Decrease quantity"
                      data-ocid={`cart-item-decrease-${item.product.id}`}
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center font-display font-bold text-sm text-foreground bg-card">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="w-8 h-8 flex items-center justify-center bg-muted hover:bg-muted/60 text-muted-foreground hover:text-primary transition-smooth"
                      aria-label="Increase quantity"
                      data-ocid={`cart-item-increase-${item.product.id}`}
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    onClick={() => removeItem(item.product.id)}
                    className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-destructive transition-smooth flex-shrink-0"
                    aria-label={`Remove ${item.product.name}`}
                    data-ocid={`cart-item-remove-${item.product.id}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Summary Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-1"
        >
          <div className="card-minecraft p-6 sticky top-24">
            <h2 className="font-display font-bold text-sm tracking-widest uppercase text-foreground border-b border-border pb-3 mb-4">
              ORDER SUMMARY
            </h2>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between text-xs"
                >
                  <span className="text-muted-foreground truncate max-w-[150px]">
                    {item.product.name} ×{item.quantity}
                  </span>
                  <span className="text-foreground font-mono">
                    {formatPrice(
                      item.product.priceInCents * BigInt(item.quantity),
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 flex justify-between items-center mb-6">
              <span className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
                TOTAL
              </span>
              <span className="font-display font-black text-xl text-accent">
                {formatPrice(totalInCents)}
              </span>
            </div>
            <Button
              asChild
              className="btn-accent-minecraft w-full gap-2 rounded-none justify-center"
              data-ocid="cart-checkout-btn"
            >
              <Link to="/checkout">
                PROCEED TO CHECKOUT
                <ArrowRight size={14} />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full mt-3 rounded-none border-border text-muted-foreground hover:text-foreground text-xs font-display font-bold tracking-wider uppercase"
            >
              <Link to="/" data-ocid="cart-continue-shopping">
                Continue Shopping
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
