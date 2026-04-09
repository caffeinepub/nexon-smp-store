import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Coins,
  Copy,
  Gift,
  Package,
  Server,
  Shield,
  Sparkles,
  Star,
  Sword,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";
import type { CartItem, CategoryInfo } from "../types";

const SERVER_IP = "play.nexonsmp.net";

const CATEGORIES: CategoryInfo[] = [
  {
    key: "ranks",
    label: "Ranks",
    description: "Unlock powerful perks & exclusive commands",
    startingPrice: "$15.00+",
    icon: "⚔️",
    gradient: "border-primary/60 hover:border-primary",
  },
  {
    key: "cosmetics",
    label: "Cosmetics",
    description: "Custom skins, particles & trails",
    startingPrice: "$5.00+",
    icon: "✨",
    gradient:
      "border-[oklch(0.6_0.12_185)]/60 hover:border-[oklch(0.6_0.12_185)]",
  },
  {
    key: "crates",
    label: "Crates",
    description: "Surprise rewards & rare loot inside",
    startingPrice: "$8.00+",
    icon: "📦",
    gradient: "border-accent/60 hover:border-accent",
  },
  {
    key: "coins",
    label: "Coins",
    description: "In-game currency for the shop",
    startingPrice: "$2.50+",
    icon: "🪙",
    gradient:
      "border-[oklch(0.75_0.18_80)]/60 hover:border-[oklch(0.75_0.18_80)]",
  },
];

