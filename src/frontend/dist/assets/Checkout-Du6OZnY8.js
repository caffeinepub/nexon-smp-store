import { c as createLucideIcon, d as useCart, r as reactExports, j as jsxRuntimeExports, L as Link, u as ue } from "./index-BzSv2rwg.js";
import { B as Button } from "./button-Pv5OIUDi.js";
import { L as Label, I as Input, S as ShieldCheck } from "./label-DB0fpwqP.js";
import { u as useActor } from "./useBackendActor-DZ-z3a4d.js";
import { m as motion } from "./proxy-D1iBqbOZ.js";
import { C as CircleAlert } from "./circle-alert-RlP-kao2.js";
import { L as LoaderCircle } from "./loader-circle-Cmk8oII3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function formatPrice(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function Checkout() {
  const { items, totalInCents, clearCart } = useCart();
  const { actor } = useActor();
  const [username, setUsername] = reactExports.useState("");
  const [usernameError, setUsernameError] = reactExports.useState("");
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [sessionError, setSessionError] = reactExports.useState("");
  const validateUsername = (value) => {
    if (!value.trim()) {
      setUsernameError("Please enter your Minecraft username.");
      return false;
    }
    if (!/^[a-zA-Z0-9_]{3,16}$/.test(value.trim())) {
      setUsernameError(
        "Username must be 3-16 characters (letters, numbers, underscores only)."
      );
      return false;
    }
    setUsernameError("");
    return true;
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-24 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl uppercase tracking-wider text-foreground mb-4", children: "YOUR CART IS EMPTY" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "btn-accent-minecraft rounded-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "BROWSE STORE" }) })
    ] });
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateUsername(username)) return;
    if (!actor) {
      ue.error("Not connected to server. Please try again.");
      return;
    }
    setSessionError("");
    setIsLoading(true);
    try {
      sessionStorage.setItem("checkout_username", username.trim());
      sessionStorage.setItem(
        "checkout_items",
        JSON.stringify(
          items.map((i) => ({
            id: i.product.id,
            name: i.product.name,
            price: i.product.priceInCents.toString(),
            quantity: i.quantity
          }))
        )
      );
      sessionStorage.setItem("checkout_total", totalInCents.toString());
      const shoppingItems = items.map((item) => ({
        productName: item.product.name,
        currency: "usd",
        quantity: BigInt(item.quantity),
        priceInCents: item.product.priceInCents,
        productDescription: item.product.description
      }));
      const successUrl = `${window.location.origin}/order-confirmation/pending?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${window.location.origin}/cart`;
      const sessionUrl = await actor.createCheckoutSession(
        shoppingItems,
        successUrl,
        cancelUrl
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/cart",
        className: "inline-flex items-center gap-1 text-xs font-display font-bold tracking-wider uppercase text-muted-foreground hover:text-primary transition-smooth mb-6",
        "data-ocid": "checkout-back-link",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 12 }),
          "BACK TO CART"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl tracking-tight uppercase text-foreground mb-8", children: "CHECKOUT" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            className: "card-minecraft p-6 space-y-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 16, className: "text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm tracking-widest uppercase text-foreground", children: "MINECRAFT ACCOUNT" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Items will be delivered to this Minecraft account on NEXON SMP. Double-check your username." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "mc-username",
                    className: "font-display font-bold text-xs tracking-wider uppercase text-foreground",
                    children: "Minecraft Username *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "mc-username",
                    value: username,
                    onChange: (e) => setUsername(e.target.value),
                    onBlur: () => {
                      if (username) validateUsername(username);
                    },
                    placeholder: "e.g. Steve_Nexon",
                    className: "rounded-none bg-muted/50 border-border focus:border-primary font-mono",
                    maxLength: 16,
                    "data-ocid": "checkout-username-input",
                    autoComplete: "off",
                    disabled: isLoading
                  }
                ),
                usernameError && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 11 }),
                  usernameError
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            className: "card-minecraft p-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 16, className: "text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm tracking-widest uppercase text-foreground", children: "PAYMENT" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 border border-dashed border-border p-4 rounded-none mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ShieldCheck,
                  {
                    size: 20,
                    className: "text-primary flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold text-foreground tracking-wide mb-0.5", children: "SECURE STRIPE CHECKOUT" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "You will be redirected to Stripe's secure hosted payment page. We never store card details." })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg",
                    alt: "Stripe",
                    className: "h-5 opacity-50"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Secured by Stripe" })
              ] })
            ]
          }
        ),
        sessionError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "flex items-center gap-2 p-3 border border-destructive/50 bg-destructive/10 text-destructive text-xs rounded-none",
            "data-ocid": "checkout-error",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 14, className: "flex-shrink-0" }),
              sessionError
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isLoading || !username.trim(),
            className: "btn-accent-minecraft w-full gap-2 rounded-none justify-center text-sm h-12 disabled:opacity-50",
            "data-ocid": "checkout-submit-btn",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }),
              "REDIRECTING TO PAYMENT..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 14 }),
              "PAY ",
              formatPrice(totalInCents),
              " SECURELY"
            ] })
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 16 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: 0.15 },
          className: "lg:col-span-1",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-minecraft p-6 sticky top-24", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm tracking-widest uppercase text-foreground border-b border-border pb-3 mb-4", children: "ORDER SUMMARY" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-4 max-h-64 overflow-y-auto", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 flex-shrink-0 bg-muted border border-border rounded-sm overflow-hidden", children: item.product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: item.product.imageUrl,
                  alt: item.product.name,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-xs", children: "🎮" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold text-foreground truncate", children: item.product.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "×",
                  item.quantity
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-foreground flex-shrink-0", children: formatPrice(
                item.product.priceInCents * BigInt(item.quantity)
              ) })
            ] }, item.product.id)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 flex justify-between items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm uppercase tracking-wider text-foreground", children: "TOTAL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-xl text-accent", children: formatPrice(totalInCents) })
            ] })
          ] })
        }
      )
    ] })
  ] });
}
export {
  Checkout
};
