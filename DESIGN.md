# Design Brief

## Tone & Purpose
Game-inspired ecommerce with blocky, geometric aesthetic tied to Minecraft SMP branding. Dark environment with deliberate emerald green + orange color blocking. High contrast for clarity.

## Color Palette

| Token | OKLCH | Usage |
|-------|-------|-------|
| Background | `0.12 0 0` | Deep charcoal, primary surface |
| Foreground | `0.92 0 0` | Cream/near-white text |
| Primary (Emerald) | `0.48 0.19 122` | Accent buttons, highlights, brand color |
| Accent (Orange) | `0.65 0.16 32` | CTA buttons, notifications, emphasis |
| Card | `0.15 0 0` | Lifted surface for products |
| Border | `0.22 0 0` | Subtle dividers, 2px minimum |
| Destructive | `0.55 0.22 25` | Warnings, refund actions |

## Typography
- **Display**: Bricolage Grotesque (chunky, geometric, blocky) — hero, headings, branding
- **Body**: DM Sans (clean sans, high readability) — paragraphs, descriptions, metadata
- **Mono**: JetBrains Mono (code, IDs) — order numbers, currency amounts

## Shape Language
- Border radius: `0.25rem` (sharp corners, minimal rounding)
- No curves; grid-based layout reflecting voxel aesthetic
- Buttons: sharp 2px borders with emerald or orange fills
- Cards: minimal elevation, thin border separator

## Structural Zones

| Zone | Treatment |
|------|-----------|
| Header/Nav | `bg-card` with `border-b border-border`, Bricolage branding |
| Hero Banner | `bg-secondary` with emerald accent stripe, full-width |
| Product Grid | `bg-background`, 3-4 column layout (`md:`, `lg:`), card-based |
| Footer | `bg-card border-t border-border`, minimal content, emerald link hover |

## Component Patterns
- Button hierarchy: Primary (Emerald bg) > Accent (Orange bg) > Ghost (text-only)
- Product cards: image area + text, emerald border on hover, sharp shadow
- Forms: `bg-input` with `border-border`, emerald focus ring
- Tags: `bg-muted text-muted-foreground`, emerald variant for highlights

## Motion & Interaction
- Hover: `opacity-90` for buttons, `shadow-primary/20` for cards
- Active: `scale-95` for buttons (press feedback)
- Transitions: 300ms smooth cubic-bezier(0.4, 0, 0.2, 1)
- No bouncing or easing-out animations; geometric feel

## Accessibility & Contrast
- Foreground on background: `0.92 - 0.12 = 0.80` lightness difference (excellent)
- Primary on background: emerald `122°` hue, sufficient saturation for visibility
- Accent on background: orange `32°` hue, high contrast
- Minimum 2px borders for interactive targets

## Differentiation
Minecraft gaming aesthetic with grid-inspired layout, sharp geometry, and strategic color blocking (emerald + orange). Blocky typography reinforces brand alignment. No generic e-commerce UI — every element reflects the gaming context.
