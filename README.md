# TLH Starter Template

> Production-ready Next.js scaffold for True Legacy Homes internal tools.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4+-38B2AC?logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-Auth-3ECF8E?logo=supabase)

## What's Included

- ⚡ **Next.js 14+** - App Router, Server Components, TypeScript
- 🔐 **Supabase Auth** - Microsoft SSO ready, using `@supabase/ssr`
- 🎨 **shadcn/ui** - Button, Card, Table, Input, Select, Dialog, Badge
- 🎯 **TLH Brand** - Navy, Gold, Cream colors configured
- 🐛 **Sentry** - Error monitoring with session replay
- 📊 **PostHog** - Product analytics and feature flags
- 🚀 **Vercel** - CI/CD with GitHub Actions

## Prerequisites

- Node.js 20+
- npm 10+
- Supabase account
- Vercel account (for deployment)

## Quick Start

### 1. Clone the template

```bash
# Clone this repo
git clone https://github.com/TrueLegacyHomes/tlh-starter-template.git my-new-tool
cd my-new-tool

# Remove git history and start fresh
rm -rf .git
git init
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
# Copy the example env file
cp .env.local.example .env.local

# Edit .env.local with your values
```

**Required variables:**

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN for error tracking |
| `NEXT_PUBLIC_POSTHOG_KEY` | PostHog project API key |
| `NEXT_PUBLIC_POSTHOG_HOST` | PostHog host (usually https://app.posthog.com) |

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   ├── providers.tsx      # Client-side providers
│   └── globals.css        # Global styles + TLH colors
│
├── components/
│   └── ui/                # shadcn/ui components
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts      # Browser Supabase client
│   │   ├── server.ts      # Server Supabase client
│   │   └── middleware.ts  # Auth session middleware
│   ├── sentry.ts          # Sentry utilities
│   ├── posthog.ts         # PostHog utilities
│   └── utils.ts           # General utilities
│
├── .claude/agents/        # AI assistant configurations
│   ├── security-reviewer.md
│   ├── test-writer.md
│   └── code-reviewer.md
│
├── .github/workflows/
│   └── ci.yml             # CI/CD pipeline
│
├── middleware.ts          # Next.js middleware (auth)
├── tailwind.config.ts     # Tailwind + brand colors
├── next.config.ts         # Next.js + Sentry config
└── CLAUDE.md              # AI assistant context
```

## Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Navy | `#1e3a5f` | Primary (headers, buttons, text) |
| Gold | `#c9a227` | Accent (highlights, CTAs) |
| Cream | `#f5f0e8` | Background |

Use via Tailwind classes:
```html
<div class="bg-navy text-cream">
  <button class="bg-gold text-navy">Click me</button>
</div>
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

For CI/CD, add these secrets to GitHub:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### Manual Build

```bash
npm run build
npm start
```

## Adding Components

This template uses [shadcn/ui](https://ui.shadcn.com/). To add more components:

```bash
npx shadcn@latest add [component-name]
```

Pre-installed components:
- Button
- Card
- Table
- Input
- Select
- Dialog
- Badge

## Supabase Setup

### Microsoft SSO

1. Go to Supabase Dashboard → Authentication → Providers
2. Enable Microsoft
3. Add your Azure AD credentials
4. Set redirect URL to `{YOUR_URL}/auth/callback`

### Database

1. Create your tables in Supabase
2. Enable RLS on all tables
3. Create appropriate policies

## Monitoring

### Sentry

Errors are automatically captured. To manually track:

```typescript
import { captureException } from '@/lib/sentry'

try {
  await riskyOperation()
} catch (error) {
  captureException(error, { context: 'my_operation' })
}
```

### PostHog

Page views are tracked automatically. For custom events:

```typescript
import { trackEvent } from '@/lib/posthog'

trackEvent('sale_created', { sale_id: '123' })
```

## Documentation

- [CLAUDE.md](./CLAUDE.md) - AI assistant context
- [TLH Workflow Guides](https://docs.truelegacyhomes.com) *(placeholder)*

## License

Private - True Legacy Homes Internal Use Only
