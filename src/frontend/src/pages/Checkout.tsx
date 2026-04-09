import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  CreditCard,
  Loader2,
  ShieldCheck,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { ShoppingItem } from "../backend.d";
import { useActor } from "../hooks/useBackendActor";
import { useCart } from "../hooks/useCart";

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

export function Checkout() {
  const { items, totalInCents, clearCart } = useCart();
  const { actor } = useActor();
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionError, setSessionError] = useState("");

  const validateUsername = (value: string): boolean => {
    if (!value.trim()) {
      setUsernameError("Please enter your Minecraft username.");
      return false;
    }
    if (!/^[a-zA-Z0-9_]{3,16}$/.test(value.trim())) {
      setUsernameError(
        "Username must be 3-16 characters (letters, numbers, underscores only).",
      );
      return false;
    }
    setUsernameError("");
    return true;
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="font-display font-bold text-xl uppercase tracking-wider text-foreground mb-4">
          YOUR CART IS EMPTY
        </h2>
        <Button asChild className="btn-accent-minecraft rounded-none">
          <Link to="/">BROWSE STORE</Link>
        </Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateUsername(username)) return;
    if (!actor) {
      toast.error("Not connected to server. Please try again.");
      return;
    }
    setSessionError("");
    setIsLoading(true);

    try {
      // Store checkout data in sessionStorage for the confirmation page
      sessionStorage.setItem("checkout_username", username.trim());
      sessionStorage.setItem(
        "checkout_items",
        JSON.stringify(
          items.map((i) => ({
            id: i.product.id,
            name: i.product.name,
            price: i.product.priceInCents.toString(),
            quantity: i.quantity,
          })),
        ),
      );
      sessionStorage.setItem("checkout_total", totalInCents.toString());

      const shoppingItems: ShoppingItem[] = items.map((item) => ({
        productName: item.product.name,
        currency: "usd",
        quantity: BigInt(item.quantity),
        priceInCents: item.product.priceInCents,
        productDescription: item.product.description,
      }));

      const successUrl = `${window.location.origin}/order-confirmation/pending?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${window.location.origin}/cart`;

      const sessionUrl = await actor.createCheckoutSession(
        shoppingItems,
        successUrl,
        cancelUrl,
      );

      clearCart();
      window.location.href = sessionUrl;
    } catch (err) {
      console.error(err);
      setSessionError("Failed to start checkout. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1 text-xs font-display font-bold tracking-wider uppercase text-muted-foreground hover:text-primary transition-smooth mb-6"
        data-ocid="checkout-back-link"
      >
        <ArrowLeft size={12} />
        BACK TO CART
      </Link>
      <h1 className="font-display font-black text-3xl tracking-tight uppercase text-foreground mb-8">
        CHECKOUT
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Minecraft Username */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-minecraft p-6 space-y-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <User size={16} className="text-primary" />
                <h2 className="font-display font-bold text-sm tracking-widest uppercase text-foreground">
                  MINECRAFT ACCOUNT
                </h2>
              </div>
              <p className="text-xs text-muted-foreground font-body">
                Items will be delivered to this Minecraft account on NEXON SMP.
                Double-check your username.
              </p>
              <div className="space-y-2">
                <Label
                  htmlFor="mc-username"
                  className="font-display font-bold text-xs tracking-wider uppercase text-foreground"
                >
                  Minecraft Username *
                </Label>
                <Input
                  id="mc-username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onBlur={() => {
                    if (username) validateUsername(username);
                  }}
                  placeholder="e.g. Steve_Nexon"
                  className="rounded-none bg-muted/50 border-border focus:border-primary font-mono"
                  maxLength={16}
                  data-ocid="checkout-username-input"
                  autoComplete="off"
                  disabled={isLoading}
                />
                {usernameError && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle size={11} />
                    {usernameError}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Payment Info */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-minecraft p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <CreditCard size={16} className="text-primary" />
                <h2 className="font-display font-bold text-sm tracking-widest uppercase text-foreground">
                  PAYMENT
                </h2>
              </div>
              <div className="bg-muted/40 border border-dashed border-border p-4 rounded-none mb-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck
                    size={20}
                    className="text-primary flex-shrink-0"
                  />
                  <div>
                    <p className="text-xs font-display font-bold text-foreground tracking-wide mb-0.5">
                      SECURE STRIPE CHECKOUT
                    </p>
                    <p className="text-xs text-muted-foreground font-body">
                      You will be redirected to Stripe's secure hosted payment
                      page. We never store card details.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg"
                  alt="Stripe"
                  className="h-5 opacity-50"
                />
                <span className="text-xs text-muted-foreground">
                  Secured by Stripe
                </span>
              </div>
            </motion.div>

            {/* Session Error */}
            {sessionError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 p-3 border border-destructive/50 bg-destructive/10 text-destructive text-xs rounded-none"
                data-ocid="checkout-error"
              >
                <AlertCircle size={14} className="flex-shrink-0" />
                {sessionError}
              </motion.div>
            )}

            <Button
              type="submit"
              disabled={isLoading || !username.trim()}
              className="btn-accent-minecraft w-full gap-2 rounded-none justify-center text-sm h-12 disabled:opacity-50"
              data-ocid="checkout-submit-btn"
            >
              {isLoading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  REDIRECTING TO PAYMENT...
                </>
              ) : (
                <>
                  <CreditCard size={14} />
                  PAY {formatPrice(totalInCents)} SECURELY
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-1"
        >
          <div className="card-minecraft p-6 sticky top-24">
            <h2 className="font-display font-bold text-sm tracking-widest uppercase text-foreground border-b border-border pb-3 mb-4">
              ORDER SUMMARY
            </h2>
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-2">
                  <div className="w-8 h-8 flex-shrink-0 bg-muted border border-border rounded-sm overflow-hidden">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs">
                        🎮
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-display font-bold text-foreground truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ×{item.quantity}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-foreground flex-shrink-0">
                    {formatPrice(
                      item.product.priceInCents * BigInt(item.quantity),
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 flex justify-between items-center">
              <span className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
                TOTAL
              </span>
              <span className="font-display font-black text-xl text-accent">
                {formatPrice(totalInCents)}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
