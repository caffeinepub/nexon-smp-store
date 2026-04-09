import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Package,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { OrderItem } from "../backend.d";
import { useActor } from "../hooks/useBackendActor";
import { useCart } from "../hooks/useCart";

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

interface StoredItem {
  id: string;
  name: string;
  price: string;
  quantity: number;
}

type ConfirmStatus = "loading" | "success" | "processing" | "error";

function readSessionData(): {
  mcUsername: string;
  items: StoredItem[];
  total: bigint;
} {
  const mcUsername = sessionStorage.getItem("checkout_username") ?? "";
  let items: StoredItem[] = [];
  let total = BigInt(0);
  try {
    const raw = sessionStorage.getItem("checkout_items");
    if (raw) items = JSON.parse(raw) as StoredItem[];
  } catch {
    /* ignore */
  }
  try {
    const rawTotal = sessionStorage.getItem("checkout_total");
    if (rawTotal) total = BigInt(rawTotal);
  } catch {
    /* ignore */
  }
  return { mcUsername, items, total };
}

function clearSessionData() {
  sessionStorage.removeItem("checkout_username");
  sessionStorage.removeItem("checkout_items");
  sessionStorage.removeItem("checkout_total");
}

export function OrderConfirmation() {
  const { orderId } = useParams({ from: "/order-confirmation/$orderId" });
  const { actor } = useActor();
  const { clearCart } = useCart();

  const [confirmStatus, setConfirmStatus] = useState<ConfirmStatus>("loading");
  const [confirmedOrderId, setConfirmedOrderId] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [storedItems, setStoredItems] = useState<StoredItem[]>([]);
  const [total, setTotal] = useState<bigint>(BigInt(0));
  const [errorMsg, setErrorMsg] = useState<string>("");
  const attempted = useRef(false);
  const retryCount = useRef(0);

  const runConfirmation = useCallback(async () => {
    if (!actor) return;

    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get("session_id");
    const sessionData = readSessionData();

    setUsername(sessionData.mcUsername);
    setStoredItems(sessionData.items);
    setTotal(sessionData.total);

    // Direct order lookup (non-pending orderId)
    if (orderId && orderId !== "pending") {
      try {
        const o = await actor.getOrder(orderId);
        if (o) {
          setConfirmedOrderId(orderId);
          if (o.minecraftUsername) setUsername(o.minecraftUsername);
          setConfirmStatus("success");
          clearCart();
          clearSessionData();
        } else {
          setErrorMsg("Order not found. Please contact support.");
          setConfirmStatus("error");
        }
      } catch {
        setErrorMsg("Unable to load order details.");
        setConfirmStatus("error");
      }
      return;
    }

    // Stripe session flow
    if (!sessionId) {
      setErrorMsg("No session information found.");
      setConfirmStatus("error");
      return;
    }

    try {
      const sessionStatus = await actor.getStripeSessionStatus(sessionId);
      if (sessionStatus.__kind__ === "completed") {
        const orderItems: OrderItem[] = sessionData.items.map((i) => ({
          productId: i.id,
          productName: i.name,
          priceInCents: BigInt(i.price),
          quantity: BigInt(i.quantity),
        }));
        const newOrderId = await actor.createOrder(
          sessionData.mcUsername,
          orderItems,
          sessionId,
        );
        setConfirmedOrderId(newOrderId);
        setConfirmStatus("success");
        clearCart();
        clearSessionData();
      } else if (sessionStatus.__kind__ === "failed") {
        setErrorMsg(
          "Payment was not completed. Please try again or contact support.",
        );
        setConfirmStatus("error");
      } else {
        setConfirmStatus("processing");
      }
    } catch {
      setErrorMsg(
        "Unable to verify payment. Please contact support with your session details.",
      );
      setConfirmStatus("error");
    }
  }, [actor, orderId, clearCart]);

  useEffect(() => {
    if (!actor || attempted.current) return;
    attempted.current = true;
    runConfirmation();
  }, [actor, runConfirmation]);

  const handleRetry = () => {
    retryCount.current += 1;
    attempted.current = false;
    setConfirmStatus("loading");
    runConfirmation();
  };

  // Loading State
  if (confirmStatus === "loading") {
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6"
        data-ocid="order-loading"
      >
        <Loader2 size={48} className="text-primary mx-auto animate-spin" />
        <h1 className="font-display font-black text-2xl tracking-tight uppercase text-foreground">
          VERIFYING PAYMENT...
        </h1>
        <p className="text-muted-foreground text-sm">
          Please wait while we confirm your order.
        </p>
        <div className="card-minecraft p-6 text-left space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    );
  }

  // Processing State
  if (confirmStatus === "processing") {
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6"
        data-ocid="order-processing"
      >
        <div className="w-20 h-20 mx-auto bg-accent/10 border-2 border-accent/40 flex items-center justify-center">
          <Loader2 size={40} className="text-accent animate-spin" />
        </div>
        <h1 className="font-display font-black text-2xl tracking-tight uppercase text-foreground">
          PAYMENT PROCESSING
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto text-sm">
          Your payment is still being processed. This usually takes a few
          moments. Please check back shortly or contact support.
        </p>
        <div className="flex gap-3 justify-center">
          <Button
            onClick={handleRetry}
            className="btn-primary-minecraft rounded-none"
          >
            CHECK AGAIN
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-none border-border text-muted-foreground hover:text-foreground"
          >
            <Link to="/support">CONTACT SUPPORT</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Error State
  if (confirmStatus === "error") {
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6"
        data-ocid="order-error"
      >
        <div className="w-20 h-20 mx-auto bg-destructive/10 border-2 border-destructive/40 flex items-center justify-center">
          <XCircle size={40} className="text-destructive" />
        </div>
        <h1 className="font-display font-black text-2xl tracking-tight uppercase text-foreground">
          PAYMENT ERROR
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto text-sm">
          {errorMsg || "Something went wrong with your payment."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="btn-accent-minecraft rounded-none">
            <Link to="/checkout">TRY AGAIN</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-none border-border text-muted-foreground hover:text-foreground"
          >
            <Link to="/support">CONTACT SUPPORT</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Success State
  return (
    <div
      className="max-w-2xl mx-auto px-4 sm:px-6 py-12"
      data-ocid="order-success"
    >
      {/* Success Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: "spring" }}
        className="text-center mb-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 220,
            damping: 12,
          }}
          className="w-20 h-20 mx-auto mb-5 bg-primary/20 border-2 border-primary flex items-center justify-center"
        >
          <CheckCircle2 size={40} className="text-primary" />
        </motion.div>
        <h1 className="font-display font-black text-3xl tracking-tight uppercase text-foreground mb-2">
          ORDER CONFIRMED!
        </h1>
        <p className="text-muted-foreground font-body">
          Thank you! Your items will be applied to{" "}
          <span className="text-primary font-medium font-display">
            {username}
          </span>{" "}
          on NEXON SMP shortly.
        </p>
      </motion.div>

      {/* Order Details Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card-minecraft border-primary/30 overflow-hidden mb-6"
      >
        <div className="h-1 bg-primary w-full" />
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-muted/50 border border-border p-3">
              <p className="text-xs text-muted-foreground font-display tracking-widest uppercase mb-1">
                Order ID
              </p>
              <p className="font-mono text-xs text-foreground truncate">
                {confirmedOrderId || "—"}
              </p>
            </div>
            <div className="bg-muted/50 border border-border p-3">
              <p className="text-xs text-muted-foreground font-display tracking-widest uppercase mb-1">
                Minecraft Username
              </p>
              <p className="font-mono text-sm text-primary font-bold">
                {username || "—"}
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <div className="flex items-center gap-2 mb-3">
              <Package size={14} className="text-primary" />
              <h3 className="font-display font-bold text-xs tracking-widest uppercase text-foreground">
                ITEMS PURCHASED
              </h3>
            </div>
            <div className="space-y-2">
              {storedItems.length > 0 ? (
                storedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center text-xs border-b border-border/40 pb-2 last:border-0"
                  >
                    <div>
                      <p className="font-display font-bold text-foreground">
                        {item.name}
                      </p>
                      <p className="text-muted-foreground">×{item.quantity}</p>
                    </div>
                    <span className="font-mono text-foreground">
                      {formatPrice(BigInt(item.price) * BigInt(item.quantity))}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-xs">
                  Item details not available.
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-border pt-4 flex justify-between items-center">
            <span className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
              TOTAL PAID
            </span>
            <span className="font-display font-black text-xl text-accent">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Delivery Notice */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="bg-primary/5 border border-primary/20 p-4 mb-8"
      >
        <div className="flex items-start gap-2">
          <AlertCircle
            size={14}
            className="text-primary mt-0.5 flex-shrink-0"
          />
          <div>
            <p className="font-display font-bold tracking-wide text-foreground text-xs uppercase mb-1">
              ⚡ DELIVERY NOTICE
            </p>
            <p className="text-muted-foreground text-xs">
              Items are delivered within 1–5 minutes. Join NEXON SMP and your
              perks will apply automatically. If you experience issues after 10
              minutes,{" "}
              <Link to="/support" className="text-primary hover:underline">
                contact support
              </Link>
              .
            </p>
          </div>
        </div>
      </motion.div>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <Button
          asChild
          className="btn-accent-minecraft gap-2 rounded-none flex-1 justify-center"
          data-ocid="order-continue-shopping"
        >
          <Link to="/">
            <ShoppingBag size={14} />
            CONTINUE SHOPPING
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="border-border rounded-none text-muted-foreground hover:text-foreground flex-1 justify-center"
          data-ocid="order-support-link"
        >
          <Link to="/support">
            NEED HELP?
            <ArrowRight size={14} className="ml-1" />
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
