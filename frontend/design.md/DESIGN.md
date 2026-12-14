---
name: Sonic Darkwave Discovery
colors:
  surface: '#19120c'
  surface-dim: '#19120c'
  surface-bright: '#413731'
  surface-container-lowest: '#140d08'
  surface-container-low: '#221a14'
  surface-container: '#261e18'
  surface-container-high: '#312822'
  surface-container-highest: '#3c332c'
  on-surface: '#efe0d6'
  on-surface-variant: '#dac2b3'
  inverse-surface: '#efe0d6'
  inverse-on-surface: '#382f28'
  outline: '#a28d7f'
  outline-variant: '#544338'
  surface-tint: '#ffb782'
  primary: '#ffb782'
  on-primary: '#4f2500'
  primary-container: '#e78b3f'
  on-primary-container: '#5a2c00'
  inverse-primary: '#934b00'
  secondary: '#f2bb95'
  on-secondary: '#49280d'
  secondary-container: '#664023'
  on-secondary-container: '#e2ad88'
  tertiary: '#50d7f1'
  on-tertiary: '#00363f'
  tertiary-container: '#00b1ca'
  on-tertiary-container: '#003e48'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdcc5'
  primary-fixed-dim: '#ffb782'
  on-primary-fixed: '#301400'
  on-primary-fixed-variant: '#703800'
  secondary-fixed: '#ffdcc5'
  secondary-fixed-dim: '#f2bb95'
  on-secondary-fixed: '#301400'
  on-secondary-fixed-variant: '#633e21'
  tertiary-fixed: '#a5eeff'
  tertiary-fixed-dim: '#50d7f1'
  on-tertiary-fixed: '#001f25'
  on-tertiary-fixed-variant: '#004e5a'
  background: '#19120c'
  on-background: '#efe0d6'
  surface-variant: '#3c332c'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '800'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.011em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: -0.006em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-tablet: 1.5rem
  gutter-desktop: 2rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
This design system powers a forward-thinking progressive web application engineered for independent music curation, active listeners, and emerging audio creators. The core philosophy centers on pure auditory meritocracy: blind discovery, algorithmic neutrality, and democratized exposure.

The aesthetic fuses **refined deep-graphite dark mode** with **warm amber and industrial teal accents** and **subtle dark glassmorphism**. The tone is nocturnal, subterranean, precision-focused, and unpretentious. Visual hierarchy strips away legacy vanity metrics (follower counts, commercial clout) in favor of raw sonics, waveform dynamics, and tactile discovery feedback. Interfaces prioritize hyper-responsive, haptic-friendly touch controls optimized for one-handed thumb interaction within mobile browser runtimes and installed standalone PWA contexts.

## Colors
The palette balances immersive graphite black depths with warm amber and industrial teal bioluminescent accents to evoke an underground laboratory or late-night mixing console:

- **Primary (`#B36217` - Burnished Amber):** High-impact warm tone signifying active discovery, confirmation, audio playback progress, and positive validation gestures.
- **Secondary (`#9A6D4C` - Muted Clay):** Co-dominant acoustic accent dedicated to stream waves, scrubbing tracks, active queue badges, and connection indicators.
- **Tertiary (`#00B1CA` - Industrial Cyan):** Atmospheric deep teal used selectively for background light bleeds, mystery badges, unrevealed track states, and VIP curation tags.
- **Neutral Palette (`#81756D` Base Canvas, `#121721` Card Surface, `#1A2232` Elevated Surface):** Zero-strain deep obsidian tones engineered to minimize OLED battery drain, reduce ocular fatigue, and provide stark contrast for translucent elements.
- **Borders & Ghost Dividers (`rgba(255, 255, 255, 0.08)`):** Restrained structural framing to ensure razor-sharp legibility without visual clutter.

## Typography
The system deploys **Plus Jakarta Sans** for headlines and display elements, bringing a contemporary, geometric character with sculpted terminals that echo dynamic audio gear. Body text, dense meta-information, metadata tags, and track timers leverage **Inter** for clean readability and balanced tabular numerals.

- Headings use tight letter-spacing to provide a modern identity.
- Labels and micro-badges employ uppercase formatting with increased letter spacing (`0.04em` to `0.08em`) to guarantee immediate scan speed on high-density displays.
- Tabular figures (`tnum`) must be forced on all durations, scrub bars, and discovery counters to prevent jitter during real-time playback.

## Layout & Spacing
A fluid column-grid structure engineered mobile-first accommodates varying screen contexts from compact viewports to ultrawide desktop audio workstations:

- **Mobile Viewports (<640px):** Single-column fluid stack with dynamic bottom safe-area compensation for floating playback controls and browser navigation chrome (`padding-bottom: calc(space-xl + env(safe-area-inset-bottom))`). Gutter and margin locked at `1rem`.
- **Tablet (640px–1024px):** 6-column grid with split-panel layout: Blind Discovery Deck dominant on left, real-time Fair Queue sidebar on right. Gutter increases to `1.5rem`.
- **Desktop (>1024px):** 12-column fixed-max layout (capped at 1280px container width) centered, distributing visual balance across master transport, waveform spectrums, and community vetting controls.
- **Rhythm Rules:** All layout padding adheres to standard 4px/8px baselines. Micro controls use `space-xs` and `space-sm`, interactive lists apply `space-md` gaps, and major discovery modules transition across `space-xl` dividers.

