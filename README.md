# Lattice Drift

<div align="center">

**⋆.˚ Scroll-reactive geometry for the open web ⋆.˚**

A layered study in direction, velocity, pointer depth and readable motion.

[Features](#-what-is-inside) · [Install](#-quick-start) · [Customize](#-make-it-yours) · [Scripts](#-scripts)

</div>

![Lattice Drift preview](./public/social-card.svg)

## ✮⋆˙ What is inside

Lattice Drift is a single-page React project built around one continuous visual field. The wheel drives vertical and horizontal movement, pointer position shifts the scene in depth, and the layout stays readable when motion is reduced or unavailable.

- **Measured smooth scrolling** with Lenis
- **Pinned horizontal chapters** with GSAP ScrollTrigger
- **Instanced WebGL geometry** with Three.js
- **Velocity and direction response** without frame-by-frame React renders
- **Responsive fallbacks** for touch screens and narrow layouts
- **Reduced-motion support** that keeps every section usable
- **Production static server** with cache and security headers
- **TypeScript, ESLint and GitHub Actions** checks

## ⋆˚꩜｡ Quick start

### Requirements

- Node.js **22.12 or newer**
- npm **10.8 or newer**

### 1. Download the project

```bash
git clone https://github.com/your-name/lattice-drift.git
cd lattice-drift
```

### 2. Install packages

```bash
npm install
```

The included `.npmrc` keeps package downloads on the public npm registry and disables the audit/funding requests that can delay a fresh install. No private registry address is stored in the project.

### 3. Start development mode

```bash
npm run dev
```

Open `http://localhost:3000`.

### 4. Build and run the production version

```bash
npm run build
npm run start
```

The production server listens on `http://localhost:4173` by default.

Use another host or port when needed:

```bash
HOST=0.0.0.0 PORT=8080 npm run start
```

> Windows PowerShell:
>
> ```powershell
> $env:HOST="0.0.0.0"
> $env:PORT="8080"
> npm run start
> ```

## ────୨ৎ──── Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Starts Vite on port `3000` |
| `npm run type-check` | Checks TypeScript without writing files |
| `npm run lint` | Checks source and configuration files |
| `npm run check` | Runs type and lint checks together |
| `npm run build` | Cleans old output, checks types and writes `dist/` |
| `npm run start` | Serves the built `dist/` directory |
| `npm run preview` | Opens Vite's local build preview |

## ╰┈➤ How motion is organized

```text
Pointer + wheel input
        │
        ├── Lenis ─────────────── smooth position, speed, direction
        │                              │
        ├── GSAP ScrollTrigger ────────┼── pinned rail + reveal timelines
        │                              │
        └── motionState ───────────────┴── Three.js render loop
```

`motionState` is intentionally small and mutable. The WebGL loop reads the latest values directly, which avoids triggering React renders for every wheel tick or animation frame.

The Three.js field uses `InstancedMesh`: dozens of pieces share one geometry and one material while their matrices are updated in place.

## ✶ Project map

```text
lattice-drift/
├── .github/workflows/ci.yml    # install, check and production build
├── public/                     # icon, social card and manifest
├── scripts/
│   ├── clean.mjs               # removes generated output
│   └── serve.mjs               # small production static server
├── src/
│   ├── components/             # page sections and motion systems
│   ├── lib/motionState.ts      # shared input values
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── .env.example
├── .npmrc                    # public npm registry and install defaults
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## ⋆.˚ Make it yours

### Change the palette

Edit the variables at the top of `src/styles.css`:

```css
:root {
  --ink: #0d0f10;
  --paper: #f2efe6;
  --mint: #66f8b7;
  --violet: #c7b8ff;
  --coral: #ff785a;
}
```

### Replace the page copy

Each main section has its own file in `src/components/`:

- `Hero.tsx`
- `ApproachSection.tsx`
- `ChapterRail.tsx`
- `BuildSection.tsx`
- `SourceSection.tsx`

### Set the repository link

Copy the environment example and update the address:

```bash
cp .env.example .env
```

```env
VITE_REPOSITORY_URL=https://github.com/your-name/lattice-drift
```

Vite reads this value during the build, so run `npm run build` again after changing it.

### Tune the geometry

`src/components/SceneCanvas.tsx` contains the shard count, palette, camera movement, orbit lines and device pixel ratio limits. Keep matrix updates inside the render loop and avoid creating new objects there.

## Performance notes

- The WebGL scene loads after the document bundle instead of blocking the first render.
- Three.js is written to its own production chunk and is cached separately.
- Pixel ratio is capped at `1.65` on larger screens and `1.35` on smaller screens.
- The transparent canvas does not receive pointer events.
- The scene uses one instanced draw group for the shard field.
- When the tab is hidden, scene rendering pauses.

## Accessibility notes

- A skip link is available for keyboard users.
- Navigation can be closed with `Escape` on small screens.
- Focus indicators use a high-contrast accent.
- `prefers-reduced-motion: reduce` disables smooth scrolling, pinned horizontal travel and strong reveal transitions.
- Decorative canvas and symbols are hidden from assistive technology.

## Deploy

Any platform that can serve a static Vite build will work. Use:

```bash
npm ci
npm run build
```

Then publish the `dist/` directory. The included `npm run start` command is useful for a Node server, a VPS or a container that expects a process to keep running.

## Contributing

Small, focused pull requests are easiest to review. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening one.

Security reports should follow [SECURITY.md](./SECURITY.md).

## License

Released under the [MIT License](./LICENSE).

---

<div align="center">

**✶ Built to move without getting in the reader's way. ✶**

Decorative symbols used in this README were selected from the [EmojiDB copy-and-paste collection](https://emojidb.org/kopyala-yap%C4%B1%C5%9Ft%C4%B1r-emojis).

</div>
