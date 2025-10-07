Great — below is a **complete, battle-ready frontend wireframe + implementation guide** you can copy into your repo and hand to your frontend teammate. It’s tuned to **PadiMama**: unique *market-heritage* theme (not generic AI), fully responsive, voice-friendly, with a collapsible sidebar (animated + persisted), Settings nested inside Dashboard, friendly landing page + dashboard backgrounds from Unsplash, and a minimal 404 that redirects.

I’ll give you:

1. Project structure and stack choices
2. Theme & imagery (exact image URLs to use)
3. Component wireframes and UX rules (screen-by-screen)
4. Full copy-paste code snippets (Next.js + TypeScript recommended) for: `global.css`, `Sidebar.tsx`, `Header.tsx`, `pages/index.tsx`, `pages/dashboard/index.tsx`, `pages/dashboard/settings.tsx`, `pages/404.tsx`, and a small `useLocalStorage` hook.
5. Animations (Framer Motion variants) and accessibility notes
6. Testing checklist and deployment notes

---

# 1) Tech stack & setup (recommended)

* **Framework:** Next.js (TypeScript) — `npx create-next-app@latest padi-mama --ts`
* **Styling:** Tailwind CSS + `styles/global.css` (we’ll provide CSS + Tailwind config hints)
* **Animation:** framer-motion (`npm i framer-motion`)
* **Icons:** `react-icons` (`npm i react-icons`)
* **Optional:** `clsx` for class merging (`npm i clsx`)

Dev quick commands:

```bash
npx create-next-app@latest padi-mama --ts
cd padi-mama
npm install tailwindcss postcss autoprefixer framer-motion react-icons clsx
npx tailwindcss init -p
```

Add Tailwind paths in `tailwind.config.js` and include Tailwind directives in `styles/globals.css`.

---

# 2) Theme & imagery (unique, market-inspired)

**Theme name:** Market Heritage
**Color palette (CSS vars)**:

* `--padi-bg: #FCFAF6` (soft off-white)
* `--padi-primary: #2D6A4F` (deep market green)
* `--padi-accent: #F29B4E` (warm spice orange)
* `--padi-muted: #6B7280` (muted gray)
* `--padi-card: #FFFFFF` (card white)
* `--padi-shadow: rgba(16,24,40,0.06)`

**Typography:** Inter for UI. Optional decorative font for headings via Google Fonts.

**Landing image (Unsplash sample):**

* `https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1800&q=80` (market scene)

**Dashboard background (Unsplash sample):**

* `https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1800&q=80` (textile / market booth scene)

> Use these links directly in CSS `background-image` or download into `/public/hero.jpg` and `/public/dashboard-bg.jpg`.

---

# 3) Project structure

```
/padi-mama
  /public
    hero.jpg
    dashboard-bg.jpg
  /pages
    _app.tsx
    index.tsx
    404.tsx
    /dashboard
      index.tsx
      settings.tsx
  /components
    Sidebar.tsx
    Header.tsx
    CollapsibleLabel.tsx
    VoiceButton.tsx
  /hooks
    useLocalStorage.ts
  /styles
    global.css
  tailwind.config.js
```

---

# 4) UX wireframe & behavior (screen-by-screen)

### Landing (`/`)

* Full-bleed hero with market photo background, brand title, subtitle, CTAs:

  * **Get Started** → `/dashboard` (or auth)
  * **Learn More** → anchor to features
* Footer: trust badges, partner logos.

### Dashboard (`/dashboard`)

* Layout: left collapsible sidebar + top header + main content area
* Sidebar items: Logo (clickable → `/`), Dashboard, Send, Receive, Save, Education, Support, Settings (links to `/dashboard/settings`)
* Settings page rendered *inside* dashboard main area (sidebar stays present)
* Sidebar behavior:

  * Expanded (desktop, default): showing icons + labels
  * Collapsed: only icons
  * Mobile: overlay drawer (hamburger toggles)
  * Smooth open/close animations (framer-motion)
  * Collapsed state persisted in `localStorage` under key `padi_sidebar_collapsed`
* Header contains: small logo (link to `/`), language selector dropdown, voice mic button, user avatar + balance
* Main content: cards for Balance, Quick send, Savings progress, Recent transactions
* Celebrations: small confetti animation on milestone (subtle cultural motif)

