# ProdGuide — Smart gadgets. Clear choices.

**ProdGuide** is a modern, high-clarity gadget discovery and editorial guide built for budget-conscious students, young professionals, remote workers, and everyday tech shoppers who want practical gadgets without spending hours comparing products.

---

## 🎨 Visual Identity & Design System

| Token | Color | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Accent** | Deep Teal | `#0F766E` | Primary buttons, active navigation, focus rings, links |
| **Accent Hover** | Dark Teal | `#115E59` | Hover states on primary elements |
| **Main Background** | Warm Off-White | `#FAFAF7` | Public site and admin canvas background |
| **Surface** | Pure White | `#FFFFFF` | Cards, modals, drawers, admin panels |
| **Primary Text** | Charcoal | `#182230` | High-contrast body, titles, headings, sidebar base |
| **Secondary Text** | Slate | `#526171` | Subtitles, specifications labels, metadata |
| **Borders** | Soft Gray | `#E2E8F0` | Clean dividers and card outlines |
| **Decorative Highlight** | Pale Mint | `#CCFBF1` | Subtle badges, active tags, and highlight panels |

### Typography
- **Headings**: `Space Grotesk` (weights 500, 600, 700) with fluid heading sizes, comfortable line heights, and restrained letter spacing (`-0.02em`).
- **Body & Controls**: `Inter` (weights 400, 500, 600) with `font-display: swap` and system-font fallbacks.

---

## 🧭 Brand Presentation & Wordmark

- **Wordmark**: Clean typography rendering **Prod**`Guide` paired with a lightweight SVG guide reticle & discovery spark.
- **Tagline**: *“Smart gadgets. Clear choices.”*
- **Tone**: Helpful, straightforward, approachable, and informative. Avoids exaggerated sales language and unsupported product claims.

---

## 🚀 Features

### 1. Public Gadget Guide
- **Hero Section**:
  - Eyebrow: *“Your everyday gadget guide”*
  - Headline: *“Find gadgets that make everyday life better.”*
  - Description: *“Explore useful tech, compare the essentials, and choose what fits your needs and budget.”*
  - Primary CTA: *“Explore Gadgets”*
  - Secondary CTA: *“Read the Buying Guide”*
- **6 Core Categories**:
  1. Desk & Productivity
  2. Charging & Power
  3. Smart Home
  4. Audio Accessories
  5. Travel Tech
  6. Everyday Essentials
- **Product Content Architecture**:
  - What each gadget does & concise product descriptions
  - **Who It Suits** (identifies target use case)
  - **Mandatory Trade-Offs** (transparent limitations, e.g. cable lengths, thermal warmths, compatibility quirks)
  - Scannable technical specifications table
  - Portability & Ease of Use indicators
  - **Strictly No Fake Reviews**: Zero invented star ratings, test lab hype, or artificial discounts.
  - Transparent sample pricing and demo affiliate link disclosures.
- **Side-by-Side Product Comparison Matrix**:
  - Compare up to 3 gadgets simultaneously across prices, audiences, trade-offs, portability, compatibility, and full specifications.
- **Editorial Buying Guides**:
  - Deep-dive guides for GaN Chargers, Desk Ergonomics, and Travel Tech Capsules with key takeaways and directly linked gadgets.

### 2. ProdGuide Admin Dashboard
- **Admin Workspace**: Light, spacious, uncluttered workspace with charcoal sidebar (`#182230`) and restrained teal/mint active states.
- **Overview & Analytics**:
  - Tracked products count, category distribution, guide readership, outbound demo clicks, and real-time CTR.
  - **Editorial Standards Compliance Meter**: Automatically verifies that 100% of catalog items document trade-offs and audience suitability.
- **Product Manager**:
  - Search and filter gadgets across all categories.
  - **Add New Product** & **Edit Product** modals with complete form validation (specs, trade-offs, portability, sample price, compatibility).
  - Quick delete, duplicate, and live catalog reset.
- **State Persistence**:
  - Powered by browser `localStorage`, ensuring changes made in the Admin immediately reflect across the public storefront.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Development
```bash
# Navigate to the project directory
cd prodguide

# Install dependencies (already installed)
npm install

# Start the Vite development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```
