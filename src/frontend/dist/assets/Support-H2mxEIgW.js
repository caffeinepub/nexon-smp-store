import { c as createLucideIcon, j as jsxRuntimeExports, L as Link } from "./index-BzSv2rwg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode);
const FAQ_ITEMS = [
  {
    q: "How long does delivery take?",
    a: "Most purchases are applied to your Minecraft account within 1-5 minutes of payment confirmation. If it takes longer, please contact support."
  },
  {
    q: "What Minecraft username do I enter?",
    a: "Use your exact Java Edition username — it's case-sensitive. Double-check it before completing checkout."
  },
  {
    q: "Can I get a refund?",
    a: "All sales are final as items are digitally delivered to your account. Contact us if something went wrong on our end."
  },
  {
    q: "What servers can I use my perks on?",
    a: "All purchases apply to NEXON SMP servers only. They are not transferable to other servers."
  },
  {
    q: "My rank wasn't applied, what do I do?",
    a: "First, try logging out and back in on the server. If it still doesn't appear after 10 minutes, contact support with your order ID."
  },
  {
    q: "Do ranks expire?",
    a: "No — all ranks and perks are permanent unless you violate server rules."
  }
];
function Support() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-6 bg-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl tracking-tight uppercase text-foreground", children: "SUPPORT & FAQ" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body", children: "Find answers to common questions or reach out to our team." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12", children: [
      {
        icon: MessageSquare,
        title: "Discord",
        desc: "Fastest response via our Discord server.",
        cta: "Join Discord",
        href: "#"
      },
      {
        icon: Mail,
        title: "Email Support",
        desc: "Send us an email and we'll respond within 24h.",
        cta: "support@nexonsmp.com",
        href: "mailto:support@nexonsmp.com"
      },
      {
        icon: CircleHelp,
        title: "In-Game Help",
        desc: "Use /support on the server to open a ticket.",
        cta: "Learn More",
        href: "#"
      }
    ].map(({ icon: Icon, title, desc, cta, href }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href,
        className: "card-minecraft p-5 flex flex-col gap-3 group hover:border-primary/60 transition-smooth",
        "data-ocid": `support-card-${title.toLowerCase().replace(/\s+/g, "-")}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 flex items-center justify-center bg-primary/20 border border-primary/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm tracking-wider uppercase text-foreground mb-1 group-hover:text-primary transition-smooth", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mb-2", children: desc }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-display font-bold text-primary uppercase tracking-wider", children: [
              cta,
              " →"
            ] })
          ] })
        ]
      },
      title
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-6 bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl tracking-wider uppercase text-foreground", children: "FREQUENTLY ASKED QUESTIONS" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FAQ_ITEMS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-minecraft p-5",
          "data-ocid": "faq-item",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm tracking-wider uppercase text-foreground mb-2", children: item.q }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: item.a })
          ]
        },
        item.q
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 text-center border-t border-border pt-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm mb-4", children: "Still need help?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "inline-flex items-center gap-1 text-xs font-display font-bold tracking-widest uppercase text-primary hover:underline",
          children: "← Back to Store"
        }
      )
    ] })
  ] });
}
export {
  Support
};
