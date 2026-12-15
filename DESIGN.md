---
name: SentinelOT
description: Passive, offline-first OT/ICS monitoring. Research prototype, FAST NUCES Islamabad.
colors:
  paper: "#ffffff"
  paper-soft: "#f6f7f6"
  paper-sunk: "#eef1ef"
  control-ink: "#0b1d24"
  control-ink-hover: "#17323b"
  ink-secondary: "#3a4c52"
  ink-muted: "#5a6a6f"
  hairline: "#e2e7e5"
  hairline-strong: "#cbd4d1"
  signal-lime: "#9bbd17"
  signal-lime-hover: "#adcf26"
  signal-lime-wash: "#eef5d6"
  signal-lime-ink: "#4b6107"
  night-shift: "#07181e"
  night-shift-raised: "#0f262d"
  night-text: "#ecf2ef"
  night-text-secondary: "#a8bbb5"
  night-hairline: "#23393f"
  stale-amber: "#c78a0c"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 3.1vw, 4rem)"
    fontWeight: 650
    lineHeight: 1.03
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.35rem + 1.9vw, 2.875rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.032em"
  display-hero:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 2.6vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  wordmark:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
  data-mono:
    fontFamily: "Geist Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.01em"
rounded:
  focus: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 4vw, 32px)"
  section: "clamp(72px, 9vw, 128px)"
  shell: "1200px"
  header: "68px"
components:
  button-primary:
    backgroundColor: "{colors.control-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.control-ink-hover}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.control-ink}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "46px"
  button-on-night:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.control-ink}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "46px"
  button-on-night-hover:
    backgroundColor: "{colors.signal-lime-hover}"
  window-frame:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.md}"
  window-bar:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.ink-muted}"
    height: "38px"
    padding: "0 14px"
  status-chip-lab:
    backgroundColor: "{colors.signal-lime-wash}"
    textColor: "{colors.signal-lime-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  status-chip-planned:
    backgroundColor: "{colors.paper-sunk}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
---

# Design System: SentinelOT

## Overview

**Creative North Star: "The Evidence Console"**

SentinelOT looks like a serious industrial security vendor that happens to show its working. The real product leads: every hero and tour slot holds an actual capture of the running prototype, framed as a console window, never a mock-up. Around it, the page is calm daylight paper with control-room ink, so the screenshots and the facts carry the weight. The reference pair is category credibility (Dragos, Nozomi) finished with Linear/Vercel-grade restraint.

Honesty is part of the look rather than small print. Status is shown, not hidden: a lime dot beside "Research prototype" in the hero, "Retained lab data" in every window bar, a lab/planned checklist dated "As of". Copy states exactly what the system does (an alert traces to "the decoded operation and the rule that matched") and nothing it has not done.

Rejected: the gradient-blob SaaS template, the hooded-hacker or matrix-green cliché, and invented social proof (logos, testimonials, metrics, certifications).

**Key Characteristics:**
- Real captures in window frames lead every persuasive surface.
- White and cool-grey paper, one deep night band per page at most, one lime accent.
- Hairline structure (1px rules, lists, tables) instead of icon-card grids.
- Geist throughout; Geist Mono only for protocol names, addresses and measurements.
- One authored motion moment per page; everything else is quiet.

## Colors

A daylight palette: paper and control ink, with a single signal colour reserved for "this is real / this is the action".

