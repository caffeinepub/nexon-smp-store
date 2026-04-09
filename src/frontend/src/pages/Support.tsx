import { Link } from "@tanstack/react-router";
import { HelpCircle, Mail, MessageSquare } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "How long does delivery take?",
    a: "Most purchases are applied to your Minecraft account within 1-5 minutes of payment confirmation. If it takes longer, please contact support.",
  },
  {
    q: "What Minecraft username do I enter?",
    a: "Use your exact Java Edition username — it's case-sensitive. Double-check it before completing checkout.",
  },
  {
    q: "Can I get a refund?",
    a: "All sales are final as items are digitally delivered to your account. Contact us if something went wrong on our end.",
  },
  {
    q: "What servers can I use my perks on?",
    a: "All purchases apply to NEXON SMP servers only. They are not transferable to other servers.",
  },
  {
    q: "My rank wasn't applied, what do I do?",
    a: "First, try logging out and back in on the server. If it still doesn't appear after 10 minutes, contact support with your order ID.",
  },
  {
    q: "Do ranks expire?",
    a: "No — all ranks and perks are permanent unless you violate server rules.",
  },
];

export function Support() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-1 w-6 bg-primary" />
          <h1 className="font-display font-black text-3xl tracking-tight uppercase text-foreground">
            SUPPORT & FAQ
          </h1>
        </div>
        <p className="text-muted-foreground font-body">
          Find answers to common questions or reach out to our team.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {[
          {
            icon: MessageSquare,
            title: "Discord",
            desc: "Fastest response via our Discord server.",
            cta: "Join Discord",
            href: "#",
          },
          {
            icon: Mail,
            title: "Email Support",
            desc: "Send us an email and we'll respond within 24h.",
            cta: "support@nexonsmp.com",
            href: "mailto:support@nexonsmp.com",
          },
          {
            icon: HelpCircle,
            title: "In-Game Help",
            desc: "Use /support on the server to open a ticket.",
            cta: "Learn More",
            href: "#",
          },
        ].map(({ icon: Icon, title, desc, cta, href }) => (
          <a
            key={title}
            href={href}
            className="card-minecraft p-5 flex flex-col gap-3 group hover:border-primary/60 transition-smooth"
            data-ocid={`support-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="w-10 h-10 flex items-center justify-center bg-primary/20 border border-primary/40">
              <Icon size={18} className="text-primary" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm tracking-wider uppercase text-foreground mb-1 group-hover:text-primary transition-smooth">
                {title}
              </h3>
              <p className="text-xs text-muted-foreground font-body mb-2">
                {desc}
              </p>
              <span className="text-xs font-display font-bold text-primary uppercase tracking-wider">
                {cta} →
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* FAQ */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="h-1 w-6 bg-accent" />
          <h2 className="font-display font-black text-xl tracking-wider uppercase text-foreground">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.q}
              className="card-minecraft p-5"
              data-ocid="faq-item"
            >
              <h3 className="font-display font-bold text-sm tracking-wider uppercase text-foreground mb-2">
                {item.q}
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 text-center border-t border-border pt-8">
        <p className="text-muted-foreground font-body text-sm mb-4">
          Still need help?
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs font-display font-bold tracking-widest uppercase text-primary hover:underline"
        >
          ← Back to Store
        </Link>
      </div>
    </div>
  );
}
