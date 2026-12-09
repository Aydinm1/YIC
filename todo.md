## November 28 platform implementation checkpoint

The approved landing page is promoted to the production entrypoint. The team, advisor, judge and organizer workspaces, Supabase migration/rubric seed, Google OAuth integration, private presentation storage, versioned submissions, rotating assignments, score imports, results, exports and feedback release are implemented locally. See [platform operations](docs/platform-operations.md) for exact setup and launch steps. The historical task list below predates this build.

Validation uses the actual migration and RLS/RPC functions in PostgreSQL through PGlite plus isolated browser form tests. Live Google OAuth, hosted Supabase/Storage, the actual roster and Vercel deployment still require external setup; do not treat this checkpoint as an event-ready release. No real accounts have been provisioned or scores imported.

---

# YIC: practical website plan

Updated: October 28, 2026. Status: P0 archive and practical baseline completed. The creative prototype is backed up remotely; browser-only keyframes remain unverified. P1 event hub design is implemented locally with the V2 program brief; submission, judging, and gallery application workflows remain to be built.

## What we are building

A clean, dependable hub for YIC, centered on team submissions, judging, and a lasting project gallery. Registrations have already happened. Selling the event and building a cinematic landing page are not the current priorities.

Build our own submission workflow rather than collecting a Google Form and copying the answers around. A team's submission is the source of truth for judging, its public project page, and the event archive. Take inspiration from Devpost's workflow, scoped to what YIC actually needs.

## Confirmed V2 program context

See [the internal organizer program brief](docs/program-overview.md) for program features/outcomes and [the internal run of show](docs/internal/event-run-of-show.md) for the supplied operational sequence. These documents are planning references, not public page content.

- Youth Innovation Challenge V2 · Bay Area · December 20–23, 2026.
- In-person, residential experience for high school students; social impact, applied AI, youth leadership, and stronger connections with Ismaili peers.
- Challenge/theme is unreleased. Keep its name and exact question out of the public page, metadata, and frontend bundle until organizers approve release. Discuss broad problem spaces without presenting them as the announced theme.
- Public day overview: Day 1 arrival/community/early AI conversations; Day 2 teams/tools/research/workshops; Day 3 build/test/presentation practice; Day 4 pitches/awards/departures. Keep staff logistics, venue visits, prayer/session timings, and checkpoints in the internal run of show.
- Remove the earlier Day 3 slide milestone from public copy. Actual submission deadline/timezone and portal locking rules remain unconfirmed; do not derive them from the daily overview.
- Deliverable may be a prototype, app concept, demo, website, dashboard, chatbot, service model, or other solution output. Confirm when a live app link can be optional and what alternative artifacts are accepted.
- Internal pitch planning includes problem/community, solution, tools/how it works, validation, limitations, and next steps. Keep the homepage showcase summary short; detailed requirements belong in the later team portal once confirmed, and are not a finalized scoring rubric.
- Build pathways remain under discussion; planning leans toward AI-assisted prototyping. Do not present distinct tracks as finalized.

## 0. Preserve the creative work before changing the app

- [x] Create `archive/creative-animation` from the current prototype before replacing anything on `main`.
- [x] Verify that the branch contains the frame editor, drawing tools, animation code, images, and creative notes. Preserve the whole prototype together so future work can resume in context.
- [ ] Check for browser-stored or downloaded editor work and export it if needed. A Git branch only preserves files committed to it; it does not capture browser storage.
- [x] Preserve the local lockfile updates, supplied logo screenshot, and plan in archive checkpoint `856b233`. The source tree and reference assets match the original committed prototype.
- [x] Push the archive branch to origin and verify its remote hash: `856b233f8464143c657d47c703704055b515cec1`. The archived prototype also passes `npm run build`.
- [x] Merge the verified practical baseline from `chore/practical-site-baseline` into `main`. This baseline replaces the animation with a static holding page and removes prototype-only components, artwork, and dependencies. The full stakeholder hub remains P1.
- [x] Keep the archive pointer in `README.md` and recovery/export instructions in `docs/creative-archive.md`.

Browser data follow-up: the editor persists `yic-arm-animation-v1` in the original browser/origin. No prototype tab was exposed by the available browser connection, and no matching keyframe/animation export was found by filename in Downloads. Do not clear site data; see `docs/creative-archive.md` for exporting/restoring it. This checkbox stays open until that data is verified.

Repository snapshot at planning time (historical context):

