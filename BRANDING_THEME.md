# Predix Brand & Design System

A comprehensive design system for the Predix e-sports prediction/trading platform.

---

## Table of Contents

1. [Brand Identity](#brand-identity)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Components](#components)
6. [Icons & Imagery](#icons--imagery)
7. [Animation & Interactions](#animation--interactions)
8. [Responsive Guidelines](#responsive-guidelines)

---

## Brand Identity

### Brand Name
**Predix** - An e-sports prediction and trading platform

### Logo
- **Wordmark:** "predix" in lowercase, custom sans-serif typeface
- **Style:** Clean, modern, slightly rounded letterforms
- **Color:** White on dark backgrounds

### Brand Voice
- Professional yet approachable
- Gaming/e-sports culture aware
- Financial/trading terminology integrated
- Action-oriented language ("Trade", "Connect", "Win")

### Target Audience
- E-sports enthusiasts
- Crypto/DeFi users (wallet-based authentication)
- Sports bettors interested in e-sports markets

---

## Color System

### Primary Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Background Primary** | `#0A0A0C` | rgb(10, 10, 12) | Main app background |
| **Background Secondary** | `#121214` | rgb(18, 18, 20) | Cards, panels, elevated surfaces |
| **Background Tertiary** | `#1A1A1E` | rgb(26, 26, 30) | Input fields, nested containers |
| **Surface** | `#242428` | rgb(36, 36, 40) | Buttons, chips, interactive elements |

### Accent Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Teal/Mint (Primary CTA)** | `#3ECDB4` | rgb(62, 205, 180) | Primary buttons, buy actions, success states, links |
| **Coral/Red** | `#F05A5A` | rgb(240, 90, 90) | Sell actions, live indicators, alerts, Team A cards |
| **Cyan/Blue** | `#4CC9F0` | rgb(76, 201, 240) | Team B cards, secondary highlights, charts |

### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Success** | `#3ECDB4` | Positive changes, confirmations |
| **Warning** | `#F0A500` | Caution states, pending |
| **Error** | `#F05A5A` | Errors, destructive actions |
| **Live** | `#F05A5A` | Live match indicator (with pulse animation) |

### Text Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Text Primary** | `#FFFFFF` | Headlines, important content |
| **Text Secondary** | `#A0A0A8` | Descriptions, labels |
| **Text Tertiary** | `#6B6B73` | Placeholders, disabled text |
| **Text Accent** | `#3ECDB4` | Links, interactive text, values |

### Gradients

```css
/* Team Card Red Gradient (Team A - favored) */
background: linear-gradient(180deg, #2D1A1A 0%, #1A0A0A 100%);
border: 1px solid #F05A5A;

/* Team Card Gray/Blue Gradient (Team B - underdog) */
background: linear-gradient(180deg, #1A2D2D 0%, #0A1A1A 100%);
border: 1px solid #4CC9F0;

/* Progress Bar (Odds) */
background: linear-gradient(90deg, #F05A5A 0%, #F05A5A 70%, #4CC9F0 70%, #4CC9F0 100%);
```

---

## Typography

### Font Family

**Primary Font:** Inter, SF Pro Display, or similar modern sans-serif

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Type Scale

| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| **H1 - Hero** | 48px | 700 | 1.1 | -0.02em |
| **H2 - Section Title** | 32px | 700 | 1.2 | -0.01em |
| **H3 - Card Title** | 24px | 600 | 1.3 | 0 |
| **H4 - Subsection** | 18px | 600 | 1.4 | 0 |
| **Body Large** | 16px | 400 | 1.5 | 0 |
| **Body** | 14px | 400 | 1.5 | 0 |
| **Body Small** | 12px | 400 | 1.5 | 0.01em |
| **Caption** | 11px | 500 | 1.4 | 0.02em |
| **Label/Tag** | 10px | 600 | 1.2 | 0.05em |

### Special Text Treatments

```css
/* Price/Value Display */
.price-large {
  font-size: 48px;
  font-weight: 300;
  color: #6B6B73;
}

/* Live Badge */
.live-text {
  font-size: 12px;
  font-weight: 600;
  color: #F05A5A;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

/* Tournament Label */
.tournament-label {
  font-size: 14px;
  font-weight: 500;
  color: #A0A0A8;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
```

---

## Spacing & Layout

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Tight spacing, inline elements |
| `space-2` | 8px | Icon gaps, compact lists |
| `space-3` | 12px | Button padding, card gaps |
| `space-4` | 16px | Section gaps, card padding |
| `space-5` | 20px | Component spacing |
| `space-6` | 24px | Large component gaps |
| `space-8` | 32px | Section separators |
| `space-10` | 40px | Page section spacing |
| `space-12` | 48px | Major sections |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 4px | Small chips, tags |
| `radius-md` | 8px | Buttons, inputs, small cards |
| `radius-lg` | 12px | Cards, panels |
| `radius-xl` | 16px | Large modals, hero cards |
| `radius-full` | 9999px | Pills, circular buttons |

### Container Widths

```css
--container-sm: 640px;   /* Narrow content */
--container-md: 768px;   /* Medium content */
--container-lg: 1024px;  /* Wide content */
--container-xl: 1280px;  /* Full-width content */
--container-max: 1440px; /* Maximum width */
```

### Layout Grid

- **Desktop:** 12-column grid, 24px gutters
- **Tablet:** 8-column grid, 16px gutters
- **Mobile:** 4-column grid, 16px gutters

---

## Components

### Navigation Bar

```
Height: 64px
Background: #0A0A0C with subtle border-bottom
Logo: Left-aligned
Search: Center, with icon prefix
CTA: Right-aligned "Connect Wallet" button
```

**Search Input:**
```css
background: #1A1A1E;
border: 1px solid #242428;
border-radius: 8px;
padding: 10px 16px 10px 40px;
color: #A0A0A8;
placeholder: "Search tournaments, matches or teams";
```

### Buttons

#### Primary Button (CTA)
```css
background: #3ECDB4;
color: #0A0A0C;
font-weight: 600;
padding: 12px 24px;
border-radius: 8px;
cursor: pointer;

/* Hover */
background: #35B89E;

/* Active */
background: #2DA389;
```

#### Secondary Button (Outline)
```css
background: transparent;
border: 1px solid #3ECDB4;
color: #3ECDB4;
padding: 12px 24px;
border-radius: 8px;
cursor: pointer;
```

#### Team Selection Buttons
```css
/* Team A - Red/Coral */
background: rgba(240, 90, 90, 0.15);
border: 1px solid #F05A5A;
color: #FFFFFF;
border-radius: 8px;
padding: 10px 20px;
cursor: pointer;

/* Team B - Cyan */
background: rgba(76, 201, 240, 0.15);
border: 1px solid #4CC9F0;
color: #FFFFFF;
```

#### Amount Preset Buttons
```css
background: #1A1A1E;
border: 1px solid #242428;
color: #A0A0A8;
padding: 8px 16px;
border-radius: 8px;
min-width: 48px;
cursor: pointer;

/* Active State */
background: #242428;
color: #FFFFFF;
```

### Team Cards

#### Structure
```
┌─────────────────────────────────┐
│  [Tournament Badge - top border] │
│  "MKL SPRING 2025"              │
│  "0 SHARES" (coral/cyan badge)  │
│                                 │
│        [Team Logo]              │
│      [Team Name]                │
│                                 │
│  ─────────────────────          │
│  Price    Holders   Multiplier  │
│  69¢      1639      0.3x        │
│                                 │
│  [Progress Bar - Odds]          │
└─────────────────────────────────┘
```

#### Card Styles
```css
/* Base Card */
background: linear-gradient(180deg, #1A1A1E 0%, #121214 100%);
border-radius: 12px;
padding: 20px;
border: 1px solid #242428;

/* Team A Card (Leading/Favored) */
background: linear-gradient(180deg, rgba(240, 90, 90, 0.1) 0%, #121214 100%);
border-top: 3px solid #F05A5A;

/* Team B Card (Underdog) */
background: linear-gradient(180deg, rgba(76, 201, 240, 0.1) 0%, #121214 100%);
border-top: 3px solid #4CC9F0;
```

### Trading Panel

#### Buy/Sell Tabs
```css
/* Container */
background: #121214;
border-radius: 8px;
display: flex;

/* Active Tab */
border-bottom: 2px solid #3ECDB4;
color: #3ECDB4;

/* Inactive Tab */
color: #6B6B73;
```

#### Trading Form
```
┌────────────────────────────────┐
│  [Team A Logo] vs [Team B Logo]│
│                                │
│  Buy | Sell              Market│
│  ═══════                       │
│  [Team A Btn] [Team B Btn]     │
│                                │
│  Amount                   $0   │
│  ───────────────────────────── │
│  Balance            [icon] -   │
│  [1] [10] [50] [100] [Max]     │
│                                │
│  Total                    $0   │
│  To Win      0.00 USDC (+0%)   │
│                                │
│  ┌──────────────────────────┐  │
│  │    Connect to Trade      │  │
│  └──────────────────────────┘  │
│                                │
│  Est. Fee             — (—%)   │
│  By trading, you agree to...   │
└────────────────────────────────┘
```

### Match List Item

```css
/* Container */
background: #121214;
border-radius: 8px;
padding: 16px;
display: flex;
align-items: center;
justify-content: space-between;

/* Time Badge */
background: #242428;
padding: 4px 8px;
border-radius: 4px;
font-size: 12px;

/* Team Row */
display: flex;
align-items: center;
gap: 8px;
```

### Sidebar Navigation

```css
/* Container */
width: 240px;
background: #0A0A0C;
padding: 16px;

/* Section Label */
font-size: 11px;
font-weight: 600;
color: #6B6B73;
text-transform: uppercase;
letter-spacing: 0.1em;
margin-bottom: 12px;

/* Menu Item */
display: flex;
align-items: center;
gap: 12px;
padding: 12px 16px;
border-radius: 8px;
color: #A0A0A8;
cursor: pointer;

/* Active Menu Item */
background: rgba(62, 205, 180, 0.1);
color: #3ECDB4;
```

### Charts

#### Line Chart
```css
/* Grid */
stroke: #242428;
stroke-width: 1;

/* Axis Labels */
fill: #6B6B73;
font-size: 11px;

/* Line - Team A */
stroke: #F05A5A;
stroke-width: 2;

/* Line - Team B */
stroke: #4CC9F0;
stroke-width: 2;

/* Area Fill */
fill: url(#gradient);
opacity: 0.1;
```

#### Time Filter Pills
```css
/* Container */
display: flex;
gap: 4px;

/* Pill */
padding: 6px 12px;
border-radius: 4px;
font-size: 12px;
color: #A0A0A8;
background: transparent;
cursor: pointer;

/* Active Pill */
background: #242428;
color: #FFFFFF;
```

### Order Book Table

```css
/* Headers */
font-size: 11px;
font-weight: 600;
color: #6B6B73;
text-transform: uppercase;

/* Bid Rows */
background: rgba(62, 205, 180, 0.1);

/* Ask Rows */
background: rgba(240, 90, 90, 0.1);

/* Price Text - Bid */
color: #3ECDB4;

/* Price Text - Ask */
color: #F05A5A;
```

### Match Ticker (Horizontal Scroll)

```css
/* Container */
display: flex;
gap: 16px;
overflow-x: auto;
padding: 12px 0;
border-bottom: 1px solid #1A1A1E;

/* Ticker Item */
display: flex;
flex-direction: column;
gap: 4px;
min-width: 120px;
padding: 8px 12px;
background: #121214;
border-radius: 8px;

/* Live Indicator */
color: #F05A5A;
font-weight: 600;
display: flex;
align-items: center;
gap: 4px;

/* Time Badge */
background: #242428;
padding: 2px 6px;
border-radius: 4px;
font-size: 10px;
```

### Modals/Overlays

```css
/* Backdrop */
background: rgba(0, 0, 0, 0.8);
backdrop-filter: blur(4px);

/* Modal Container */
background: #121214;
border: 1px solid #242428;
border-radius: 16px;
padding: 24px;
max-width: 480px;

/* Close Button */
position: absolute;
top: 16px;
right: 16px;
color: #6B6B73;
cursor: pointer;
```

### Badges & Tags

#### Live Badge
```css
display: inline-flex;
align-items: center;
gap: 6px;
color: #F05A5A;
font-size: 12px;
font-weight: 600;
text-transform: uppercase;

/* Pulse Dot */
width: 8px;
height: 8px;
background: #F05A5A;
border-radius: 50%;
animation: pulse 2s infinite;
```

#### Shares Badge
```css
background: rgba(240, 90, 90, 0.2);
color: #F05A5A;
padding: 4px 12px;
border-radius: 4px;
font-size: 11px;
font-weight: 600;
text-transform: uppercase;
```

#### Percentage Badge
```css
/* Container */
background: #1A1A1E;
padding: 8px 16px;
border-radius: 8px;
font-size: 16px;
font-weight: 600;
color: #FFFFFF;
```

---

## Icons & Imagery

### Icon Style
- **Style:** Outline icons, 1.5px stroke
- **Size:** 16px (small), 20px (default), 24px (large)
- **Color:** Inherit from text color

### Recommended Icon Sets
- Lucide Icons
- Phosphor Icons
- Heroicons (outline)

### Common Icons Used
| Icon | Usage |
|------|-------|
| Search (magnifying glass) | Search input |
| Chevron Down | Dropdowns |
| Wallet | Connect wallet |
| Lightning bolt | Live indicator |
| Trophy | Tournaments |
| Swap/Exchange | Market orders |
| X/Close | Close modals |
| External Link | Game view |
| Chart | Charts/Analytics |

### Game Icons
- Each game (HOK, MLBB, DOTA 2, VALORANT, CS2, FIFA) should have its official logo
- Display at 24x24px in sidebar
- Use grayscale when inactive, color when active

### Team Logos
- Display in square containers
- Support transparent backgrounds
- Sizes: 48px (list), 80px (cards), 120px (hero)

---

## Animation & Interactions

### Transitions

```css
/* Default Transition */
transition: all 0.2s ease-in-out;

/* Button Hover */
transition: background-color 0.15s ease, transform 0.15s ease;

/* Modal Entrance */
animation: fadeIn 0.2s ease-out, slideUp 0.3s ease-out;

/* Card Hover */
transition: transform 0.2s ease, box-shadow 0.2s ease;
```

### Hover States

```css
/* Buttons */
transform: translateY(-1px);
box-shadow: 0 4px 12px rgba(62, 205, 180, 0.2);

/* Cards */
transform: translateY(-2px);
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);

/* Links */
opacity: 0.8;
```

### Animations

```css
/* Pulse (Live Indicator) */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide Up */
@keyframes slideUp {
  from { transform: translateY(20px); }
  to { transform: translateY(0); }
}

/* Skeleton Loading */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

### Cursor States
```css
/* Clickable Elements */
cursor: pointer;

/* Disabled */
cursor: not-allowed;
opacity: 0.5;

/* Loading */
cursor: wait;
```

---

## Responsive Guidelines

### Breakpoints

```css
/* Mobile First Approach */
--breakpoint-sm: 640px;   /* Small tablets */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Small desktops */
--breakpoint-xl: 1280px;  /* Large desktops */
--breakpoint-2xl: 1536px; /* Extra large screens */
```

### Mobile Adaptations

1. **Navigation**
   - Hamburger menu instead of full nav
   - Bottom navigation for primary actions
   - Full-screen search overlay

2. **Team Cards**
   - Stack vertically on mobile
   - Full width with reduced padding

3. **Trading Panel**
   - Full-screen modal on mobile
   - Fixed bottom action bar

4. **Match Ticker**
   - Horizontally scrollable
   - Snap scrolling enabled

5. **Sidebar**
   - Collapsible drawer
   - Overlay on mobile

---

## CSS Variables (Quick Reference)

```css
:root {
  /* Colors */
  --color-bg-primary: #0A0A0C;
  --color-bg-secondary: #121214;
  --color-bg-tertiary: #1A1A1E;
  --color-surface: #242428;

  --color-accent-primary: #3ECDB4;
  --color-accent-secondary: #F05A5A;
  --color-accent-tertiary: #4CC9F0;

  --color-text-primary: #FFFFFF;
  --color-text-secondary: #A0A0A8;
  --color-text-tertiary: #6B6B73;

  /* Typography */
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-size-xs: 11px;
  --font-size-sm: 12px;
  --font-size-base: 14px;
  --font-size-md: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 24px;
  --font-size-2xl: 32px;
  --font-size-3xl: 48px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.4);

  /* Transitions */
  --transition-fast: 0.15s ease;
  --transition-base: 0.2s ease-in-out;
  --transition-slow: 0.3s ease-out;
}
```

---

## Implementation Notes

### Framework Recommendations
- **React/Next.js** with TypeScript
- **Tailwind CSS** for styling (configure with above design tokens)
- **Framer Motion** for animations
- **Recharts** or **Lightweight Charts** for data visualization

### Accessibility
- Maintain 4.5:1 contrast ratio for text
- Include focus states for all interactive elements
- Support keyboard navigation
- Use semantic HTML elements

### Performance
- Lazy load team logos and images
- Use skeleton loaders during data fetch
- Implement virtual scrolling for long lists
- Optimize chart rendering with debouncing

---

*This design system is based on the Predix mockups and should be used as the foundation for all UI development.*