### Settings (`/dashboard/settings`)

* Rendered inside dashboard layout; fields:

  * Preferred language (persisted)
  * Night-safe toggle
  * Trusted devices list
  * Notification preferences
* Sidebar remains accessible (collapsed state respected)

### 404 (`/404`)

* Friendly message + buttons: `Back to Home` and `Open Dashboard`
* Auto-redirect after 4s to `/dashboard` or `/` (choose default)
* Keep minimal and localized

---

# 5) Code — copy/paste ready

Below are key files. Keep them in TypeScript + Next.js. You can adapt to JS if needed.

### 5.1 `styles/global.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Theme vars */
:root {
  --padi-bg: #FCFAF6;
  --padi-primary: #2D6A4F;
  --padi-accent: #F29B4E;
  --padi-muted: #6B7280;
  --padi-card: #FFFFFF;
  --padi-shadow: rgba(16,24,40,0.06);
}

html, body, #__next {
  height: 100%;
}

body {
  background: var(--padi-bg);
  font-family: 'Inter', sans-serif;
  color: #111827;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Landing hero background - Unsplash market image */
.landing-hero{
  background-image: linear-gradient(180deg, rgba(4,20,8,0.35), rgba(4,20,8,0.35)), url('/hero.jpg');
  background-size: cover;
  background-position: center;
}

/* Dashboard background */
.dashboard-bg {
  background-image: linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('/dashboard-bg.jpg');
  background-size: cover;
  background-position: center;
}

/* Cards */
.card {
  background: var(--padi-card);
  box-shadow: 0 6px 18px var(--padi-shadow);
  border-radius: 12px;
}

/* Focus states */
:focus {
  outline: 3px solid rgba(45,106,79,0.16);
  outline-offset: 2px;
}

/* Minimal responsive tweaks if not using Tailwind utils */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}
```

> Put `hero.jpg` and `dashboard-bg.jpg` into `/public` or reference external URLs.

---

### 5.2 `hooks/useLocalStorage.ts`

```ts
import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
      return raw ? JSON.parse(raw) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, setState] as const;
}
```

---

### 5.3 `components/Sidebar.tsx`

```tsx
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiHome, FiSend, FiDollarSign, FiBookOpen, FiHelpCircle, FiSettings } from 'react-icons/fi';
import { useLocalStorage } from '../hooks/useLocalStorage';

const SIDEBAR_KEY = 'padi_sidebar_collapsed';