- Current branch: `main`, commit `95f1f76` (`feat: add robotic arm animation editor`). Local `origin/main` points to `d77c0f8`; remote state has not been refreshed.
- The app currently mounts `BuildFrameScene` from `src/App.tsx`.
- Creative work lives in `src/components/`, `src/styles.css`, and `docs/`, including `docs/creative-world-prototype.md` and `docs/robot-arm-catch-plan.md`.
- Existing uncommitted changes: `package-lock.json` dependency changes and the untracked logo screenshot, `Screenshot 2026-10-28 at 2.26.24 AM.png` (the actual filename contains a narrow space before AM). Keep these intact while arranging the archive.
- Stack: Vite, React, TypeScript, GSAP. No production backend/auth/storage is established in the current app. Retain the existing frontend foundation unless a concrete requirement calls for a change.

Do not reset `main` to an old commit or rewrite history to achieve the cleanup. Preserve the prototype, then make a normal replacement change. Its history remains available; its editor and animation should no longer be the main site's experience.

## 1. First milestone: stakeholder-ready hub

The first deliverable is a working, presentable page. The complete judging system does not have to block this milestone.

- [x] Replace the cinematic entry point with a simple, responsive YIC home page.
- [x] Use the supplied logo from `src/assets/yic-logo.png`; the original screenshot remains the source reference. A clean logo can replace it when available.
- [x] Use black/white as the foundation, with dark green and yellow sparingly for emphasis. The logo may retain its own colors. Aim for a restrained tech feel, readable type, clear spacing, and straightforward controls.
- [x] Give visitors a short explanation of YIC and clear routes to team submissions, judge access, and projects.
- [x] Include confirmed event dates/region and a high-level four-day overview. Keep detailed itinerary and deadlines off the homepage. Do not invent venues, resource links, support contacts, or rubric details.
- [x] Handle unavailable features honestly: show a useful status message until they are ready. Avoid dead links or controls that imply a submission was saved when it was not.
- [x] Keep registration secondary; link to MachForm only if there is still a useful registration-related action.
- [ ] Check phone and desktop layouts, keyboard navigation, contrast, loading, and direct page links.

Verification so far: TypeScript/production build and whitespace checks pass. The local server responds successfully; the browser accessibility tree includes the new page content, and the preview console has no errors after adding the favicon. Fonts and logo are bundled locally. Full visual/interaction QA is still pending: the native browser connection repeatedly lost the rendered page and reported concurrent user changes, so desktop/mobile screenshots and navigation interactions could not be reliably completed.

Done when: stakeholders can open the page, understand the event hub, and find the relevant next step without needing the animation or an explanation of the interface. Any demo content is clearly identified.

Public copy direction: keep the current layout and colors, use plain conversational wording, discuss possible problem spaces without revealing the theme, retain the four-day overview, and leave operational detail in internal planning documents. The separate final showcase section is removed; the learning section is shortened to mentor support and time with peers.

## 2. Define the shared workflow and data

Participant/parent → existing MachForm registration → organizer assigns a team → team builds in Lovable or equivalent → team edits its submission until the deadline → presents → published project appears in the gallery.

Judge → signs in → sees assigned, unreviewed projects → opens a project → launches the live app and reviews slides → takes notes and scores against the rubric → submits feedback → continues to the next project.

Visitor → browses the gallery → opens a project → explores its live app, presentation, and approved supporting materials.

- [ ] Confirm how existing registrations become teams and who may edit each team's submission. Start with a controlled organizer import/assignment process; automatic MachForm sync is not required for the first release.
- [ ] Choose backend, sign-in, database, file storage, and hosting based on the workflow. Keep this decision small and avoid selecting a stack before checking existing organizational accounts.
- [ ] Define records for events, teams/memberships, submissions/files, judge assignments, rubric criteria, and reviews/scores.
- [ ] Give every submission a stable ID tied to its team and event. Store links/files once; judging and gallery pages read that same record.
- [ ] Define draft, submitted, locked, and published behavior. Keep judging access and public publication separate from team submission status.
- [ ] Establish permissions: teams edit their own work; judges access assigned work; organizers manage teams, deadlines, assignments, and publication; visitors see published fields only.
- [ ] Confirm what team names, participant names, files, and feedback may be public. Keep registration/contact data and private judging data out of public responses.

## 3. Team submission portal

- [ ] Provide a clear way for the correct participant/parent to access their assigned team.
- [ ] Let a team create and edit one submission: project title, description, solution/demo link where applicable, presentation upload, and optional supporting links/files. Support non-app outputs once accepted alternative artifact rules are confirmed.
- [ ] Show team and event context, submission status, required fields, and the deadline with timezone.
- [ ] Save changes to the existing submission without requiring a fresh form or duplicate record. Show success and failure clearly and protect against accidental duplicate saves.
- [ ] Validate required fields and links. Define allowed upload formats and size limits; handle upload failures and file replacement cleanly.
- [ ] Provide a preview and explicit submit/update action. Avoid adding autosave unless it solves a real need.
- [ ] Enforce the deadline on the server and show a readable locked state afterward. Define how organizers handle exceptional corrections.
- [ ] Give organizers a basic view of teams, missing/incomplete submissions, and submitted projects.

