# Mainframe — Hero Landing Page + Subpages

Full-screen hero landing page for the creative agency **Mainframe**, with
**React Router** subpages (Labs / Studio / Openings / Shop) and a shared
**Contact modal**.

Built with React + TypeScript + Vite + Tailwind CSS + React Router.
No other UI libraries.

## What's here

- **Background video** (fixed, `object-position: 70% center`) is mouse-scrubbed horizontally with a seek-flood–protected `onSeeked` gate.
- **Fixed navbar** (persistent across routes) with logo (Mainframe® + ✳︎), desktop links, "Get in touch" CTA, animated hamburger, and full-screen mobile overlay.
- **Hero** with a blurred intro label, a custom `useTypewriter` line + blinking cursor, and 5 action pills (4 white + 1 outline).
- **4 subpages** (Labs / Studio / Openings / Shop) plus a **404** catch-all, all served from a single `PlaceholderPage` component.
- **Contact modal** opens from any of: the desktop "Get in touch" CTA, the mobile-menu CTA, the "Pitch us an idea" / "Send a brief hello" hero pills, the "Reach us: hello@mainframe.co" hero pill, the in-page "Get in touch" button on each subpage. Pills can pre-fill the subject line.
- The modal supports **ESC**, **backdrop click**, and **X button** close; on submit it shows a "Thanks!" success state.
- **ScrollToTop** resets window scroll on every route change.

## Pill action map

| Pill / CTA                         | Action                                  |
| ---------------------------------- | --------------------------------------- |
| "Pitch us an idea"                 | Modal (subject: "I'd like to pitch an idea") |
| "Come work here"                   | Navigate to `/openings`                 |
| "Send a brief hello"               | Modal (subject: "Just saying hi")       |
| "See how we operate"               | Navigate to `/studio`                   |
| "Reach us: hello@mainframe.co"     | Modal (empty subject)                   |
| Desktop "Get in touch"             | Modal (empty subject)                   |
| Mobile menu "Get in touch"         | Modal (empty subject)                   |
| Subpage "Get in touch" button      | Modal (subject: "Re: <Page>")           |

The `hello@mainframe.co` copy icon next to the modal form preserves the
one-click clipboard utility via `navigator.clipboard.writeText` (with
`document.execCommand` fallback for non-secure contexts).

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- React Router 6
- No other UI libraries

## Scripts

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to ./dist
npm run preview   # preview the production build
```

> **Note on deployment:** this app uses `BrowserRouter`, so the static
> host needs an SPA fallback that serves `index.html` for unknown routes
> (Vercel / Netlify / Cloudflare Pages all do this out of the box;
> nginx needs `try_files $uri /index.html;`).

## File map

```
mainframe-hero/
├── index.html
├── tailwind.config.js
├── src/
│   ├── main.tsx
│   ├── App.tsx                              # routes + layout
│   ├── index.css                            # CSS variables + blink keyframe
│   ├── hooks/
│   │   └── useTypewriter.ts
│   └── components/
│       ├── BackgroundVideo.tsx
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── PlaceholderPage.tsx              # Labs / Studio / Openings / Shop / 404
│       ├── ContactModal.tsx                 # the modal UI
│       ├── ContactModalProvider.tsx         # context + useContactModal() hook
│       └── ScrollToTop.tsx
```
