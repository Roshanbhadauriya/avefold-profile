# Roshan Bhadauriya — interactive profile

One responsive Next.js App Router page, built with TypeScript, Tailwind CSS, shadcn/ui, Motion and next-themes. Edit the name, role, initials, portfolio URL and three featured skills in [profile.ts](src/data/profile.ts).

The expandable skills list uses [skills.ts](src/data/skills.ts).

## Run locally

Use Node.js 22 and npm. From this directory run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production preview stop the development server, run `npm run build` and then `npm start`.

## How it works

- The server renders the identity, skills and initial simulation. Local Sora and Inter font files ship with the site.
- The theme follows the system until you choose a mode. The sun or moon shows the action. The browser saves the choice under roshan-profile-theme when storage is available.
- Set a simulated frame rate from 10 to 60 FPS. Both balls share a three-second clock. Each samples the same path at its own rate. At 20 FPS the first ball gets 60 simulated updates while the 60 FPS reference gets 180. Both reach the end together.
- The browser clock drives requestAnimationFrame. The model samples that clock at the chosen rate. Reduced motion shows the final positions until Replay is explicitly pressed.

## Check a production build

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts a production server on port 3142. Set CHROMIUM_PATH to an existing Chromium executable to use that instead. Screenshots go to test-results. The suite checks keyboard controls, both themes, persistence, axe accessibility rules, viewport widths from 320 to 1440 pixels, touch emulation, blocked storage and initial HTML without JavaScript.

## Test coverage

Tests cover timing, replay, keyboard controls, layout, theme and skills expansion in Chromium. Mobile checks use emulation.

## Keyboard shortcuts

Use Shift+D to switch themes, Shift+R to replay, Shift+S to expand or collapse skills and Shift+F to focus the FPS slider. Adjust it with Left and Right.
