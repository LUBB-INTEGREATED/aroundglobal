---
name: Around Global
description: Arabic-first sourcing office in Guangzhou; the site proves how a trader's money and goods are protected, then opens a WhatsApp deal.
colors:
  navy: "#0B2D61"
  navy-deep: "#08224A"
  midnight: "#061938"
  action: "#F0B429"
  action-hover: "#E0A11B"
  verified: "#0E7C86"
  verified-deep: "#0A5C6B"
  verified-tint: "#E3F3F2"
  mint: "#8ED1CE"
  risk: "#B42318"
  risk-tint: "#FEF3F2"
  risk-line: "#F4C7C3"
  risk-soft: "#FDA29B"
  sand: "#F6EFE3"
  sand-deep: "#EADFCB"
  paper: "#FBF8F3"
  clay: "#9A5B13"
  ink: "#3D4654"
  meta: "#5E6B7E"
  line: "#C9D1DB"
  edge: "#D9E0EA"
  hair: "#E3E8EE"
  fog: "#F4F6F9"
  white: "#FFFFFF"
  whatsapp: "#25D366"
typography:
  display:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "0em"
  headline:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "0em"
  title:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.35
  subtitle:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
  lead:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
  small:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.7
  caption:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Cairo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
  latin:
    fontFamily: "Poppins, Cairo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "tnum"
rounded:
  control: "16px"
  pill: "999px"
  card: "28px"
  card-lg: "36px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  section-sm: "56px"
  section-lg: "80px"
  container: "1260px"
components:
  button-action:
    backgroundColor: "{colors.action}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "16px 24px"
  button-action-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.navy}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "16px 20px"
  button-secondary-dark:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "16px 20px"
  chip-selected:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip-default:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  badge-verified:
    backgroundColor: "{colors.verified-tint}"
    textColor: "{colors.verified-deep}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  notice-risk:
    backgroundColor: "{colors.risk-tint}"
    textColor: "{colors.risk}"
    rounded: "{rounded.control}"
    padding: "16px 20px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
---

# Design System: Around Global

## Overview

**Creative North Star: "The Deal Desk in Guangzhou"**

The site behaves like the desk a trader would sit at in the Guangzhou office: calm navy structure, paperwork laid out plainly, and a few marks that mean something. A green-teal stamp means our team checked it. A red note means money is at risk. One warm saffron button means "start the conversation". Nothing else competes for the eye.

The system is Arabic first (RTL, Cairo) and mirrors into English (LTR, Poppins). Pages are content-dense but unhurried: generous line height for Arabic body text, bold headings that never go above 700, white and fog surfaces, and full-bleed hero bands that tell the visitor which part of the site they are in before they read a word. Isometric 3D renders appear on inner pages; real photography is pending and must not be faked.

**Key Characteristics:**
- One action color, one verification color, one risk color; everything else is navy and neutral.
- Each site section owns its hero surface; buttons and navigation never change.
- Arabic-first type with zero letter-spacing; logical (start/end) layout so RTL and LTR mirror.
- Soft, long, navy-tinted shadows on pills and cards; generous radii.

## Colors

A cool navy and neutral world, warmed by one saffron action and two warm paper tones, with teal held back as a seal of verification.

### Primary
- **Guangzhou Navy** (navy): headings, navigation, selected chips and tabs, dark hero bands for Services, and the closing CTA card. It comes from the logo and is the structure of every page.
- **Midnight Ledger** (midnight): the darkest surface. Trust pages (how we work, who we serve, confidentiality, about, case studies), the homepage confidentiality vault, and the footer.

### Secondary
- **Port Saffron** (action): the only button color. Navy label on it (7.2:1). Hover deepens to action-hover. Never text, icon or border on light surfaces (1.86:1 against white).

### Tertiary
- **Inspection Teal** (verified, verified-deep, verified-tint): only for things Around Global has checked or protects: verified supplier badges, inspection passes, "our team handles" columns, official-bank-account and confidentiality statements, ticks in lists of what we guarantee. Use verified-deep for text under 14px or on verified-tint. **Seal Mint** (mint) is the same meaning on dark surfaces, and the light accent text on navy and midnight heroes.
- **Loss Red** (risk, risk-tint, risk-line; risk-soft on dark): warnings, common mistakes, money-at-risk moments, form errors.

### Neutral
- **Ink** (ink): body text (9.5:1 on white).
- **Meta Slate** (meta): the lightest text allowed on light surfaces: captions, metadata, helper text (5.4:1 on white, 5.0:1 on fog).
- **Hairline / Edge / Line** (hair, edge, line): card borders, control borders, separators, in that order of strength.
- **Fog** (fog): cool alternate section surface and the Tools hero (with a 24px drafting grid).
- **Market Sand** (sand, sand-deep) with **Clay** (clay): the Markets section surface and its accent text (clay on sand 4.74:1).
- **Guide Paper** (paper): the Guides section surface; quiet and editorial.
- **WhatsApp Green** (whatsapp): the WhatsApp glyph and "online" dots only, never a button fill.

### Named Rules
**The One Button Rule.** Saffron is the only filled call-to-action color, used once per section. Chrome actions (the floating WhatsApp pill on desktop, the WhatsApp button in the phone bar) stay navy; secondary actions are outlined.

**The Seal Rule.** Teal is a seal, not a decoration. If removing it would not remove a claim that Around Global checked or protects something, it must not be teal.

**The Section Surface Rule.** A visitor knows where they are from the hero band: Services navy, Markets sand, Guides paper, Tools fog grid, trust pages midnight, Suppliers white, Home white with its 3D stage. The closing band before the footer follows the section.

