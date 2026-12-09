# YIC platform setup and event operations

The production entrypoint is now the approved landing page. Team, advisor, judge and organizer portals use Google sign-in and Supabase. No production services or accounts have been created by this change. The prior landing source and studies remain under `work/`.

## Local build

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run typecheck
npm test
```

Without backend configuration `/login` reports that Google sign-in is not connected. In the local development server only, it also links to `/preview/team`, `/preview/advisor` and `/preview/judge`, plus the view-only `/preview/organizer`. These use the same workspace components with labelled sample data saved on the current device, including local PDF files. The toolbar switches roles and resets sample drafts and scores. Example material links are placeholders. The preview adapter never calls Supabase. Preview routes, identities, fixtures and save simulation are excluded from production builds; production access always requires Google sign-in and roster authorization.

Database tests run the actual migration, policies and RPC functions in PostgreSQL through PGlite. Auth and storage schemas are small test fixtures, not a replacement Supabase deployment. Actual Google redirects and hosted file delivery need the integration rehearsal below.

## Supabase projects and Google sign-in

1. Create **separate** preview and production Supabase projects. Use the Supabase CLI to link each project and apply the checked-in migration. Run the checked-in seed SQL once in each project to create the event and rubric. Do not reset a live event database.
2. Create a Google OAuth web application. Add the exact callback URL shown by Supabase (`https://PROJECT_REF.supabase.co/auth/v1/callback`) to Google's authorized redirect URIs. Enable Google in Supabase Authentication with its client ID and secret; keep the secret in Supabase, not Vite.
3. Set the Supabase Site URL to the appropriate frontend and allow only exact `/auth/callback` URLs for production, the chosen preview deployment and local development. Do not use a broad production redirect wildcard.
4. Copy `.env.example` to `.env.local` and provide the project's URL and publishable/anon key. These are the only two browser configuration values. Never put a service-role key or Google secret in a `VITE_` variable.
5. In the project's SQL editor, bootstrap the first organizer using their actual Google email:

```sql
insert into public.roster(event_id,email,name,roles)
values ('20260000-0000-0000-0000-000000000001',
        'REPLACE_WITH_REAL_EMAIL', 'REPLACE_WITH_REAL_NAME', array['organizer']);
```

Use a lowercase email. No organizer is seeded automatically. Google sign-in creates an Auth identity, but the verified email must match an active roster entry to access any event data. An unknown person gets no team, scores, notes or files.

6. Sign in as that organizer at `/organizer`. Create teams, import the 44 students and staff, assign students and load rotations. Roles use `student`, `advisor`, `judge`, `organizer`; multiple roles in roster CSV are separated with `|`. The app supports multiple event grants without guessing which event the user means.

For local Supabase, install its CLI, start Docker, then run `supabase start`. Enable Google and set the local OAuth environment values only if testing real Google locally. Local email/password accounts do not bypass the production Google-identity check.

## Vercel

