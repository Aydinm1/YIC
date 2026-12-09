# YIC

The chosen YIC experience: the animated bulb entrance, opening question, possibilities wheel, folding day cards, turning “Made at YIC” interlude, project gallery and compact closing. Built with React, Vite and Supabase.

- `/`: the full animated bulb entrance and chosen landing page.
- `/?view=page`: review shortcut that skips the entrance. Production visitors should use `/`.
- **Start again** in the closing replays the entrance; reduced-motion preferences are respected.
- `/team`: shared team drafts, presentation upload and versioned submission.
- `/advisor`: assigned checkpoint scoring and observations.
- `/judge`: project queue and private rubric reviews.
- `/organizer`: roster, rotations, event controls, paper entry/imports, results and exports.

```sh
npm ci
npm run dev
npm run build
npm run typecheck
npm test
```

Google sign-in requires Supabase and Google OAuth configuration. Without it, the landing page runs and login clearly reports pending setup. Start with [platform setup and event operations](docs/platform-operations.md). No live service is implied by a passing local test.

The checked-in Supabase migration enforces access, deadlines, locking and scoring. The rubric seed comes from the organizer-provided November 2026 sheet; the proposed AI penalty is disabled. Preview and production must use separate projects.

The approved source checkpoint, saved studies and earlier iterations remain in `work/`. Production builds use `src/`; modifying an archived study does not modify the live app. The earlier creative animation archive remains available on GitHub as described below.

## Creative prototype

The cinematic scene, frame/animation editor, sketch components, source artwork, and creative notes are preserved on [`archive/creative-animation`](https://github.com/Aydinm1/YIC/tree/archive/creative-animation), checkpoint `856b233`.

See [archive recovery instructions](docs/creative-archive.md) to run it in a separate checkout and recover browser-saved keyframes. Browser-only edits have not been verified or exported; the practical app does not clear their storage.

## Saved studies and source checkpoints

The production page runs from `src/landing/PosterStudy.tsx`. Its original bulb entrance is retained, together with the December 9 earlier start to the type interlude’s turn. The added horizontal reading passage and screenshot-composition experiments are not active.

The November 25 source checkpoint is saved in [work/light-lab](work/light-lab/README.md). Run it independently with `cd work/light-lab`, `npm ci`, and `npm run dev`, then open `http://127.0.0.1:5175/?hero=poster`. It includes the bulb entrance, theme wheel, day panels, authentic project gallery, continuous repeat browsing and integrated closing signature. Earlier source checkpoints are preserved in `work/light-study-archive/`. The active landing page and portals now run from the repository root. Nothing has been deployed.

## Deployment baseline

Use GitHub `main` as the source for the chosen experience. Import the repository into Vercel with root directory `.`, framework **Vite**, build command `npm run build` and output directory `dist`. The project is checked with Node.js 24 in CI.

The landing page can deploy without Supabase configuration. Access links remain honest about pending Google sign-in setup; local `/preview/*` sample workspaces are excluded from production. Connect `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` only after configuring the separate Supabase projects and Google OAuth described in [platform operations](docs/platform-operations.md). No production database or OAuth credentials are provisioned by this checkpoint.

`vercel.json` preserves direct workspace and OAuth callback URLs. `.vercelignore` keeps working studies, tests, database source and internal documentation out of Vercel uploads. Source checkpoints and local studies are retained for reference; they do not control the production page.
