import { b as useParams, d as useCart, r as reactExports, j as jsxRuntimeExports, L as Link, B as Badge, e as ShoppingCart, a as Skeleton, u as ue } from "./index-BzSv2rwg.js";
import { B as Button } from "./button-Pv5OIUDi.js";
import { b as useProduct, a as useProductsByCategory, P as ProductCard } from "./useProducts-BBxVLbW4.js";
import { P as Package } from "./package-C6ZEtxb_.js";
import { C as ChevronRight } from "./chevron-right-3oPV3JpY.js";
import { M as Minus } from "./minus-CvTMdL_Q.js";
import { P as Plus } from "./plus-Bqcmzzbm.js";
import "./useBackendActor-DZ-z3a4d.js";
const CATEGORY_BADGE = {
  ranks: "bg-primary/20 text-primary border-primary/30",
  cosmetics: "bg-[oklch(0.6_0.12_185)]/20 text-[oklch(0.6_0.12_185)] border-[oklch(0.6_0.12_185)]/30",
  crates: "bg-accent/20 text-accent border-accent/30",
  coins: "bg-[oklch(0.75_0.18_80)]/20 text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80)]/30"
};
const CATEGORY_GLOW = {
  ranks: "shadow-xl shadow-primary/20",
  cosmetics: "shadow-xl shadow-[oklch(0.6_0.12_185)]/20",
  crates: "shadow-xl shadow-accent/20",
  coins: "shadow-xl shadow-[oklch(0.75_0.18_80)]/20"
};
const CATEGORY_ICONS = {
  ranks: "⚔️",
  cosmetics: "✨",
  crates: "📦",
  coins: "🪙"
};
function formatPrice(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48 mb-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full rounded-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-28" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-40" })
        ] })
      ] })
    ] })
  ] });
}
function ProductDetail() {
  var _a;
  const { id } = useParams({ from: "/product/$id" });
  const { data: product, isLoading } = useProduct(id);
  const { addItem, items: cartItems } = useCart();
  const [quantity, setQuantity] = reactExports.useState(1);
  const categoryEnum = product == null ? void 0 : product.category;
  const { data: relatedProducts } = useProductsByCategory(
    categoryEnum ?? "ranks"
  );
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-5xl mx-auto px-4 py-24 text-center",
        "data-ocid": "product-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 56, className: "text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl uppercase tracking-tight text-foreground mb-2", children: "Product Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-6 text-sm", children: "This item may have been removed or the link is invalid." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              variant: "outline",
              className: "border-primary/40 text-primary hover:bg-primary/10 rounded-none font-display font-bold tracking-wider uppercase text-xs",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "notfound-home-link", children: "← Back to Store" })
            }
          )
        ]
      }
    );
  }
  const badgeColor = CATEGORY_BADGE[product.category] ?? "";
  const glowClass = CATEGORY_GLOW[product.category] ?? "";
  const icon = CATEGORY_ICONS[product.category] ?? "🎮";
  const cartCount = ((_a = cartItems.find((i) => i.product.id === product.id)) == null ? void 0 : _a.quantity) ?? 0;
  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        description: product.description,
        imageUrl: product.imageUrl,
        category: product.category,
        priceInCents: product.priceInCents,
        isActive: product.isActive
      });
    }
    const newTotal = cartCount + quantity;
    ue.success(`Added ${quantity}× ${product.name} to cart`, {
      description: `You now have ${newTotal} in your cart.`
    });
  }
  const related = (relatedProducts == null ? void 0 : relatedProducts.filter((p) => p.id !== product.id && p.isActive).slice(0, 3)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        className: "flex items-center gap-1 text-xs text-muted-foreground font-body",
        "data-ocid": "product-breadcrumb",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "hover:text-foreground transition-smooth",
              "data-ocid": "breadcrumb-home",
              children: "Store"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products/$category",
              params: { category: product.category },
              className: "hover:text-foreground transition-smooth capitalize",
              "data-ocid": "breadcrumb-category",
              children: product.category
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[200px]", children: product.name })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-10 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `card-minecraft overflow-hidden aspect-video flex items-center justify-center ${glowClass}`,
            "data-ocid": "product-detail-image",
            children: product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: product.imageUrl,
                alt: product.name,
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full bg-muted/40 flex flex-col items-center justify-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-7xl select-none", children: icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-display font-bold tracking-widest uppercase", children: product.category })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", "data-ocid": "product-detail-info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              className: `w-fit font-display font-bold text-[11px] tracking-wider uppercase rounded-none border ${badgeColor}`,
              "data-ocid": "product-category-badge",
              children: [
                icon,
                " ",
                product.category
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl md:text-4xl uppercase tracking-tighter text-foreground leading-tight", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm leading-relaxed", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-baseline gap-3",
              "data-ocid": "product-price",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-4xl text-accent tracking-tight", children: formatPrice(product.priceInCents) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body uppercase tracking-wider", children: "per item" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center border border-border rounded-sm overflow-hidden",
                "data-ocid": "quantity-selector",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setQuantity((q) => Math.max(1, q - 1)),
                      className: "w-9 h-9 flex items-center justify-center bg-muted hover:bg-secondary transition-smooth text-foreground",
                      "aria-label": "Decrease quantity",
                      "data-ocid": "quantity-decrease",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-10 h-9 flex items-center justify-center font-display font-bold text-sm text-foreground bg-card border-x border-border",
                      "data-ocid": "quantity-value",
                      children: quantity
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setQuantity((q) => Math.min(99, q + 1)),
                      className: "w-9 h-9 flex items-center justify-center bg-muted hover:bg-secondary transition-smooth text-foreground",
                      "aria-label": "Increase quantity",
                      "data-ocid": "quantity-increase",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleAddToCart,
                className: "btn-accent-minecraft gap-2 flex-1 sm:flex-none h-9 rounded-none text-sm",
                "data-ocid": "product-add-to-cart-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 15 }),
                  "ADD TO CART"
                ]
              }
            )
          ] }),
          cartCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-primary font-display font-bold uppercase tracking-wider",
              "data-ocid": "cart-count-feedback",
              children: [
                "✓ ",
                cartCount,
                " already in your cart"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border border-border rounded-sm p-4 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold tracking-wider uppercase text-foreground", children: "What's Included" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "text-xs text-muted-foreground font-body space-y-1", children: [
              "Immediate activation on NEXON SMP servers",
              "Linked to your Minecraft username",
              "Permanent — no expiry"
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 bg-primary inline-block flex-shrink-0" }),
              item
            ] }, item)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/products/$category",
              params: { category: product.category },
              className: "text-xs font-display font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-smooth w-fit",
              "data-ocid": "back-to-category-link",
              children: [
                "← Back to ",
                product.category
              ]
            }
          )
        ] })
      ] }),
      related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-16", "data-ocid": "related-products-section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-xl uppercase tracking-tight text-foreground", children: [
            "More ",
            product.category
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: related.map((rp) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProductCard,
          {
            product: {
              id: rp.id,
              name: rp.name,
              description: rp.description,
              imageUrl: rp.imageUrl,
              category: rp.category,
              priceInCents: rp.priceInCents,
              isActive: rp.isActive
            },
            showCategory: false
          },
          rp.id
        )) })
      ] })
    ] })
  ] });
}
export {
  ProductDetail
};
