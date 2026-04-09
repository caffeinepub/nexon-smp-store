import { Link } from "@tanstack/react-router";
import { Globe } from "lucide-react";
import { SiDiscord, SiX } from "react-icons/si";

const STORE_LINKS = [
  { label: "Ranks", category: "ranks" },
  { label: "Cosmetics", category: "cosmetics" },
  { label: "Crates", category: "crates" },
  { label: "Coins", category: "coins" },
] as const;

const HELP_LINKS = [
  { label: "FAQ", href: "/faq" as const },
  { label: "Support", href: "/support" as const },
  { label: "Terms of Service", href: "/terms" as const },
];

const SOCIAL_LINKS = [
  { icon: SiDiscord, href: "#", label: "Discord" },
  { icon: SiX, href: "#", label: "X / Twitter" },
  { icon: Globe, href: "#", label: "Website" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-card border-t-2 border-primary/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
                <span className="text-primary-foreground font-display font-black text-sm">
                  N
                </span>
              </div>
              <span className="font-display font-black text-base tracking-wider uppercase text-foreground">
                NEXON SMP STORE
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-body leading-relaxed max-w-xs">
              The official store for NEXON SMP. Get premium ranks, cosmetics,
              crates, and in-game currency to enhance your survival experience.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center border border-border hover:border-primary/60 hover:text-primary text-muted-foreground rounded-sm transition-smooth"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Store Links */}
          <div>
            <h4 className="font-display font-bold text-xs tracking-widest uppercase text-foreground mb-3">
              Store
            </h4>
            <ul className="space-y-2">
              {STORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to="/products/$category"
                    params={{ category: link.category }}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="font-display font-bold text-xs tracking-widest uppercase text-foreground mb-3">
              Help
            </h4>
            <ul className="space-y-2">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground font-body">
            &copy; {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground">
            NEXON SMP is not affiliated with Mojang Studios or Microsoft.
          </p>
        </div>
      </div>
    </footer>
  );
}