const PERKS = [
  {
    icon: <Sword size={18} className="text-primary" />,
    label: "Rank Perks",
    value: "50+",
  },
  {
    icon: <Sparkles size={18} className="text-[oklch(0.6_0.12_185)]" />,
    label: "Cosmetics",
    value: "200+",
  },
  {
    icon: <Package size={18} className="text-accent" />,
    label: "Crate Types",
    value: "12",
  },
  {
    icon: <Coins size={18} className="text-[oklch(0.75_0.18_80)]" />,
    label: "Coin Bundles",
    value: "8",
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Delivery",
    desc: "Perks applied to your account within minutes of purchase.",
    color: "text-primary bg-primary/15 border-primary/30",
  },
  {
    icon: Shield,
    title: "Secure Checkout",
    desc: "Powered by Stripe — industry-standard payment security.",
    color:
      "text-[oklch(0.6_0.12_185)] bg-[oklch(0.6_0.12_185)]/15 border-[oklch(0.6_0.12_185)]/30",
  },
  {
    icon: Star,
    title: "Premium Quality",
    desc: "Hand-crafted perks and cosmetics made for the community.",
    color: "text-accent bg-accent/15 border-accent/30",
  },
  {
    icon: Gift,
    title: "Exclusive Rewards",
    desc: "Mystery crates with rare loot you won't find anywhere else.",
    color:
      "text-[oklch(0.75_0.18_80)] bg-[oklch(0.75_0.18_80)]/15 border-[oklch(0.75_0.18_80)]/30",
  },
];

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }, (_, i) => `skel-${i}`).map((key) => (
        <div key={key} className="card-minecraft overflow-hidden">
          <Skeleton className="aspect-video w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
            <Skeleton className="h-8 w-full mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

function toCardProduct(p: {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: { toString: () => string };
  priceInCents: bigint;
  isActive: boolean;
}): CartItem["product"] {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    imageUrl: p.imageUrl,
    category: p.category.toString().toLowerCase(),
    priceInCents: p.priceInCents,
    isActive: p.isActive,
  };
}

export function Home() {
  const { data: products, isLoading } = useProducts();
  const [copied, setCopied] = useState(false);

  const featuredProducts = (products ?? [])
    .filter((p) => p.isActive)
    .slice(0, 4)
    .map(toCardProduct);

  function handleCopyIP() {
    navigator.clipboard.writeText(SERVER_IP).then(() => {
      setCopied(true);
      toast.success("Server IP copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    });
  }

  return (
    <div className="flex flex-col">
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden min-h-[500px] flex items-center bg-card border-b-2 border-primary/30"
        data-ocid="hero-section"
      >
        {/* Background hero image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-minecraft-landscape.dim_1600x600.jpg')",
          }}
        />
        {/* Dark gradient overlay — left heavy so text is legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/20" />
        {/* Pixel grid texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.92 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.92 0 0) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-xl"
          >
            {/* Server IP pill */}
            <button
              type="button"
              onClick={handleCopyIP}
              className="inline-flex items-center gap-2 bg-card/80 border border-primary/50 px-3 py-1.5 rounded-none mb-6 text-xs font-mono text-primary hover:border-primary hover:bg-primary/10 transition-smooth group"
              aria-label="Copy server IP to clipboard"
              data-ocid="server-ip-badge"
            >
              <Server size={11} />
              <span className="font-bold">{SERVER_IP}</span>
              <span className="h-3 w-px bg-primary/40" />
              <Copy
                size={11}
                className="group-hover:scale-110 transition-smooth"
              />
              <span className="text-muted-foreground">
                {copied ? "Copied!" : "Click to copy"}
              </span>
            </button>

            <div className="flex items-center gap-2 mb-3">
              <div className="h-0.5 w-8 bg-primary" />
              <span className="font-display font-bold text-xs tracking-widest uppercase text-primary">
                Official Store
              </span>
            </div>

            <h1 className="font-display font-black text-5xl lg:text-6xl tracking-tight text-foreground leading-none uppercase mb-4">
              UPGRADE YOUR
              <br />
              <span className="text-primary">SURVIVAL</span>
              <br />
              EXPERIENCE
            </h1>

            <p className="text-muted-foreground font-body text-base leading-relaxed mb-8 max-w-sm">
              Access premium ranks, epic cosmetics, unique crates, and essential
              currency in the official Nexon SMP Store.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="btn-accent-minecraft gap-2 rounded-none text-sm"
                data-ocid="hero-explore-cta"
              >
                <Link to="/products/$category" params={{ category: "ranks" }}>
                  EXPLORE SHOP
                  <ArrowRight size={14} />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="btn-minecraft border-primary/60 text-primary hover:bg-primary/10 rounded-none text-sm"
                data-ocid="hero-support-cta"
              >
                <Link to="/support">GET SUPPORT</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="bg-card border-b border-border py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-border">
            {PERKS.map((perk) => (
              <div
                key={perk.label}
                className="flex items-center gap-3 px-4 py-2"
              >
                {perk.icon}
                <div>
                  <p className="font-display font-black text-xl text-foreground leading-none">
                    {perk.value}
                  </p>
                  <p className="text-[11px] text-muted-foreground font-body">
                    {perk.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Categories ── */}
      <section
        className="bg-muted/20 border-b border-border py-16"
        data-ocid="categories-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-1 w-6 bg-primary" />
            <h2 className="font-display font-black text-2xl tracking-wider uppercase text-foreground">
              FEATURED CATEGORIES
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Link
                  to="/products/$category"
                  params={{ category: cat.key }}
                  className={`block card-minecraft border-2 ${cat.gradient} p-5 text-center transition-smooth group`}
                  data-ocid={`category-card-${cat.key}`}
                >
                  <div className="text-5xl mb-3 group-hover:scale-110 transition-smooth inline-block">
                    {cat.icon}
                  </div>
                  <h3 className="font-display font-black text-sm tracking-widest uppercase text-foreground mb-1 group-hover:text-primary transition-smooth">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body mb-2 leading-snug">
                    {cat.description}
                  </p>
                  <p className="font-display font-black text-base text-accent mb-3">
                    {cat.startingPrice}
                  </p>
                  <div className="w-full py-1.5 border border-accent/60 group-hover:bg-accent/10 transition-smooth">
                    <span className="font-display font-bold text-[10px] tracking-widest uppercase text-accent">
                      VIEW DETAILS
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section
        className="bg-background border-b border-border py-16"
        data-ocid="featured-products-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="h-1 w-6 bg-accent" />
              <h2 className="font-display font-black text-2xl tracking-wider uppercase text-foreground">
                POPULAR ITEMS
              </h2>
            </div>
            <Button
              asChild
              variant="ghost"
              className="gap-1 text-muted-foreground hover:text-primary font-display text-xs uppercase tracking-widest rounded-none"
              data-ocid="view-all-products-link"
            >
              <Link to="/products/$category" params={{ category: "ranks" }}>
                View All <ArrowRight size={12} />
              </Link>
            </Button>
          </div>

          {isLoading ? (
            <ProductGridSkeleton />
          ) : featuredProducts.length > 0 ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              data-ocid="featured-products-grid"
            >
              {featuredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              className="flex flex-col items-center justify-center py-20 border border-dashed border-border rounded-sm bg-card/30"
              data-ocid="featured-products-empty"
            >
              <span className="text-5xl mb-4">🗃️</span>
              <p className="font-display font-bold uppercase tracking-widest text-muted-foreground text-sm">
                No products yet
              </p>
              <p className="text-xs text-muted-foreground font-body mt-1">
                Check back soon — the shop is stocking up.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Features / trust signals ── */}
      <section
        className="bg-muted/20 border-b border-border py-12"
        data-ocid="features-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-3 p-4 border border-border rounded-sm bg-card"
              >
                <div
                  className={`w-8 h-8 flex items-center justify-center border rounded-sm flex-shrink-0 ${f.color}`}
                >
                  <f.icon size={14} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xs tracking-wider uppercase text-foreground mb-1">
                    {f.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-card py-14" data-ocid="cta-banner">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden border border-primary/30 bg-primary/5 p-10 rounded-sm"
          >
            {/* Corner accent marks */}
            <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary" />
            <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary" />
            <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary" />
            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary" />

            <h2 className="font-display font-black text-3xl lg:text-4xl tracking-tight uppercase text-foreground mb-3">
              READY TO DOMINATE THE SERVER?
            </h2>
            <p className="text-muted-foreground font-body mb-6 max-w-md mx-auto text-sm">
              Join thousands of players already enjoying premium perks on NEXON
              SMP.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                className="btn-accent-minecraft gap-2 rounded-none"
                data-ocid="cta-shop-now-btn"
              >
                <Link to="/products/$category" params={{ category: "ranks" }}>
                  SHOP NOW <ArrowRight size={14} />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="btn-minecraft border-primary/60 text-primary hover:bg-primary/10 rounded-none"
                data-ocid="cta-browse-crates-btn"
              >
                <Link to="/products/$category" params={{ category: "crates" }}>
                  OPEN CRATES 📦
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
