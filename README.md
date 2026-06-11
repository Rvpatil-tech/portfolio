# Rahul Patil — Portfolio

> *"Building intelligent systems. Telling human stories."*

A luxury, single-page portfolio site for **Rahul Patil** — AI researcher, student board advisor, patent holder, and creative author (pen name: **RV Patil**). Built with pure HTML, CSS, and JavaScript. No build step required.

---

## ✨ Features

| Section | Description |
|---|---|
| **Preloader** | Mechanical gear animation with SVG progress ring; click-to-enter warp effect |
| **Hero** | Full-screen watercolour artwork with vignette overlay and tagline |
| **3D Constellation Gallery** | Interactive Three.js starfield; 9 project stars you can orbit, zoom into, and explore |
| **Planet Section** | Parallax planet PNGs with click-to-reveal achievement popups |
| **Author's Works** | Project + book grid with hover effects |
| **Mountain Parallax** | Painted mountain section with scroll-driven parallax layers |
| **Author Bio** | Capabilities & skills with animated SVG orbit rings |
| **Mission Chronicles** | Vertical timeline with a scroll-following animated spaceship |
| **Contacts & Footer** | Social links, email, nav repeat |

### Tech Stack

| Library | Version | Purpose |
|---|---|---|
| [Three.js](https://threejs.org) | r128 | 3D constellation WebGL canvas |
| [GSAP](https://gsap.com) | 3.12.2 | Scroll animations, preloader, transitions |
| [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | 3.12.2 | Scroll-linked animations |
| [Lenis](https://github.com/studio-freight/lenis) | 1.0.42 | Momentum smooth scrolling |
| [Font Awesome](https://fontawesome.com) | 6.4.0 | Icons |
| [Google Fonts](https://fonts.google.com) | — | Cinzel, Space Grotesk, Syncopate |

All libraries are loaded via CDN — **no npm install needed**.

---

## 📁 Project Structure

```
Portfolio/
├── index.html          # Single-page markup (all sections)
├── style.css           # Full design system + section styles
├── app.js              # All JS: preloader, Three.js, GSAP, scroll logic
├── copy_assets.bat     # One-click asset copy from AI generation dir
└── Assets/
    ├── hero_watercolour.png    # Hero section watercolour artwork
    ├── mountain_painted.png    # Parallax mountain illustration
    ├── hero_portrait.png       # Author bio portrait
    ├── achievement_badge.png   # Principal's Letter of Appreciation badge
    ├── planet1.png             # AI Research planet (mix-blend: screen)
    ├── planet2.png             # Patent SAL planet
    ├── planet3.png             # Tensor Talezz planet
    ├── planets.png             # DAB Advisory planet
    ├── gear1.png               # Preloader center gear
    ├── gear2.png               # Preloader corner gears (medium)
    ├── gear3.png               # Preloader corner gears (small)
    ├── project_sal.png         # Project card thumbnail
    ├── project_cybersec.png    # Project card thumbnail
    ├── project_tensor.png      # Project card thumbnail
    ├── project_poetry.png      # Project card thumbnail
    ├── achievement_badge.png   # Achievement visual
    ├── rvimage.jpeg            # Author's small portrait (cases section)
    ├── A promise that was never kept.jpeg   # Book cover
    ├── In the embrace of calm.jpeg          # Book cover
    ├── The_Twelve_Drops.jpeg                # Book cover
    └── The thousand faces.jpeg              # Book cover
```

---

## 🚀 Deployment

This is a **static site** — deploy anywhere that serves HTML files.

### Option A — GitHub Pages (Recommended)

1. Push the entire `Portfolio/` folder to a GitHub repository
2. Go to **Settings → Pages → Source: main branch / root**
3. Your site will be live at `https://<username>.github.io/<repo-name>/`

```bash
git add .
git commit -m "Deploy portfolio"
git push origin main
```

### Option B — Netlify (Drag & Drop)

1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `Portfolio/` folder onto the page
3. Done — live in seconds with a `*.netlify.app` URL

### Option C — Vercel

```bash
npx vercel --prod
```

### Option D — Local Preview

Just open `index.html` in any browser — no server needed.

> **Note:** Three.js loads via CDN so an internet connection is required for the 3D gallery to work locally.

---

## 🖼️ Asset Setup

Some images are AI-generated and need to be copied from the generation cache before first run. Run the batch script in **Command Prompt** (not PowerShell):

```bat
copy_assets.bat
```

Or copy them manually:

```bat
copy "C:\Users\DELL\.gemini\antigravity-ide\brain\022b2607-f1d2-4d56-8949-6219d8591d74\hero_watercolour_1781153149808.png" "Assets\hero_watercolour.png"
```

---

## 🎨 Customization

### Changing Hero Text
Edit `index.html` lines ~120–121:
```html
<h1>Building intelligent systems. <span>Telling human stories.</span></h1>
```

### Adding / Editing Projects (3D Gallery)
Edit the `projects` array in `app.js` (lines 17–90). Each entry:
```js
{
    id: 0,
    title: "Project Name",
    desc: "Short description...",
    tags: ["Tag1", "Tag2"],
    github: "https://github.com/...",
    pos: { x: 0, y: 0, z: 0 }  // 3D position in the constellation
}
```

### Ambient Sound
Drop an `ambient.mp3` file into the `Assets/` folder. The sound switcher button in the header will activate automatically.

### Colors
All design tokens are in `style.css` `:root` (lines 7–29):
```css
--accent-gold: #E1D9C1;
--bg-dark: #0C0C0C;
--accent-slate: #8A8B9C;
--accent-bronze: #B89C7C;
```

---

## ✅ Deployment Checklist

- [x] All external CDN scripts use pinned versions (no `@latest`)
- [x] Images use `loading="lazy"` where appropriate
- [x] `<meta name="description">` present
- [x] Single `<h1>` per page
- [x] Semantic HTML5 elements (`<header>`, `<section>`, `<footer>`, `<nav>`)
- [x] Mobile navigation drawer implemented
- [x] Responsive breakpoints: 1024px, 768px, 480px
- [x] `alt` attributes on all `<img>` tags
- [x] No build step — pure static files
- [x] `.git` already initialized
- [ ] `hero_watercolour.png` copied to `Assets/` (run `copy_assets.bat`)
- [ ] Custom domain configured (optional)
- [ ] Ambient audio file added (optional — `Assets/ambient.mp3`)

---

## 📄 License

Personal portfolio — all rights reserved. Content, writing, and project descriptions © 2026 Rahul Patil.
