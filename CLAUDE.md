# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# App Hub

Application for centralizing internal and external links (internal tool of an accounting office). It also hosts a feedback/suggestion board. Deployed on Vercel.

## Technologies

- NextJS (16, App Router)
- NodeJS
- TypeScript
- Tailwind (v4: theme lives in `src/app/globals.css`, there is no `tailwind.config`)
- MongoDB via Mongoose

## Commands

```bash
npm run dev        # http://localhost:3000
npm run build
npx eslint src     # lint; `npm run lint` is broken (`next lint` was removed in Next 16)
npx tsc --noEmit   # type check
```

There is no test framework configured.

## Environment variables

- `NEXT_PUBLIC_DEV_SERVER`, `NEXT_PUBLIC_FILE_SERVER`: base URLs for the internal links. `src/lib/link.ts` throws at import time if either is missing, which breaks the home page and the build.
- `MONGODB_URI_SUGGESTION`: suggestions and users
- `TOKEN`: session cookie value (see Auth)

## Architecture

**Links are code, not data.** The home page renders the `apps` array in `src/lib/link.ts`. To add or change a link, edit that array. A new category also needs entries in the `AppCategory` type, `src/lib/category-meta.ts` and `categoryOrder` in `src/app/page.tsx`; a new group needs a label in `src/lib/group-meta.ts`. The README also lists the available apps.

**Backend layers:** `src/app/api/*/route.ts` → `src/services` → `src/repositories` → `src/lib/models`. Routes handle HTTP and validation, and only repositories touch Mongoose models. Services signal a missing document with `throw new Error('NOT_FOUND')`, which routes map to 404. `/suggestion` is a server component that calls the service directly for its initial data; client-side mutations go through the API routes.

**MongoDB connections.** `src/lib/mongoose.ts` caches one connection per `CacheKey` on `global`. Models are bound to a connection, so get them through the async `getXModel()` functions (built on `src/lib/models/factory.ts`), never `mongoose.model()`. A new database needs a new `CacheKey`.

**Auth** is a single shared session: login (`/api/user`) checks the user's bcrypt password, then sets an httpOnly `session` cookie equal to `TOKEN`. `isAuthenticated()` only compares the two, so there is no per-user identity, and if `TOKEN` is unset, visitors without a cookie count as authenticated. Logged-out visitors see only `type: 'suggestion'` entries; `feedback` entries are for management. Votes are limited per browser through `localStorage` only.

**Forms** split into `*FormContainer` (react-hook-form, Zod resolver, fetch, toasts) and `*FormView` (presentation). Zod schemas live in `src/lib/schemas`; the suggestion schema is also used to validate in its API route.

## UI lib

- shadcn/ui (`src/components/ui`); feature components go in `src/app/_components/<feature>`

### UI Techniques

- Human Interface Guidelines (HIG - Apple)
- User-facing text is in Brazilian Portuguese

## Context & File Rules

- Do not read files inside `dist/`, `build` or `node_modules`.
- Ignore `.log` files unless I ask you to read them.
