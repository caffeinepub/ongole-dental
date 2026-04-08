# Design Brief

## Direction

Cool Serene Healthcare — A light, airy, trust-building design system for a professional dental clinic website. Deep ocean blue primary with teal accents create medical authority while spacious layouts and soft shadows provide warmth and approachability.

## Tone

Calming, professional, patient-first — reject cold corporate sterility by using soft shadows, generous whitespace, and teal accent warmth to make healthcare feel welcoming and accessible.

## Differentiation

Teal accent CTAs (appointment buttons, service highlights) paired with deep ocean primary creates a distinctive, warm-yet-professional medical identity that avoids generic healthcare blue.

## Color Palette

| Token      | OKLCH            | Role                                        |
| ---------- | ---------------- | ------------------------------------------- |
| background | 0.98 0.008 230   | Cool cream off-white, primary surface       |
| foreground | 0.18 0.015 230   | Deep cool text, primary readable text       |
| card       | 1.0 0.004 230    | Pure white service/profile cards            |
| primary    | 0.42 0.14 240    | Deep ocean blue, trust-building headings    |
| accent     | 0.6 0.15 170     | Warm teal, CTAs and interactive highlights  |
| muted      | 0.94 0.01 230    | Subtle background for content sections      |

## Typography

- Display: Space Grotesk — modern medical authority, headings and hero text
- Body: Figtree — clean, highly readable, patient-friendly paragraphs and UI labels
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base md:text-lg leading-relaxed`

## Elevation & Depth

Subtle soft shadows (`shadow-sm` on cards, `shadow-md` on elevated CTAs) create visual hierarchy without sterile flatness. Layered backgrounds (white cards, muted sections) provide depth while maintaining calm, accessible visual rhythm.

## Structural Zones

| Zone    | Background         | Border               | Notes                                              |
| ------- | ------------------ | -------------------- | -------------------------------------------------- |
| Header  | Muted light blue   | `border-b border-border` | Logo + nav, professional anchor                    |
| Content | Alternating white/muted | —                  | Service cards (white), testimonials/about (muted)  |
| Footer  | Muted light blue   | `border-t border-border` | Contact info, mirrors header, professional anchor |

## Spacing & Rhythm

Generous section gaps (`py-16 md:py-24`) create breathing room and hierarchy. Card grids use consistent `gap-6 md:gap-8`. Interior card padding `p-6 md:p-8` ensures comfortable content consumption. Micro-spacing: `gap-4` for grouped UI elements.

## Component Patterns

- Buttons: Teal accent (`bg-accent text-accent-foreground`), rounded-lg (8px), shadow-elevated on hover, `transition-smooth`
- Cards: White background, rounded-lg (8px), `shadow-subtle`, border-border on hover
- Badges: Soft muted background with dark foreground, rounded-full, used sparingly for service categories

## Motion

- Entrance: Subtle fade-in on page load (`opacity-0 → opacity-100` over 0.3s)
- Hover: Cards lift with elevated shadow, buttons darken accent tone slightly, `transition-smooth` on all interactive elements
- Decorative: None — focus on functional motion only

## Constraints

- Never use raw hex colors or arbitrary Tailwind — semantic tokens only
- Avoid medical jargon in copy — use patient-friendly language
- Keep accent (teal) usage to CTAs and key highlights only — sparingly for maximum impact
- Maintain 0.7+ lightness difference between foreground and background (AA+ contrast)

## Signature Detail

Teal accent on appointment buttons and service highlights creates a distinctive warm-yet-professional identity that differentiates the clinic from sterile healthcare defaults and signals actionability to patients.