Create preview and production frontend projects with Vite, root directory `.`, build command `npm run build`, output `dist`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` separately for each target **before building**. `vercel.json` handles direct SPA links. `.vercelignore` excludes source archives and internal docs from uploads; the build never bundles internal program documents. Production promotion should follow successful migrations and rehearsal, never happen before the backend is ready.

## Event readiness

- Confirm the supplied rubric with organizers. The proposed AI-privacy penalty remains disabled. Criteria and weights are not editable through the app; after the first score the rubric version is fixed. Any substantive change requires a reviewed migration and assessment reconciliation.
- Create teams and set presentation order. Import Google-account emails rather than assuming students' registration addresses are Google accounts.
- Fill all five advisor rotations for every team; set the current checkpoint as workshops progress. Reassigning an advisor preserves the official team/checkpoint score and audit history.
- Set an event-day support owner, configure the submission cutoff in **Pacific time**, confirm the rubric, then open submissions. Draft work is allowed before opening but all student changes stop at the cutoff.
- Verify presentation and demo links on the actual judging device. PDFs are private, immutable files; signed links expire after two minutes and can be refreshed. External links can change independently of the saved submission snapshot.
- Confirm the judge roster and material links before opening judging. Scoring starts locked; explicitly unlock after rubric, support and rotations are ready.
- Every judge assesses every submitted team. Save a draft during a pitch; complete the review after checking all five scores and evidence for any 1 or 4.
- Keep scoring unlocked while scorers are correcting their work, then lock it before deliberation and final exports.

## Paper fallback and imports

Use organizer **Paper scores & imports** for direct entry or CSV preview. Checkpoint imports: `team,checkpoint,score,observation,scorer_email`. Judge imports use one row per judge and team with the five criterion keys plus evidence JSON, private notes and student feedback. Do not import already-averaged judge scores. Roster imports: `name,email,roles,team,active`.

Preview uses the actual mutation validators in rolled-back transactions. It does not save any scores. Invalid rows block the full apply; duplicate keys are flagged; replacements require explicit confirmation. Repeated imports update the same unique assessment rather than add points. Scoring locks apply to paper entry and imports too: explicitly unlock to correct, then relock.

Private observations and judge notes stay restricted. Student-facing feedback is released with its own switch and can be withdrawn; this sends no emails and does not publish scores or projects.

## Deliberation, corrections and recovery

- Export submitted versions, checkpoint scores and judge scores before deliberation and after final corrections. Private-note exports are explicitly labelled; store them for organizer use only.
- Missing scores are not zeros. Results are provisional until all five checkpoints and all active judges' completed reviews exist. Reviews referencing an older corrected submission are flagged as stale and must be completed again before the team is final-ranked.
- Best Overall uses exact total then pitch score. Remaining ties require deliberation. Most Growth uses completed checkpoint totals, then revision-log review and advisor observations. Criterion award candidates are shown; record the final decision and rationale in Results.
- Exceptional project corrections require a reason and, after judging opens, acknowledgment that judges may have reviewed another version. Previous submissions and referenced PDFs are never overwritten.
- Draft save conflicts preserve form contents. Ask the teammate to copy their unsaved text, then reload the latest saved version. Judge and team draft recovery copies are scoped to the signed-in user and event; they are cleared on explicit sign-out. Team drafts are saved locally for recovery, not automatically submitted to the server. A version mismatch offers the copy for manual reconciliation rather than silently restoring it.
- A successful online save is authoritative; an unsaved indicator is not. Failed operations retain input and allow retry. No fully offline operation is promised.
- Use the Supabase project's managed backup/export procedures in addition to the application CSVs; CSVs do not contain uploaded PDFs. Audit history in the app is the latest 100 changes; the full `audit_log` remains in the database for database export. Never delete artifacts referenced by submissions.

## Required hosted rehearsal

Real Google OAuth, redirects, Supabase Storage upload/download and hosted RLS need a preview-project test before event use. Use synthetic accounts for cross-team access tests, then have organizers confirm their actual roster. Verify each role on phones and the event laptop, a 44-student save exercise, advisor rotation handover, a paper-score import, locked deadlines, feedback release/withdrawal, export access and replay/navigation back to the landing. There is no automatic gallery publication in v1.


## Workspace content and review — December 5

The three workspaces use one narrow composition, Bricolage headings, cream and forest colours and a single gold primary action. The Team form puts project name, description and one chosen presentation format first; optional prototypes and submission history stay in disclosures. Save draft and Preview are secondary actions. The Advisor screen opens one assigned team with three labelled scores and one private observation; requirements and assignment switching stay available on demand. Team/checkpoint forms warn before leaving unsaved changes. The Judge queue opens a review with one criterion at a time, followed by separate private notes and team feedback. Evidence is required for 1/4; completion validates all five scores even if a criterion was skipped. Judge drafts flush before same-app link navigation; failed saves retain the form. The local sample switcher is a compact closing control rather than a second header.

Local preview is for content and interaction review. It does not establish that Google, hosted storage or a deployed Supabase project works. Before release, apply the migration and seed, configure the two frontend values and Google redirects, bootstrap the organizer, then load real roster/teams/rotations and perform the hosted rehearsal above. The actual production event stays closed until organizer settings are ready; open sample-preview settings do not touch it.


Workspace polish validation: production build and TypeScript passed; nine existing unit/database checks passed. Twenty-one platform/preview browser checks passed, with the six preview checks repeated after final spacing refinements. Browser coverage includes desktop, portrait tablet, 390px and 320px layouts; an actual local PDF upload/reload; draft/submission separation; zero checkpoint scores; retained observations on cancelled assignment changes; all five judge steps; mandatory evidence; draft recovery; and save-before-navigation. Inspected the revised desktop and phone compositions. Confirmed that production assets contain no sample identities, fixture storage keys or preview chunks. Hosted Google/Supabase Storage and physical-device rehearsal remain pending configuration.


## Presentation-led team study

Saved the previous Team editor in `work/light-study-archive/yic-before-presentation-led-team-2026-12-05.zip`. The Team workspace now centres a single project sheet: a forest presentation surface and an editable cream title/description area. Empty PDF upload, link entry and attached presentation states share that surface. The gold sheet is a file-type symbol; no slide images or project artwork are invented. Uploaded filenames and authorized file links come from the actual attachment. Preview uses the same sheet in read-only form. Advisor, Judge and landing compositions are unchanged by this study.

PDF selection and drop, HTTPS link attachment, replacement, removal, private downloads, shared drafts, optimistic conflicts, immutable submissions and cutoff checks remain connected to the existing services. File/link changes do not silently replace the submitted snapshot. Long titles and descriptions grow within the project object. The local sample adapter remains development-only; no new dependencies or deployment were introduced.

Production build and TypeScript passed. Inspected empty and attached desktop states and 820px, 390px and 320px layouts, with no horizontal overflow or browser errors. Six focused team checks passed for save conflicts, explicit draft/submission actions, reload recovery, PDF persistence, dropped replacements and invalid replacement preservation. An earlier broad browser run was stopped after slow module startup caused unrelated timing failures; those results are not claimed as a full platform pass for this iteration. Hosted OAuth/storage and physical-device validation remain pending.

Final follow-up: the three attachment/preview browser checks passed after the read-only project-sheet preview was added. Preview preserves unsaved project text and the current material link when returning to editing. The final production build/TypeScript check also passed.


## Link-first team refinement

Presentation links are now the default; PDF upload remains available as a secondary action and existing PDFs retain their attachment state. The demo/prototype field is always visible in the project sheet, without an Optional badge; non-app projects are still accepted. The header shows the assigned team and a plain Draft/Submitted state based on whether the current content matches the submitted snapshot. Internal version shorthand and the routine save-versus-submit helper sentence were removed. Save draft and Preview moved into the header's Project options menu, leaving the deadline and submission button below the sheet.

Six focused browser checks passed for version conflicts, draft/submission separation, PDF persistence, link/drop replacement, invalid replacements and matching preview. Inspected desktop, 390px and 320px layouts, including the open menu: no overflow or browser errors. Production build/TypeScript passed.


The local Organizer preview includes a synthetic 44-student roster and sample teams, submissions and provisional result rows. All eight organizer sections can be browsed; organizer mutations and PDF uploads are blocked in that preview rather than simulated as successful. Checked section navigation, mobile overflow and browser errors. Production organizer access still requires the real authenticated roster grant.
