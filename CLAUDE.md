# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
# Install dependencies
yarn

# Development server (runs prisma generate first)
yarn dev

# Production build (runs prisma generate, db push, and postbuild script)
yarn build

# Start production server
yarn serve

# Linting
yarn lint

# Bundle analysis
yarn analyze
```

**Windows note**: Run `$env:PWD = $(Get-Location).Path` before `yarn dev` if on Windows.

## Architecture Overview

This is a Next.js 14 personal blog using the App Router with React Server Components. Content is managed via Contentlayer (MDX-based).

### Core Technologies
- **Next.js 14** with App Router and TypeScript
- **Contentlayer2** for MDX content processing (blog posts, authors, resume)
- **Prisma** with MongoDB for user auth, comments, likes, and view tracking
- **Auth.js (NextAuth v5 beta)** for authentication (Google, GitHub, credentials)
- **ShadCN/Radix UI** for component library
- **Tailwind CSS** for styling

### Directory Structure

- `app/` - Next.js App Router pages
  - `(landing)/` - Main public routes: `blog`, `about`, `projects`, `resume`, `tags`, `auth` (sign-in/register/verify)
  - `bits/` - Standalone route outside the landing group
  - `x/` - Protected/experimental section
  - `api/` - API routes (auth, blog likes, github, newsletter, spotify, views, tools)
- `components/` - React components including ShadCN UI components
- `data/` - Site configuration and MDX content
  - `siteMetadata.js` - Main site configuration
  - `mainData.ts` - Projects, technologies, and experience data
  - `navLinks.ts` - Navigation configuration
  - `authors/` - Author MDX files
  - `resume/` - Resume MDX content
- `layouts/` - Page layout templates for posts and author pages
  - `PostLayout.tsx`, `PostSimple.tsx`, `PostBanner.tsx` - Blog post layouts
  - `ListLayout.tsx`, `ListLayoutWithTags.tsx` - Blog listing layouts
- `lib/` - Utilities, hooks, and validation schemas (`lib/prisma.ts` exports the Prisma client singleton)
- `prisma/schema.prisma` - Database schema (MongoDB)

### Auth Architecture

Auth.js config is split in two, which matters when editing auth behavior:
- `auth.config.ts` - edge-compatible config object only (providers, pages, callbacks) — no Prisma adapter, since it must run in the `middleware.ts` edge runtime.
- `auth.ts` - full `NextAuth()` instance built from `auth.config.ts`, used in server components/route handlers (adds the Prisma adapter).
- `middleware.ts` - route gating via three explicit path lists (`publicPages`, `authPages`, `protectedPages`) matched with a regex helper, not Next's built-in matcher alone. When adding a new route under `x/`, `settings`, `admin`, `ai`, or `apps`, it's already covered by the `protectedPages` wildcard; new public top-level routes must be added to `publicPages` explicitly or they'll be redirected to `/auth`.

### Data Model (Prisma / MongoDB)

Blog content is dual-stored: Contentlayer/MDX is the source of truth for post body and frontmatter, while Prisma's `Blog` model tracks mutable/relational data (`views`, `likes`, `comments`, `tags`) keyed by `slug`. Other models: `User`/`Account`/`Session`/`Authenticator` (Auth.js), `GuestUser` + `BlogLike` (anonymous like tracking by IP), `Tag`, `Comment`, `Page` (per-page view counts by `PageType`), `Message` (contact form submissions).

### Content System

Blog content is defined in `contentlayer.config.ts`:
- **Production**: reads from `data/blog/**/*.mdx`
- **Development**: reads from `data/blog_examples/**/*.mdx`
- **Authors**: `data/authors/**/*.mdx`
- **Resume**: `data/resume/**/*.mdx`

Frontmatter fields: `title` (required), `date` (required), `tags`, `lastmod`, `draft`, `hidden`, `summary`, `images`, `thumbnail`, `authors`, `layout`, `canonicalUrl`, `bibliography`

### Path Aliases

```typescript
@/components/* -> components/*
@/data/*       -> data/*
@/layouts/*    -> layouts/*
@/css/*        -> css/*
@/*            -> ./*
contentlayer/generated -> .contentlayer/generated
```

### Environment Variables

Required for full functionality (see `.env.example`):
- `DATABASE_URL` - MongoDB connection string
- `NEXTAUTH_URL`, `NEXTAUTH_SECRET` - Auth configuration
- OAuth providers: `GOOGLE_CLIENT_*`, `GITHUB_CLIENT_*`
- `UPSTASH_REDIS_*` - Rate limiting
- `RESEND_TOKEN` - Email functionality
- `SPOTIFY_*` - Spotify integration
- `NEXT_PUBLIC_GISCUS_*` - Comments system

### Key Integrations

- **Giscus** for comments (configured in `siteMetadata.js`)
- **Umami** for analytics
- **Spotify** API for now-playing widget
- **GitHub** API for contribution data
- **Resend** for transactional emails

### Content Security Policy

`next.config.js` sets a strict CSP via `securityHeaders`. Adding a new third-party script/embed/iframe (analytics, comments widget, etc.) requires adding its origin to the relevant directive (`script-src`, `frame-src`, etc.) or it will be silently blocked in the browser, not at build time.

### Notes

- No automated test suite is configured in this repo (no test script/framework in `package.json`).
- `husky` + `lint-staged` run on pre-commit (`eslint --fix` then `prettier --write` on staged files) — installed via the `prepare` script.
