# Vivek Startup Landing Page

A premium outsourcing company landing page built with **Next.js 16**, **TailwindCSS v4**, and **TypeScript**.

## 🚀 Features

- Professional sticky navbar with scroll-based backdrop blur
- Animated hero section with gradient typography
- Marquee client logo section
- Services, Benefits, Team, Case Studies, Industries sections
- FAQ accordion
- Contact form with validation
- Responsive design (mobile-first)
- Vercel Analytics integration

## 🛠️ Tech Stack

| Technology | Version |
|-----------|---------|
| Next.js | 16.2.6 |
| React | 19 |
| TypeScript | 5.7.3 |
| TailwindCSS | v4.2.0 |
| shadcn/ui | 4.x |

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Installation

```bash
# Clone the repository
git clone https://github.com/ByteCodeVikash/vivek-startup-landing-page.git
cd vivek-startup-landing-page

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Available Scripts

```bash
pnpm dev       # Start dev server (Turbopack)
pnpm build     # Build for production
pnpm start     # Start production server
pnpm lint      # Run ESLint
```

## 🌐 Deployment on Vercel

### One-click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ByteCodeVikash/vivek-startup-landing-page)

### Manual Deployment

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel will auto-detect Next.js and configure the build
4. Click **Deploy**

### Environment Variables

No environment variables are required for basic deployment.

Optional:
- Analytics are automatically enabled in production via `@vercel/analytics`

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page (all sections composed here)
│   └── globals.css      # Global styles and design tokens
├── components/
│   ├── sections/        # Page sections (header, hero, services, etc.)
│   └── ui/              # Reusable UI components (button)
├── public/              # Static assets (images, icons)
├── vercel.json          # Vercel deployment config
└── next.config.mjs      # Next.js configuration
```

## 🔧 Configuration Files

- `next.config.mjs` — Next.js & Turbopack settings
- `tsconfig.json` — TypeScript compiler options
- `postcss.config.mjs` — PostCSS for TailwindCSS v4
- `components.json` — shadcn/ui component config
- `vercel.json` — Vercel deployment settings

## 📄 License

Private project. All rights reserved.
