# Gurlal Singh — Portfolio (React)

React conversion of the original single-file portfolio (`code.html`), built with Vite and Tailwind CSS.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Structure

```text
index.html                     HTML shell (fonts, title, body theme classes)
tailwind.config.js             Original theme tokens and colors
src/
  App.jsx                      Scroll container, section observer, scroll navigation
  main.jsx                     React entry point
  index.css                    Tailwind layers + original author CSS in the original cascade order
  data/portfolio.js            About copy, projects, stack layers, achievements
  hooks/
    usePrefersReducedMotion.js
  components/
    DominoOverlay.jsx          Opening domino cascade
    SectionIndicator.jsx       Fixed bottom screen indicator
    HeroSection.jsx            Hero, decryption, radial glow, particle canvas
    TicTacToeGame.jsx          Integrated vs-AI tic-tac-toe overlay
    AboutSection.jsx           Scroll-driven word reveal
    ProjectsSection.jsx        Pinned project showcase
    StackSection.jsx           Pinned isometric 4-layer stack
    AchievementsSection.jsx    3D trophy vault and HUD
    ContactSection.jsx         Contact section and footer
```

The original `code.html` is kept untouched for reference.
