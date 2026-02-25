# CLAUDE.md

> This file provides context for AI assistants working on this project.

## Project Overview

**[PROJECT NAME]** is a True Legacy Homes internal tool built on the TLH Starter Template.

### Purpose
[Describe what this tool does and why it exists]

### Users
[Who uses this tool? Estate sale team? Admins? Customers?]

### Key Features
- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3

---

## Tech Stack

| Category | Technology | Notes |
|----------|------------|-------|
| Framework | Next.js 14+ | App Router, Server Components |
| Language | TypeScript | Strict mode enabled |
| Styling | Tailwind CSS 4+ | TLH brand colors configured |
| Components | shadcn/ui | Button, Card, Table, Input, Select, Dialog, Badge |
| Auth | Supabase | @supabase/ssr (NOT legacy auth-helpers) |
| Database | Supabase PostgreSQL | RLS enabled |
| Monitoring | Sentry | Error tracking + session replay |
| Analytics | PostHog | Product analytics + feature flags |
| Email | Resend | Transactional emails |
| Deployment | Vercel | CI/CD via GitHub Actions |

### Brand Colors

```
Navy:  #1e3a5f (primary)
Gold:  #c9a227 (accent)
Cream: #f5f0e8 (background)
```

Use these via Tailwind: `bg-navy`, `text-gold`, `border-cream`, etc.

---

## File Structure

```
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group
│   ├── (dashboard)/       # Dashboard route group
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # Client providers
│
├── components/
│   ├── ui/                # shadcn/ui components
│   └── [feature]/         # Feature-specific components
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts      # Browser client
│   │   ├── server.ts      # Server client
│   │   └── middleware.ts  # Auth middleware
│   ├── sentry.ts          # Error tracking
│   ├── posthog.ts         # Analytics
│   └── utils.ts           # Utility functions
│
├── middleware.ts          # Next.js middleware
├── tailwind.config.ts     # Tailwind + TLH colors
└── next.config.ts         # Next.js + Sentry config
```

---

## Coding Conventions

### TypeScript

```typescript
// ✅ Use interfaces for object shapes
interface Sale {
  id: string
  title: string
  startDate: Date
}

// ✅ Use const assertions for constants
const STATUS = {
  PENDING: 'pending',
  ACTIVE: 'active',
  COMPLETED: 'completed',
} as const

// ✅ Avoid `any` - use `unknown` if truly unknown
function parseData(data: unknown): Sale {
  // validate and return
}
```

### React Components

```tsx
// ✅ Server Component (default)
export default async function Page() {
  const supabase = await createClient()
  const { data } = await supabase.from('sales').select()
  return <SaleList sales={data} />
}

// ✅ Client Component (when needed)
'use client'

export function InteractiveWidget() {
  const [state, setState] = useState()
  return <div onClick={() => setState(newState)} />
}
```

### Supabase Queries

```typescript
// Server Component / Server Action
import { createClient } from '@/lib/supabase/server'

const supabase = await createClient()
const { data, error } = await supabase
  .from('sales')
  .select('*')
  .eq('status', 'active')

// Client Component
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()
const { data } = await supabase.from('sales').select()
```

### Error Handling

```typescript
import { captureException } from '@/lib/sentry'

try {
  await riskyOperation()
} catch (error) {
  captureException(error as Error, { operation: 'sale_creation' })
  // Handle gracefully for user
}
```

---

## TLH-Specific Patterns

### Authentication Flow

1. User clicks "Sign in with Microsoft"
2. Redirected to Microsoft SSO
3. Returns to `/auth/callback`
4. Session established via Supabase
5. Middleware protects routes

### Database Access

- Always use RLS policies
- Use `createClient()` from `lib/supabase/server.ts` for server code
- Use `createClient()` from `lib/supabase/client.ts` for client code
- Never expose `service_role` key to client

### Common Queries

```typescript
// Get user's sales
const { data: sales } = await supabase
  .from('sales')
  .select('*, items(*)')
  .eq('user_id', user.id)
  .order('created_at', { ascending: false })
```

---

## Available Subagents

Located in `.claude/agents/`:

- **security-reviewer.md** - Security vulnerability review
- **test-writer.md** - Test writing assistance
- **code-reviewer.md** - Code quality review

---

## Quick Commands

```bash
# Development
npm run dev

# Type check
npx tsc --noEmit

# Lint
npm run lint

# Build
npm run build

# Format (if Prettier configured)
npx prettier --write .
```

---

## Environment Variables

See `.env.local.example` for all required variables.

Critical ones:
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- `NEXT_PUBLIC_SENTRY_DSN` - Sentry error tracking
- `NEXT_PUBLIC_POSTHOG_KEY` - PostHog analytics

---

## Links

- [TLH Workflow Guides](https://docs.truelegacyhomes.com) *(placeholder)*
- [Supabase Dashboard](https://app.supabase.com)
- [Sentry Dashboard](https://sentry.io)
- [PostHog Dashboard](https://app.posthog.com)
- [Vercel Dashboard](https://vercel.com)
