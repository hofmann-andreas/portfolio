# Andreas Hofmann: Portfolio

My personal website, live at **[hofmannandreas.com](https://hofmannandreas.com)**.

[![The hero of the site: my name next to a blue access pass](.github/images/home.webp)](https://hofmannandreas.com)

## What's interesting here

- **3D without a 3D library.** The access pass, the project screens and the isometric scenes are plain CSS and SVG. Most of the motion follows the scroll position through CSS scroll-driven animations. Browsers without them, and visitors who prefer reduced motion, get the finished picture.
- **A contact form that prevents lost messages.** It completes common email domains, catches typos like `gmial.com`, works with browser autofill and checks everything again on the server.
- **A tech stack as a tree.** It shows which technology builds on which, drawn in 3D and usable with the keyboard.
- **Content doesn't wait for scripts.** The sections show up even if JavaScript fails to load. Only the tech stack tree needs it.

One of the projects on the site is an air quality sensor I built at school. The site shows it as a drawing that assembles while you scroll. This is the real one:

<img src=".github/images/air-quality-sensor.png" alt="The finished air quality sensor in its black case" width="320" />

## Built with

[Next.js](https://nextjs.org/) (App Router), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/) and [Playwright](https://playwright.dev/), hosted on [Vercel](https://vercel.com/).

## Run it locally

```bash
git clone https://github.com/hofmann-andreas/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

Then open http://localhost:3000. The contact form only sends email if `SMTP_PASSWORD` is set, see `.env.example`.

| Command       | What it does                               |
| ------------- | ------------------------------------------ |
| `pnpm dev`    | Starts the development server              |
| `pnpm build`  | Creates a production build                 |
| `pnpm start`  | Serves the production build                |
| `pnpm test`   | Builds the site and runs the browser tests |
| `pnpm lint`   | Checks the code with ESLint                |
| `pnpm format` | Formats the code with Prettier             |

The tests need their browsers once: `pnpm exec playwright install chromium webkit`. They never send a real email.
