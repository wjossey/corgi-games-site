# Corgi Games Static Website Design

## Overview

A static website for corgigames.com to satisfy iOS App Store requirements for Corgi Sudoku. Hosted on Cloudflare Pages.

## Pages

| Path | Purpose |
|------|---------|
| `/` | Simple index with links to all pages |
| `/privacy` | Privacy Policy (required for App Store) |
| `/terms` | Terms of Service |
| `/support` | Support contact page |

## Tech Stack

- **Framework:** Next.js 14 with static export (`output: 'export'`)
- **Styling:** Tailwind CSS
- **Hosting:** Cloudflare Pages
- **Build output:** `out/` directory

## Project Structure

```
corgi-games-static-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Shared header/footer, theme
│   │   ├── page.tsx            # Home - links to all pages
│   │   ├── privacy/page.tsx    # Privacy Policy
│   │   ├── terms/page.tsx      # Terms of Service
│   │   └── support/page.tsx    # Support contact
│   └── components/
│       ├── Header.tsx
│       └── Footer.tsx
├── public/
│   └── favicon.ico
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Visual Design

### Color Palette (matching Corgi Sudoku app)

| Role | Light Mode | Dark Mode |
|------|-----------|-----------|
| Background | `#FBF7F4` (warm cream) | `#1A1410` (deep chocolate) |
| Surface | `#FFFFFF` | `#2C241C` |
| Primary | `#E07A5F` (terracotta coral) | `#E8907A` |
| Secondary | `#D4A574` (warm tan) | `#D9B896` |
| Text Primary | `#2C2416` (warm espresso) | `#F5EFE9` |
| Text Secondary | `#5C4D3C` | `#C4B8A8` |

### Layout

- Centered content column (max-width ~700px)
- Simple header: "Corgi Games" with terracotta accent
- Footer: Copyright + nav links
- Clean, minimal design with subtle corgi touches
- Dark mode support via Tailwind

## Page Content

### Privacy Policy (`/privacy`)

- Last updated date
- Data collected: Basic analytics via Expo/App Store (crash reports, usage statistics)
- Data NOT collected: No personal accounts, no cloud storage, no third-party tracking
- Data retention: Standard App Store analytics retention
- Children's privacy: No data collected from children
- Contact: corgigames@gmail.com

### Terms of Service (`/terms`)

- Standard app usage terms
- Intellectual property: Corgi Games owns the app
- Limitation of liability
- Termination clause
- Governing law: California, USA
- Contact: corgigames@gmail.com

### Support (`/support`)

- Friendly support page
- "Need help with Corgi Sudoku?"
- Email contact: corgigames@gmail.com

## Deployment

### Cloudflare Pages Config

- Build command: `npm run build`
- Output directory: `out`
- Connect via Git or manual upload

### URLs for App Store Connect

- Privacy Policy: `https://corgigames.com/privacy`
- Support URL: `https://corgigames.com/support`
- Terms of Service: `https://corgigames.com/terms`

## App Reference

- App Name: Corgi Sudoku
- Bundle ID: `com.corgigames.sudoku`
- Data collection: Basic Expo/App Store analytics only
