import { c as createLucideIcon, b as useParams, d as useCart, r as reactExports, j as jsxRuntimeExports, a as Skeleton, L as Link } from "./index-BzSv2rwg.js";
import { B as Button } from "./button-Pv5OIUDi.js";
import { u as useActor } from "./useBackendActor-DZ-z3a4d.js";
import { L as LoaderCircle } from "./loader-circle-Cmk8oII3.js";
import { m as motion } from "./proxy-D1iBqbOZ.js";
import { P as Package } from "./package-C6ZEtxb_.js";
import { C as CircleAlert } from "./circle-alert-RlP-kao2.js";
import { S as ShoppingBag } from "./shopping-bag-B0zbCyrn.js";
import { A as ArrowRight } from "./arrow-right-NOFL8I4W.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function formatPrice(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function readSessionData() {
  const mcUsername = sessionStorage.getItem("checkout_username") ?? "";
  let items = [];
  let total = BigInt(0);
  try {
    const raw = sessionStorage.getItem("checkout_items");
    if (raw) items = JSON.parse(raw);
  } catch {
  }
  try {
    const rawTotal = sessionStorage.getItem("checkout_total");
    if (rawTotal) total = BigInt(rawTotal);
  } catch {
  }
  return { mcUsername, items, total };
}
function clearSessionData() {
  sessionStorage.removeItem("checkout_username");
  sessionStorage.removeItem("checkout_items");
  sessionStorage.removeItem("checkout_total");
}
function OrderConfirmation() {
  const { orderId } = useParams({ from: "/order-confirmation/$orderId" });
  const { actor } = useActor();
  const { clearCart } = useCart();
  const [confirmStatus, setConfirmStatus] = reactExports.useState("loading");
  const [confirmedOrderId, setConfirmedOrderId] = reactExports.useState("");
  const [username, setUsername] = reactExports.useState("");
  const [storedItems, setStoredItems] = reactExports.useState([]);
  const [total, setTotal] = reactExports.useState(BigInt(0));
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const attempted = reactExports.useRef(false);
  const retryCount = reactExports.useRef(0);
  const runConfirmation = reactExports.useCallback(async () => {
    if (!actor) return;
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get("session_id");
    const sessionData = readSessionData();
    setUsername(sessionData.mcUsername);
    setStoredItems(sessionData.items);
    setTotal(sessionData.total);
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
    if (!sessionId) {
      setErrorMsg("No session information found.");
      setConfirmStatus("error");
      return;
    }
    try {
      const sessionStatus = await actor.getStripeSessionStatus(sessionId);
      if (sessionStatus.__kind__ === "completed") {
        const orderItems = sessionData.items.map((i) => ({
          productId: i.id,
          productName: i.name,
          priceInCents: BigInt(i.price),
          quantity: BigInt(i.quantity)
        }));
        const newOrderId = await actor.createOrder(
          sessionData.mcUsername,
          orderItems,
          sessionId
        );
        setConfirmedOrderId(newOrderId);
        setConfirmStatus("success");
        clearCart();
        clearSessionData();
      } else if (sessionStatus.__kind__ === "failed") {
        setErrorMsg(
          "Payment was not completed. Please try again or contact support."
        );
        setConfirmStatus("error");
      } else {
        setConfirmStatus("processing");
      }
    } catch {
      setErrorMsg(
        "Unable to verify payment. Please contact support with your session details."
      );
      setConfirmStatus("error");
    }
  }, [actor, orderId, clearCart]);
  reactExports.useEffect(() => {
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
  if (confirmStatus === "loading") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-2xl mx-auto px-4 py-20 text-center space-y-6",
        "data-ocid": "order-loading",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 48, className: "text-primary mx-auto animate-spin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-2xl tracking-tight uppercase text-foreground", children: "VERIFYING PAYMENT..." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Please wait while we confirm your order." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-minecraft p-6 text-left space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3" })
          ] })
        ]
      }
    );
  }
  if (confirmStatus === "processing") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-2xl mx-auto px-4 py-20 text-center space-y-6",
        "data-ocid": "order-processing",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 mx-auto bg-accent/10 border-2 border-accent/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 40, className: "text-accent animate-spin" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-2xl tracking-tight uppercase text-foreground", children: "PAYMENT PROCESSING" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mx-auto text-sm", children: "Your payment is still being processed. This usually takes a few moments. Please check back shortly or contact support." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleRetry,
                className: "btn-primary-minecraft rounded-none",
                children: "CHECK AGAIN"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                variant: "outline",
                className: "rounded-none border-border text-muted-foreground hover:text-foreground",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/support", children: "CONTACT SUPPORT" })
              }
            )
          ] })
        ]
      }
    );
  }
  if (confirmStatus === "error") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-2xl mx-auto px-4 py-20 text-center space-y-6",
        "data-ocid": "order-error",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 mx-auto bg-destructive/10 border-2 border-destructive/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 40, className: "text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-2xl tracking-tight uppercase text-foreground", children: "PAYMENT ERROR" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mx-auto text-sm", children: errorMsg || "Something went wrong with your payment." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "btn-accent-minecraft rounded-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", children: "TRY AGAIN" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                variant: "outline",
                className: "rounded-none border-border text-muted-foreground hover:text-foreground",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/support", children: "CONTACT SUPPORT" })
              }
            )
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-2xl mx-auto px-4 sm:px-6 py-12",
      "data-ocid": "order-success",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.4, type: "spring" },
            className: "text-center mb-10",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { scale: 0 },
                  animate: { scale: 1 },
                  transition: {
                    delay: 0.2,
                    type: "spring",
                    stiffness: 220,
                    damping: 12
                  },
                  className: "w-20 h-20 mx-auto mb-5 bg-primary/20 border-2 border-primary flex items-center justify-center",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 40, className: "text-primary" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl tracking-tight uppercase text-foreground mb-2", children: "ORDER CONFIRMED!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body", children: [
                "Thank you! Your items will be applied to",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium font-display", children: username }),
                " ",
                "on NEXON SMP shortly."
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.3 },
            className: "card-minecraft border-primary/30 overflow-hidden mb-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-primary w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 border border-border p-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-display tracking-widest uppercase mb-1", children: "Order ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground truncate", children: confirmedOrderId || "—" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 border border-border p-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-display tracking-widest uppercase mb-1", children: "Minecraft Username" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-primary font-bold", children: username || "—" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 14, className: "text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xs tracking-widest uppercase text-foreground", children: "ITEMS PURCHASED" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: storedItems.length > 0 ? storedItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between items-center text-xs border-b border-border/40 pb-2 last:border-0",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: item.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                            "×",
                            item.quantity
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: formatPrice(BigInt(item.price) * BigInt(item.quantity)) })
                      ]
                    },
                    item.id
                  )) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Item details not available." }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm uppercase tracking-wider text-foreground", children: "TOTAL PAID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-xl text-accent", children: formatPrice(total) })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.45 },
            className: "bg-primary/5 border border-primary/20 p-4 mb-8",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleAlert,
                {
                  size: 14,
                  className: "text-primary mt-0.5 flex-shrink-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold tracking-wide text-foreground text-xs uppercase mb-1", children: "⚡ DELIVERY NOTICE" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs", children: [
                  "Items are delivered within 1–5 minutes. Join NEXON SMP and your perks will apply automatically. If you experience issues after 10 minutes,",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/support", className: "text-primary hover:underline", children: "contact support" }),
                  "."
                ] })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.55 },
            className: "flex flex-col sm:flex-row gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  className: "btn-accent-minecraft gap-2 rounded-none flex-1 justify-center",
                  "data-ocid": "order-continue-shopping",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 14 }),
                    "CONTINUE SHOPPING"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  variant: "outline",
                  className: "border-border rounded-none text-muted-foreground hover:text-foreground flex-1 justify-center",
                  "data-ocid": "order-support-link",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/support", children: [
                    "NEED HELP?",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14, className: "ml-1" })
                  ] })
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  OrderConfirmation
};