const menu = [
  { href: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
  { href: '/dashboard/send', icon: <FiSend />, label: 'Send' },
  { href: '/dashboard/receive', icon: <FiDollarSign />, label: 'Receive' },
  { href: '/dashboard/save', icon: <FiBookOpen />, label: 'Save' },
  { href: '/dashboard/support', icon: <FiHelpCircle />, label: 'Support' },
  { href: '/dashboard/settings', icon: <FiSettings />, label: 'Settings' }
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useLocalStorage<boolean>(SIDEBAR_KEY, false);
  const [isMobileOpen, setMobileOpen] = useState(false);

  useEffect(() => { /* optional side effects */ }, [collapsed]);

  const sidebarVariants = {
    open: { width: 240, transition: { type: 'spring', stiffness: 260, damping: 25 } },
    closed: { width: 72, transition: { type: 'spring', stiffness: 260, damping: 25 } }
  };

  const labelVariants = {
    visible: { opacity: 1, x: 0, transition: { duration: 0.18 } },
    hidden: { opacity: 0, x: -8, transition: { duration: 0.12 } }
  };

  return (
    <>
      {/* Mobile hamburger */}
      <div className="md:hidden p-2">
        <button aria-label="Open menu" onClick={() => setMobileOpen(true)} className="p-2 rounded bg-white shadow">
          <FiMenu size={20} />
        </button>
      </div>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="relative w-72 h-full bg-white p-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full" style={{ background: 'var(--padi-primary)' }} />
              <div className="font-semibold">PadiMama</div>
            </div>
            <nav className="space-y-1">
              {menu.map(item => (
                <Link key={item.href} href={item.href}>
                  <a className="flex items-center gap-3 p-2 rounded hover:bg-gray-50" onClick={() => setMobileOpen(false)}>
                    <div className="text-xl">{item.icon}</div>
                    <div>{item.label}</div>
                  </a>
                </Link>
              ))}
            </nav>
          </motion.aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <motion.aside
        initial={false}
        animate={collapsed ? 'closed' : 'open'}
        variants={sidebarVariants}
        className="hidden md:flex flex-col h-screen border-r bg-white">
        <div className="flex items-center p-4 gap-3">
          <button aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)} className="p-2 rounded hover:bg-gray-50">
            <FiMenu />
          </button>
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full" style={{ background: 'var(--padi-primary)' }} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial="hidden" animate="visible" exit="hidden" variants={labelVariants} className="font-semibold">
                    PadiMama
                  </motion.span>
                )}
              </AnimatePresence>
            </a>
          </Link>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1">
          {menu.map(item => (
            <Link key={item.href} href={item.href}>
              <a className="flex items-center gap-3 p-3 rounded hover:bg-gray-50">
                <div className="text-xl">{item.icon}</div>
                <AnimatePresence>
                  {!collapsed && <motion.span initial="hidden" animate="visible" exit="hidden" variants={labelVariants}>{item.label}</motion.span>}
                </AnimatePresence>
              </a>
            </Link>
          ))}
        </nav>

        <div className="p-4">
          <button className="w-full px-3 py-2 rounded bg-[var(--padi-accent)] text-white">Help</button>
        </div>
      </motion.aside>
    </>
  );
}
```

Notes:

* Sidebar uses `useLocalStorage` to persist collapsed state.
* Animations use `framer-motion` springs and label fade/slide.
* Desktop vs mobile behavior included.

---

### 5.4 `components/Header.tsx`

```tsx
import Link from 'next/link';
import { FiChevronDown, FiMic } from 'react-icons/fi';

export default function Header({ onMicClick }: { onMicClick?: () => void }) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b bg-white">
      <div className="flex items-center gap-4">
        <Link href="/"><a className="font-semibold text-lg">PadiMama</a></Link>
        <nav className="hidden md:flex gap-2 text-sm text-gray-600">
          <Link href="/"><a className="hover:underline">Home</a></Link>
          <Link href="/dashboard"><a className="hover:underline">Dashboard</a></Link>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <button aria-label="Use voice" onClick={onMicClick} className="p-2 rounded-full bg-white shadow">
          <FiMic />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm">NGN</span>
          <div className="w-8 h-8 rounded-full bg-[var(--padi-primary)]" />
        </div>
      </div>
    </header>
  );
}
```

---

### 5.5 `pages/index.tsx` (Landing)

```tsx
import Link from 'next/link';

export default function Home() {
  return (
    <main className="landing-hero min-h-screen flex items-center">
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl font-bold">PadiMama — Banking that speaks your language</h1>
          <p className="mt-4 opacity-90">A simple, voice-first money app for market women and local traders.</p>
          <div className="mt-6 flex gap-4">
            <Link href="/dashboard"><a className="px-6 py-3 rounded bg-[var(--padi-primary)] text-white">Get started</a></Link>
            <a href="#features" className="px-6 py-3 rounded bg-white/20">Learn more</a>
          </div>
        </div>
      </div>
    </main>
  );
}
```

---

### 5.6 `pages/dashboard/index.tsx` (Dashboard layout)

```tsx
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

export default function Dashboard() {
  return (
    <div className="min-h-screen flex bg-[var(--padi-bg)]">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-6">
          <div className="mb-4">
            <h2 className="text-2xl font-semibold">Welcome, Mama Amina</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card p-4">Balance card</div>
            <div className="card p-4">Savings progress</div>
            <div className="card p-4">Recent activity</div>
          </div>

          <section className="mt-6 card p-4">
            <h3 className="font-semibold">Financial Tip</h3>
            <p className="mt-2">Small savings every day grows to bigger things. Save ₦100 today.</p>
          </section>
        </main>
      </div>
    </div>
  );
}
```

---

### 5.7 `pages/dashboard/settings.tsx` (Settings inside Dashboard)

```tsx
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import { useState } from 'react';

