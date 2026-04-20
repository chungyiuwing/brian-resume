# Brian Resume Website — Design Ideas

## Response 1
<response>
<text>
**Design Movement:** Swiss International Typographic Style (Helvetica Era)
**Core Principles:** Grid rigidity, typographic hierarchy, functional minimalism, information density with clarity
**Color Philosophy:** Off-white (#F5F4F0) background with deep charcoal (#1A1A1A) text; a single accent of muted gold (#B8962E) for key highlights. Evokes credibility and institutional trust.
**Layout Paradigm:** Strict 12-column grid with asymmetric section breaks. Left column anchors navigation/labels; right column carries content. No centered hero.
**Signature Elements:** Thin horizontal rules as section dividers; oversized section numerals (01, 02, 03) in light gray; monospaced timestamps
**Interaction Philosophy:** Hover reveals underlines; scroll triggers section number counters
**Animation:** Subtle fade-in on scroll, no bounce or spring
**Typography System:** DM Serif Display (headings) + DM Mono (labels/dates) + DM Sans (body)
</text>
<probability>0.07</probability>
</response>

## Response 2
<response>
<text>
**Design Movement:** Editorial Magazine / Brutalist-lite
**Core Principles:** Contrast as communication, raw typographic scale, deliberate asymmetry, bold sectioning
**Color Philosophy:** Pure white (#FFFFFF) with jet black (#0D0D0D) text; electric teal (#00B4A6) as the sole accent. Confident, modern, Hong Kong fintech energy.
**Layout Paradigm:** Sidebar-anchored layout: fixed left sidebar (15%) with vertical nav dots + name; main content scrolls right. Sections bleed edge-to-edge.
**Signature Elements:** Large rotated section labels on the left margin; thick left-border accent bars on job cards; full-bleed dark header band
**Interaction Philosophy:** Section dots in sidebar highlight on scroll; job cards lift on hover with teal left-border glow
**Animation:** Slide-in from left for sidebar; staggered fade-up for content cards on scroll
**Typography System:** Syne (display headings, bold) + Space Grotesk (body, medium weight) — no Inter
</text>
<probability>0.09</probability>
</response>

## Response 3
<response>
<text>
**Design Movement:** Contemporary Finance / Quiet Luxury
**Core Principles:** Restrained elegance, data-forward clarity, premium whitespace, subtle depth
**Color Philosophy:** Warm off-white (#FAFAF8) background; dark slate (#1C2B3A) for text; a refined navy-blue accent (#1B4F8A) for interactive elements and highlights. Signals professionalism without coldness.
**Layout Paradigm:** Full-width top hero with name/title, then alternating two-column and single-column sections. Timeline on the right for experience, skills grid on the left.
**Signature Elements:** Frosted-glass stat cards for key metrics (15% growth, 6 merchants, etc.); subtle dot-grid texture on hero; thin serif quote marks on paper publication
**Interaction Philosophy:** Smooth scroll with section fade; stat numbers count up on viewport entry
**Animation:** Number counter animations for metrics; card entrance with subtle scale-up
**Typography System:** Playfair Display (name/hero) + Outfit (section headers) + Source Sans 3 (body)
</text>
<probability>0.08</probability>
</response>

---

## Selected Design: Response 2 — Editorial Magazine / Brutalist-lite

**Rationale:** This approach best reflects Brian's profile as a young, ambitious fintech professional in Hong Kong. The sidebar navigation creates a sophisticated, non-generic layout. The teal accent aligns with fintech branding energy. The bold typographic scale communicates confidence without being garish.

### Design Tokens to enforce across all files:
- **Fonts:** Syne (headings) + Space Grotesk (body)
- **Colors:** Background #FFFFFF, Text #0D0D0D, Accent Teal #00B4A6, Sidebar dark #0D1117
- **Layout:** Fixed left sidebar 240px; main content with generous padding
- **Cards:** White bg, 1px border, teal left-border on hover, subtle shadow
- **Sections:** Rotated label text on left margin; thick accent bar on active sidebar item
- **Animation:** Staggered fade-up (framer-motion), sidebar scroll-spy