## Typography

**Display Font:** Cairo (system-ui fallback), weights 400 to 700
**Body Font:** Cairo for Arabic; Poppins for English and Latin numerals
**Label/Mono Font:** Poppins with tabular numerals (`.font-latin`) for codes, prices, times and measurements

**Character:** Cairo at 700 carries Arabic headlines with authority without shouting; Poppins keeps Latin numerals and English copy geometric and clean beside it.

### Hierarchy
- **Display** (700, 30px mobile to 44px desktop, 1.16): page H1 in hero bands.
- **Headline** (700, 28px to 44px via `.section-title`, 1.18): section titles; balanced wrapping.
- **Title** (700 from 20px up, 600 at 17px to 18px, 1.35): card and step titles.
- **Body** (400 to 500, 15px to 17px, 1.8): Arabic reading text; keep lines near 65 to 75 characters.
- **Label** (600, 12px to 13px, 1.3): pills, metadata, form labels, buttons. Arabic text never goes below 12px.

### Named Rules
**The Weight Ceiling Rule.** Nothing is heavier than 700. Large headings take 700; small headings, labels and buttons take 600; body text stays at 400 to 500.

**The Zero Tracking Rule.** Arabic text never takes letter-spacing; emphasis comes from weight and size, not color.

## Layout

A centered 1260px container with 16px, 24px and 32px gutters (mobile, tablet, desktop). Sections stack with 56px to 80px vertical rhythm. Hero bands run full bleed above the container and carry the top padding that clears the floating navigation pill. Grids collapse to one column on phones; the phone layout keeps a fixed two-button bar at the bottom (WhatsApp in navy with a green glyph, quote outlined), so the page's own saffron button stays the only saffron on screen. All spacing uses logical start/end properties so the layout mirrors between Arabic and English.

## Elevation & Depth

Mostly flat tonal layering (white, fog, sand, paper, navy, midnight) with two long navy-tinted shadows for things that float.

### Shadow Vocabulary
- **Pill lift** (`box-shadow: 0 22px 55px -16px rgb(11 45 97 / 0.18), 0 4px 14px -2px rgb(11 45 97 / 0.06)`): the navigation pill, primary buttons, floating WhatsApp.
- **Card lift** (`box-shadow: 0 28px 65px -24px rgb(11 45 97 / 0.22)`): hero image cards, closing CTA card, dropdown panels.

## Shapes

Generous, friendly geometry: fully rounded pills for buttons, chips and navigation (999px); 16px controls and inner cards; 28px to 36px feature cards and image frames. Borders are 1px hairlines; colored side stripes are not used.

## Components

### Buttons
- **Shape:** fully rounded pill (999px).
- **Action:** saffron fill, navy label, extra-bold, pill lift; one per section.
- **Hover / Focus:** fill deepens to action-hover; focus shows a navy ring.
- **Secondary:** white fill, edge border, navy label; hover darkens the border to navy. On dark surfaces: transparent with a white/25 border and white label.

### Chips
- **Style:** pill, white with edge border and navy label.
- **State:** selected chips fill navy with white text (on dark panels, selected chips fill white with navy text).

### Cards / Containers
- **Corner Style:** 28px (36px on large feature cards), 16px for inner cards.
- **Background:** white on fog or sand, white/8 on navy.
- **Shadow Strategy:** card lift only on floating or hero cards; grid cards are flat with a hairline.
- **Border:** hair; sand-deep on sand surfaces.

### Inputs / Fields
- **Style:** white, hair border, 16px radius, 48px minimum height, navy text, meta placeholder.
- **Focus:** navy border plus a soft navy ring.
- **Error:** risk text below the field; required asterisks in risk.

### Navigation
- **Style:** floating white pill with blur; bold 13px links. The active section is underlined in the section accent; dropdown items highlight on fog. "Start your deal" is the saffron action. Mobile uses a navy round menu button and a drawer with a saffron action pinned at the bottom.

### Verified Badge (signature)
A teal-tint pill with a shield or check glyph and verified-deep text. It is the only teal element on supplier pages, so a trader learns to look for it.

## Do's and Don'ts

### Do:
- **Do** use saffron (action) for exactly one filled button per section, with a navy label.
- **Do** reserve teal for verification and protection claims, with a glyph (shield, check) so meaning never depends on color alone.
- **Do** start every inner page with its section's hero band and pass `tone="dark"` to breadcrumbs on navy or midnight.
- **Do** keep small grey text at meta or darker, and white text on dark surfaces at 70% opacity or more.
- **Do** use risk red for warnings, losses and errors.
- **Do** answer hover with a color or shadow step, and transition only the property that changes (`transition-colors`, `transition-[border-color,box-shadow]`).
- **Do** fill progress and score bars with one solid color.

### Don't:
- **Don't** use navy or teal as a filled call-to-action, or switch a button's color on hover to another role.
- **Don't** use amber or yellow for warnings; yellow means action here.
- **Don't** set saffron as text, icon or border on white, fog, sand or paper.
- **Don't** add a new accent hue per page; sections differ by surface, not by accent.
- **Don't** write raw hex in components; use the theme tokens in `src/index.css`.
- **Don't** use colored side stripes (border-start above 1px) on callouts or cards.
- **Don't** grow or lift elements on hover (`hover:scale-*`, `hover:-translate-y-*`), use `transition-all`, or animate status dots with ping.
- **Don't** decorate labels with stars or sparkles; a flagship service gets the quiet sand badge.
- **Don't** use half-pixel or sub-12px text sizes.
