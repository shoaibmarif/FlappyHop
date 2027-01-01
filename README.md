# FlappyHop

A free one-tap browser game about a frog crossing a moonlit pond.

**Play it: [flappyhop.vercel.app](https://flappyhop.vercel.app)**

![FlappyHop: Hop through the moonlit pond.](public/og-image.png)

## Sponsors

| Sponsor | What it offers |
| --- | --- |
| [ToolEnhancer](http://toolenhancer.com/) | Free online tools for images, video, audio and PDFs |
| [CalcDigit](https://calcdigit.com) | Free online calculators for finance, health and maths |

## How it plays

Tap and the frog hops. Steer it through the gaps between the willow vines and the reeds, and catch
fireflies on the way. There is nothing to install and no account.

| Action | Control |
| --- | --- |
| Hop | Tap, click, Space, ↑ or W |
| Pause | P or Esc |

- **Lily pads:** falling into the pond ends the run unless a pad is under you. It bounces you back
  up once, then sinks.
- **Fireflies:** catch several quickly for a combo. They are saved and unlock new frogs.
- **Glow bugs:** a rare golden bug shields you from your next crash.
- **Dragonflies:** they appear from 15 gaps on and move faster than the pond scrolls.
- **Difficulty:** the pond speeds up and the gaps narrow as the sky goes from dusk to northern lights.
- **Seven frogs** to unlock, from Pip to Nova.
- **Daily pond:** one course a day, the same for everyone, with a goal and a streak.
- **Stats and achievements**, including how your runs end.
- **Settings:** night and day themes, sound and reduced motion.

Progress is saved in your browser.

## Run it locally

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/shoaibmarif/FlappyHop.git
cd FlappyHop
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm test` | Run the tests |

## Project structure

```text
src/
  app/                   Routes, layout, sitemap, robots and not-found
  views/                 The content of each page
  game/world.ts          Game rules: frog, gaps, pads, fireflies, dragonflies
  game/render.ts         Draws the pond on a canvas
  game/progress.ts       Frogs, stats, achievements and the daily pond
  hooks/usePond.ts       Game loop: input, timing and sounds
  components/game/       Game screen and frog portraits
  components/sponsors/   Sponsor card and footer links
  components/            Layout, dialogs and small UI pieces
  context/               Settings, stats and notifications
  lib/sponsors.ts        Sponsor names, links and descriptions
  seo/                   Site config, page metadata and structured data
  utils/                 Sounds and saved data
  __tests__/             Tests
```

Where to change things:

- **Physics and difficulty:** the constants at the top of `src/game/world.ts`
- **Frogs and achievements:** `src/game/progress.ts`
- **Colours and fonts:** the tokens at the top of `src/index.css`
- **Name, domain and links:** `src/seo/site.ts`
- **Sponsors:** `src/lib/sponsors.ts`

## Built with

Next.js, React 19, TypeScript, Tailwind CSS 4 and Vitest. The pond and frogs are drawn on an HTML
canvas, and the sounds are made with the Web Audio API.

## Deploying

The live site runs on Vercel. Connect the repository there and it builds with the default Next.js
settings. `netlify.toml` is included for hosting on Netlify. Redirects and security headers are in
`next.config.ts`. For a different domain, change `url` in `src/seo/site.ts`.

## Contributing

Bug reports and ideas are welcome. [Open an issue](https://github.com/shoaibmarif/FlappyHop/issues)
before starting anything big, and run `npm test` and `npm run build` before sending a pull request.

## Author

Made by **Shoaib Arif**

- Portfolio: [shoaibarif.vercel.app](https://shoaibarif.vercel.app/)
- LinkedIn: [linkedin.com/in/shoaibmarif](https://www.linkedin.com/in/shoaibmarif/)
- Email: [shoaibmuhammadarif@gmail.com](mailto:shoaibmuhammadarif@gmail.com)