Done when: a team can submit, return later, edit before the deadline, and see the same saved result after signing in again. Another team cannot edit it, and edits after the deadline are rejected by the backend.

## 4. Judging portal

Replace paper sheets so feedback is legible and scores do not need manual tallying. Optimize for the time pressure of the event.

- [ ] Give each judge a sign-in and a queue of assigned projects with pending/completed status.
- [ ] Build one project review page with the description, live app link, slides, rubric, notes, scores, and feedback in easy reach.
- [ ] Open the app and slides reliably; do not depend on every external app supporting embedding.
- [ ] Confirm the rubric, score ranges, weights, required feedback, and completion rules before implementing totals.
- [ ] Distinguish private judge notes from feedback intended for teams.
- [ ] Save drafts so an interrupted review does not lose work. Make final submission and completion status explicit.
- [ ] Validate scores and calculate totals on the server. Prevent duplicate final reviews for the same judge/project.
- [ ] After submitting a review, make moving to the next unreviewed project obvious.
- [ ] Give organizers a basic assignment/progress view and score export. Define aggregation and tie handling before using results to rank teams.
- [ ] Provide a controlled way to release clean feedback to teams. Keep it private until organizers release it; automated email is optional.

Done when: a judge can complete the full review loop without paper or manual arithmetic, drafts survive reloads, organizers can inspect progress/results, and teams cannot see private notes or unreleased feedback.

## 5. Project gallery and event archive

- [ ] Publish only organizer-approved submissions, using the existing submission records.
- [ ] Create a browsable gallery with title, short description, team display name, and event.
- [ ] Give each project a stable, shareable page with its team, description, live app, presentation, and approved supporting links/files.
- [ ] Show useful empty and missing-file states; avoid requiring visitors to sign in to see public materials.
- [ ] Add appropriate page titles and sharing metadata for project links.
- [ ] Keep contact details, private notes, scores, and unreleased feedback outside the public gallery.
- [ ] Associate projects with their event so future YIC editions can be archived without rebuilding the site or duplicating submissions.
- [ ] Define publication timing and who can correct an archived project after the submission deadline.

Done when: a visitor can browse published work and share an individual project URL, and the page uses the same submission data judges reviewed.

## 6. Verify and launch

- [ ] Walk through one real team journey: access → save → upload → return/edit → submit → deadline lock.
- [ ] Walk through one real judge journey: assignment → app/slides → draft → scores → submit → next project.
- [ ] Walk through publication: organizer publishes → visitor opens gallery/project URL → public files load.
- [ ] Verify team/judge/visitor permissions on the backend, including direct API and file access.
- [ ] Test failed saves/uploads, expired sessions, empty queues, invalid URLs, and deadline behavior.
- [ ] Run typecheck/build and focused checks for permissions, deadline enforcement, and score calculations. Check the deployed version on phone and desktop.
- [ ] Confirm hosting, persistent storage, a basic backup/export path, and who handles event-day support.

## Inputs needed before the relevant phase

These do not block writing the plan or starting the hub layout. Resolve them before implementing behavior that depends on them.

- Actual submission deadline/timezone, support contact, resource URLs, and approved participant logistics. Event name, region, dates, and internal operational sequence are supplied. Challenge release timing remains to be confirmed; do not publish the theme or derive deadline rules from the earlier Day 3 planning note.
- Existing MachForm registration export/access, team assignments, and who manages them.
- Team/parent access model and organizer accounts.
- Judging rubric, judge assignments, aggregation/tie rules, and feedback release policy.
- Accepted presentation/file formats and upload limits.
- Public identity/consent requirements and gallery publication timing.
- Existing hosting/backend accounts and access needed to deploy.

## Later: deliberately parked

- Wall of love/testimonials.
- Cinematic sanctuary, robotic arm/book catch, frame editor, drawing tools, scene experiments, and additional animation residents. Resume from the archive branch.
- Expanded registration marketing, automatic MachForm sync, complex judge assignment automation, and broader Devpost-style features unless the event actually needs them.

Priority order: preserve work → stakeholder hub → shared data/access → team submissions → judging → gallery/archive. Keep the first implementation small, and complete each working flow before adding polish or optional features.
