import { Badge } from "@/components/ui/badge";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Shield, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../hooks/useCart";

type NavItem =
  | { label: string; to: "/"; params?: never }
  | { label: string; to: "/support"; params?: never }
  | { label: string; to: "/products/$category"; params: { category: string } };

const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Ranks", to: "/products/$category", params: { category: "ranks" } },
  {
    label: "Cosmetics",
    to: "/products/$category",
    params: { category: "cosmetics" },
  },
  {
    label: "Crates",
    to: "/products/$category",
    params: { category: "crates" },
  },
  { label: "Coins", to: "/products/$category", params: { category: "coins" } },
  { label: "Support", to: "/support" },
];

function NavLink({
  item,
  active,
  onClick,
}: { item: NavItem; active: boolean; onClick?: () => void }) {
  const className = `px-3 py-2 font-display font-bold text-xs tracking-widest uppercase transition-smooth border-b-2 ${
    active
      ? "text-primary border-primary"
      : "text-muted-foreground border-transparent hover:text-primary hover:border-primary/50"
  }`;

  if (item.to === "/products/$category" && item.params) {
    return (
      <Link
        to={item.to}
        params={item.params}
        className={className}
        onClick={onClick}
      >
        {item.label}
      </Link>
    );
  }
  return (
    <Link
      to={item.to as "/" | "/support"}
      className={className}
      onClick={onClick}
    >
      {item.label}
    </Link>
  );
}

export function Header() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  function isActive(item: NavItem): boolean {
    if (item.to === "/") return currentPath === "/";
    if (item.to === "/products/$category" && item.params) {
      return currentPath === `/products/${item.params.category}`;
    }
    return currentPath === item.to;
  }

  return (
    <header className="bg-card border-b-2 border-primary/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="header-logo"
          >
            <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm group-hover:bg-primary/80 transition-smooth">
              <span className="text-primary-foreground font-display font-black text-sm">
                N
              </span>
            </div>
            <span className="font-display font-black text-lg tracking-wider uppercase text-foreground group-hover:text-primary transition-smooth hidden sm:block">
              NEXON SMP STORE
            </span>
            <span className="font-display font-black text-lg tracking-wider uppercase text-foreground group-hover:text-primary transition-smooth sm:hidden">
              NEXON
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            data-ocid="header-nav"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.label} item={item} active={isActive(item)} />
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/admin"
              className="hidden md:flex items-center gap-1 px-3 py-1.5 text-xs font-display font-bold tracking-wider uppercase text-muted-foreground hover:text-primary border border-border hover:border-primary/50 rounded-sm transition-smooth"
              data-ocid="header-admin-link"
            >
              <Shield size={12} />
              Admin
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center justify-center w-10 h-10 border-2 border-primary/60 hover:border-primary bg-card hover:bg-primary/10 rounded-sm transition-smooth"
              data-ocid="header-cart-btn"
            >
              <ShoppingCart size={18} className="text-primary" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1.5 -right-1.5 h-4 w-4 flex items-center justify-center p-0 text-[10px] font-display font-black bg-accent text-accent-foreground rounded-none border-0">
                  {totalItems > 9 ? "9+" : totalItems}
                </Badge>
              )}
            </Link>

            <button
              type="button"
              className="md:hidden flex items-center justify-center w-10 h-10 text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              data-ocid="header-mobile-menu-btn"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden border-t border-border py-3 pb-4"
            data-ocid="header-mobile-menu"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                item={item}
                active={isActive(item)}
                onClick={() => setMobileOpen(false)}
              />
            ))}
            <Link
              to="/admin"
              className="flex items-center gap-1 px-3 py-2.5 font-display font-bold text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth"
              onClick={() => setMobileOpen(false)}
            >
              <Shield size={12} />
              Admin
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