## Elevation & Depth
Depth in this system avoids heavy opaque shadows. Instead, it relies on layered luminance, dark glassmorphism, and neon optical diffusions:

- **Base Layer (Ground Zero):** Pure `#81756D` matte backdrop with optional organic background radial blurs of `#00B1CA` (opacity 12%, blur 120px) to simulate spatial ambiance.
- **Surface Layer (Cards & Queues):** `#121721` base at 75% opacity backed by `backdrop-filter: blur(20px)` and enclosed with a crisp 1px ghost border (`rgba(255, 255, 255, 0.07)`).
- **Elevated Interactive Layer (Modals & Persistent Floating Player):** `#1A2232` at 85% opacity, `backdrop-filter: blur(28px)`, reinforced by a top-edge highlight border (`rgba(179, 98, 23, 0.25)`) and an ambient, low-spread drop shadow (`0 16px 36px rgba(0, 0, 0, 0.65)`).
- **Glow & Active States:** Glowing halos replace standard elevation on interactive buttons and live waveforms using drop shadows tinted with the primary and secondary tones (`0 0 20px rgba(179, 98, 23, 0.35)` and `0 0 20px rgba(154, 109, 76, 0.35)`).

## Shapes
The system applies a consistent curvature level (`roundedness: 2` — default base `0.5rem` / 8px) balancing tactile accessibility and contemporary tech architecture:

- **Buttons & Chips:** Pill radii or standard rounded forms (`0.75rem` to full `9999px` for tactile scrubbing controls and blind reaction buttons) to provide comfortable touch targets.
- **Discovery Cards & Modals:** Standard `1rem` (`rounded-lg`) up to `1.5rem` (`rounded-xl`) outer corners with nested interior content observing concentric border radii (`outer radius - padding = inner radius`).
- **Data Meters & Waveform Pillars:** Symmetrically rounded caps (`0.25rem`) that ensure dynamic equalizer bars and queue fairness meters feel organic and cohesive.

## Components

### Buttons
- **Primary Action (Reveal / Keep):** Solid `#B36217` fill, dark `#81756D` typography (`label-lg`), pill-rounded (`9999px`). States: Hover deepens to a warm bloom (`box-shadow: 0 0 16px rgba(179, 98, 23, 0.45)`); active scale down to `0.97`.
- **Secondary (Pass / Skip):** Translucent glass surface (`rgba(255, 255, 255, 0.05)`), border `1px solid rgba(255, 255, 255, 0.12)`, text `#FFFFFF`. Hover triggers `#9A6D4C` border accent and subtle text tinting.
- **Icon / Transport Triggers:** Minimum 48x48px hit area for mobile thumb interaction, centered vector icons, circular background highlighting on press.

### Chips & Badges
- **Genre & Fair-Exposure Tag:** Capsule-shaped, padding `4px 10px`, typography `label-sm`. Background `rgba(18, 23, 33, 0.8)`, border `1px solid rgba(255, 255, 255, 0.08)`.
- **Status Indicator (Blind Mode):** Accent gradient (`#00B1CA` to `#9A6D4C`), pulsating status pip (4px) signifying that artist identity remains obscured until song evaluation completes.

### Cards (Blind Discovery Canvas)
- **Structure:** Edge-to-edge container on mobile, rounded card (`1.5rem`) on desktop. Translucent `#121721` with `backdrop-filter: blur(24px)`.
- **Content:** Dynamic audio waveform container in `#B36217` / `#9A6D4C`, masked metadata block displaying abstract sonic descriptors rather than identifying information (follower counts, profile photos).

### Lists & Queues (Fair-Exposure System)
- Compact, high-density rows separated by subtle dividers (`rgba(255, 255, 255, 0.04)`).
- Left: Index rank and time-in-queue metric using monospace tabular numbers.
- Center: Anonymized track title or sound snippet.
- Right: Quick audition control and fairness algorithm exposure-tier dot.

### Inputs & Controls
- **Scrubbers & Sliders:** 4px track base (`rgba(255, 255, 255, 0.15)`), active fill rendered in linear gradient (`#B36217` to `#9A6D4C`), with a 14px circular thumb equipped with a subtle glow on active scrub.
- **Search & Filter Fields:** Enclosed in `#121721`, ghost-bordered (`rgba(255, 255, 255, 0.1)`), glowing industrial cyan focus ring (`0 0 0 2px rgba(0, 177, 202, 0.4)`).
- **Checkboxes & Toggles:** High-contrast toggle switches shifting from neutral charcoal to vibrant `#B36217` with quick, elastic spring physics.

### Persistent Floating Player (PWA docked bar)
- Floating dock docked 12px above bottom safe area. Frosted glass (`#81756D` at 88% opacity, 30px blur), rim-lit with a subtle cyan-to-amber gradient line across the top edge. Integrates mini waveform progress, instant like/dislike triage, and smooth track transitions.