### Primary
- **Control Ink** (#0b1d24): headings, body ink, primary buttons, the active tab, avatars. Taken from the monogram. Hover lifts to **Control Ink Hover** (#17323b).
- **Signal Lime** (#9bbd17): status dots, the pipeline's drawn line and lit step numbers, the primary action on night bands (hover **Signal Lime Hover**, #adcf26). Never used for text on white.
- **Signal Lime Ink** (#4b6107): lime-family text on light grounds ("OT" in the wordmark, icons in capability lists, "In the lab" chips).

### Neutral
- **Paper** (#ffffff) and **Paper Soft** (#f6f7f6): alternating section grounds; soft sections carry a hairline top and bottom.
- **Paper Sunk** (#eef1ef): planned chips, step badges, tags.
- **Ink Secondary** (#3a4c52) and **Ink Muted** (#5a6a6f): ledes and supporting text; muted is the floor for small text (≥4.5:1 on white).
- **Hairline** (#e2e7e5) and **Hairline Strong** (#cbd4d1): all dividers, frame borders and secondary-button borders.
- **Night Shift** (#07181e), **Night Shift Raised** (#0f262d), **Night Text** (#ecf2ef), **Night Text Secondary** (#a8bbb5), **Night Hairline** (#23393f): the "How it works" band and the closing CTA panel.
- **Stale Amber** (#c78a0c): the 7px dot beside "Retained lab data" in window bars, and nothing else.

### Named Rules
**The One Signal Rule.** Lime marks status and the single main action; if two lime things compete in one viewport, one of them is wrong.
**The No Fake Live Rule.** Nothing pulses, ticks or counts up. The captures are retained lab data, and motion must never imply live telemetry.

## Typography

**Display / Body Font:** Geist (self-hosted variable woff2, weights 100–900), falling back to the system UI sans. Precise and neutral, with enough character at 650 weight to carry a headline without decoration.
**Label-Mono Font:** Geist Mono, only for data: protocol names, `sentinelot / view` window paths, protocol table names.

### Hierarchy
- **Display** (650, clamp 2.5–4rem, 1.03, -0.038em): inner-page H1s and the 404.
- **Display Hero** (650, clamp 2.5–3.5rem, 1.02): split-hero H1s on Home and Product, sized to set in three lines beside the console window.
- **Headline** (600, clamp 2–2.875rem, 1.08, -0.032em): section H2s, balanced wrapping.
- **Title** (600, 1.25rem, -0.015em): capability, team and evidence H3s.
- **Body** (400, 1.0625rem, 1.6): running text; ledes step up to 1.25rem in Ink Secondary, max ~34em.
- **Wordmark** (650, 1.1875rem, -0.025em): "SentinelOT" beside the monogram in header and footer.
- **Label** (500, 0.8125rem): captions, window bars, chips, footer headings. Sentence case, never uppercase-tracked kickers.

## Layout

A 1200px shell with fluid gutters (16–32px) and section padding of 72–128px. Section heads are a two-column split (headline left, lede right, aligned to the baseline) that stacks under 860px. Heroes are a 11:13 split of copy and console window, stacking under 1080px. Breakpoints: 1080px (heroes, tour, multi-column layouts collapse), 860px (mobile nav, stacked section heads, single-column lists), 560px (full-width buttons, single-column grids). The product tour is a 300px vertical tab rail plus stage on desktop, pill tabs above the stage below 1080px.

## Elevation & Depth

Mostly flat with tonal layering (paper / paper soft / night). Shadow is reserved for things that are objects: the product window and the selected tour tab.

**Shadow Vocabulary:**
- **Frame** (`0 1px 2px #0b1d240f, 0 28px 56px -28px #0b1d2445, 0 12px 24px -16px #0b1d241f`): console windows only.
- **Soft** (`0 1px 2px #0b1d240d, 0 8px 20px -12px #0b1d2426`): selected tab, Enlarge button, mobile menu sheet.

**The Objects Only Rule.** Cards, panels and lists get a hairline border, not a shadow.

## Shapes

Gently rounded and consistent: 4px only for focus-ring corners; 8px for buttons, tabs and modules; 12px for windows, panels and cards; 18px for the hardware viewer, architecture frame and CTA panel; pills only for status chips and mobile tour tabs. Borders are 1px hairlines; planned or roadmap items use a dashed border.

## Components

**Console window** (signature). Paper frame, 1px Hairline Strong border, 12px radius, Frame shadow; a 38px Paper Soft bar with a mono `sentinelot / <view>` path left and "Retained lab data" with a Stale Amber dot right. Captions sit 14px below in Label/Ink Muted and state capture date and data status.

**Buttons.** Primary: Control Ink fill, white 600 text, 46px tall, 8px radius, arrow icon nudges 3px right on hover. Secondary: Paper with Hairline Strong border, darkening to Ink Secondary on hover. On night grounds the primary becomes Signal Lime with ink text and the secondary a ghost with a Night Hairline border. Focus: 2px Signal Lime Ink outline, 3px offset.

**Request a demo.** Always a `mailto:` to the project lead with a prefilled subject; the closing panel says the site sends nothing itself.

**Product tour.** WAI-ARIA tabs (arrow keys, Home/End). The selected desktop tab is a raised paper chip revealing its description; screenshots enter with a 450ms blur-to-sharp fade; Enlarge opens a modal dialog with the full-size capture.

**Status panel.** A bordered list with a Paper Soft header ("As of <date>"), check or clock icons, and Lab / Planned pill chips.

**Capability list.** Two-column hairline grid with a 24px stroke icon in Signal Lime Ink, title, benefit line and detail; no card backgrounds.

**Pipeline** (the home page's authored motion). Three numbered steps under a night hairline. When scrolled into view a lime line draws left to right (1.2s) and steps settle in and light their numbers in sequence (260ms apart). Content is visible by default; reduced motion and no-JS show the final state.

**Navigation.** Sticky white header with a hairline bottom, wordmark left, three text links and a small primary "Request a demo" right; below 860px a Menu toggle opens a sheet. Product has a sticky in-page section nav whose current item fills with Control Ink.

## Do's and Don'ts

### Do:
- **Do** lead persuasive sections with a real capture in a console window, captioned with its date and data status.
- **Do** keep the prototype status visible in the first viewport of Home and in every status panel.
- **Do** use hairline lists, tables and two-column grids for features and facts.
- **Do** keep Geist Mono for protocol names, paths and measurements only.
- **Do** respect `prefers-reduced-motion`; every animation must have a visible static end state.

### Don't:
- **Don't** put eyebrow or kicker labels above headings.
- **Don't** use gradient text, glassmorphism, or a coloured bar down one side of a box.
- **Don't** build same-size icon-card grids as page structure.
- **Don't** add counters, pulsing dots, tickers or anything that implies live data.
- **Don't** invent customers, logos, testimonials, pricing, certifications, performance figures or team photos.
- **Don't** use Signal Lime (#9bbd17) as text on white.