export default function SettingsPage() {
  const [language, setLanguage] = useState('yo');
  const [nightSafe, setNightSafe] = useState(true);

  return (
    <div className="min-h-screen flex bg-[var(--padi-bg)]">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-6">
          <h2 className="text-2xl font-semibold">Settings</h2>

          <section className="mt-4 card p-4">
            <label className="block text-sm font-medium">Preferred language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} className="mt-2 p-2 border rounded">
              <option value="en">English</option>
              <option value="yo">Yoruba</option>
              <option value="pid">Pidgin</option>
            </select>
          </section>

          <section className="mt-4 card p-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={nightSafe} onChange={() => setNightSafe(s => !s)} />
              <span>Night-safe mode (face verification at night)</span>
            </label>
          </section>
        </main>
      </div>
    </div>
  );
}
```

---

### 5.8 `pages/404.tsx`

```tsx
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.push('/dashboard'), 4000);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="mt-2">We are sending you back to your dashboard...</p>
        <div className="mt-4">
          <button onClick={() => router.push('/')} className="px-4 py-2 bg-[var(--padi-primary)] text-white rounded mr-2">Go home</button>
          <button onClick={() => router.push('/dashboard')} className="px-4 py-2 border rounded">Open Dashboard</button>
        </div>
      </div>
    </div>
  );
}
```

---

# 6) Animations and variants (Framer Motion details)

Use these variants (place in a separate helper file or inline):

```ts
export const sidebarVariants = {
  open: { width: 240, transition: { type: 'spring', stiffness: 260, damping: 25 } },
  closed: { width: 72, transition: { type: 'spring', stiffness: 260, damping: 25 } }
};

export const labelVariants = {
  visible: { opacity: 1, x: 0, transition: { duration: 0.18 } },
  hidden: { opacity: 0, x: -8, transition: { duration: 0.12 } }
};
```

* Use `AnimatePresence` to animate labels entering/leaving when the sidebar toggles.
* For mobile overlay use `initial={{ x:-300 }} animate={{ x:0 }}` for drawer.

---

# 7) Accessibility & UX considerations

* **Keyboard:** Ensure sidebar toggle and menu links are focusable (tabindex), pressing ESC closes mobile overlay.
* **ARIA:** `aria-expanded` on toggle; `role="dialog"` for mobile overlay.
* **Contrast:** Validate colors pass AA (use darker primary if contrast low).
* **Voice-first:** Provide prominent mic button and a visible transcript area when voice is used.

---

# 8) Persistence & state

* **localStorage key:** `padi_sidebar_collapsed` (boolean) — handled by `useLocalStorage` hook.
* **Language preference:** store in localStorage or profile via API.
* **Session & auth:** use cookies/JWT; for hackathon you can mock auth redirect to `/dashboard`.

---

# 9) Testing checklist

* [ ] Sidebar collapsed state persists after refresh and across pages.
* [ ] Sidebar mobile overlay opens/closes and is dismissed by clicking outside or pressing ESC.
* [ ] Label animations are smooth (no layout jank).
* [ ] Settings route displays inside dashboard (sidebar stays).
* [ ] Header logo link takes user to `/`.
* [ ] Landing background loads; fallback color used while loading.
* [ ] 404 page redirects after 4s and buttons work immediately.
* [ ] All interactive elements have keyboard focus state.

---

# 10) Deployment notes

* **Host:** Vercel is recommended for Next.js (free tier).
* **Image CDN:** use Vercel or Cloudflare for public images; or include local assets in `/public`.
* **Performance:** Compress images (webp), use `next/image` for responsive images if desired.

---

# 11) Optional polish (high impact)

* Add small cultural micro-animations on milestone (e.g., Lottie files), but keep subtle — not childish.
* Add language-specific small motifs: a small textile pattern overlay for Yoruba, ikat motif for other regions (subtle).
* Add small audible chime on major actions (in user’s language confirm voice).

---

If you want, next I can:

* 1. **Generate a full Next.js starter repo** with these files and place it into the canvas (so you can copy/paste).
* 2. **Create Figma wireframe frames** (descriptive spec for the designer).
* 3. **Add the voice button behavior** code (hook + sample WebAudio capture + send to backend).

Which one should I do next?
