# Approved YIC landing page — November 25, 2026

This is the approved local prototype: bulb entrance, question hero, possibilities wheel, day panels, looping project gallery and integrated dark closing signature.

```sh
npm ci
npm run dev
```

Open **http://127.0.0.1:5175/?hero=poster**. Use `?hero=poster&view=page` to bypass the entrance during review. Other study URLs remain available.

```sh
npm run build
node verify.mjs
node verify-possibilities.mjs
```

Builds write to this folder's `dist/`. No deployment or backend changes are included. Previous source checkpoints are in `../light-study-archive/`. Historical design notes follow; older notes describe superseded iterations.

---

# YIC — one continuous editorial composition

Local React/Vite prototype. No backend, hosting or original-checkout changes.

## Preview

Run `npm ci` and `npm run dev` (port 5175).

- `/`: approved automatic entrance, then the completed page.
- `/?composition=all`: comparison board for three static first-screen studies.
- `/?composition=1`, `2`, `3`: Monument, Round form and Counterspace. Each has the same question, smaller supplied bulb geometry, date/location and event-hub links. Dark studies adapt the green strokes to off-white for contrast; the white study retains green. No intro or animation runs on these routes. The live page and entrance remain unchanged.
- `/?view=page`: same page and completed navigation immediately, with no intro or visible review controls. Footer Start again can replay the entrance.
- `/?frame=dark`, `/?frame=lit`: preserved still studies.
- `/?study=cartoon`, `/?realistic`: preserved 3D studies.
- `/reference-board/index.html`: saved hero references.

## Composition

One semantic question heading forms a cohesive, full-width block with balanced natural wrapping. There are no stepped phrases or oversized final word. The CTA and linked date/location sit close below and share the left alignment. The practical paragraph introduces the hub alongside its heading. Completed YIC identity remains in navigation; the bulb is restored to 75% with an eight-unit downward baseline correction, and Y/C use the locally bundled DM Sans semibold, with shared green ink and optical spacing.

A continuous white canvas follows a shared 12-column desktop, six-column tablet and four-column mobile grid. The three native workspace disclosures form a ruled three-column band at 900px and above, stacking below that width. Exploration, large program day numbers, learning and footer continue the staggered grid. Existing public copy, links and partner marks are preserved. Only headings receive bounded parallax; reading text and controls remain stationary.

The persistent identity uses a shared 540×300 coordinate frame, with Y at x12, the bulb centered at x278 and C at x336. Assembly scales the bulb to 75% and shifts it down eight local units. Y and C use the locally bundled DM Sans semibold and share the bulb’s green ink. Rendering, uniform docking and filament-origin calculations use the same geometry.

## Entrance

The approved 3550ms sequence is unchanged: outline at 40ms over 800ms, body at 650ms over 300ms, filament at 850ms over 500ms, illumination at 1700ms over 500ms, reveal at 1700ms over 800ms, assembly/morph at 2000ms over 800ms, docking at 2300ms over 1050ms and headline at 2550ms over 1000ms.

Input dismisses the remainder from its visible frame over 160ms, without preventing input, moving the scroll position or changing document height. Deep links, restored scroll positions and reduced motion bypass the intro. Only explicit Start again returns to the top, focuses the home link and replays.

## Validation

`npm run build`, `npm run typecheck` and `node verify.mjs` check production output, types, unchanged timing, dismissal, replay, review-mode composition, identity bounds, baseline correction, filament origin, mask coverage, morph endpoints, one question heading, disclosures, anchors and public content.

Rendered review completed in the in-app browser at desktop, 1024px, 390px and 320px widths. Checked the refined headline, underline clearance, desktop exploration/program flow, mobile hub anchor, visible keyboard focus and Enter activation of a native workspace summary. No horizontal overflow was observed at 320px or 1024px. Touch-fling behavior and frame-by-frame entrance quality have not been reverified in this spacing pass. The 3550ms timeline is unchanged. The question study updates the assembled bulb geometry and corresponding filament origin.

The spacing refinement reduces section gaps, removes ornamental topic numbers and secondary gold emphasis, and adjusts secondary headings to avoid an extra desktop line break. The subsequent question study removes the hero underline and introduces lighter lettering and more deliberate phrase spacing. Reviewed the question and completed identity at desktop, 390px and 320px; no horizontal overflow at 320px.

## Saved versions

`yic-before-editorial-saved.zip` preserves the exact source before this composition revision. `yic-before-question-study-saved.zip` preserves the layout before the lighter question and revised identity. All earlier study archives remain available. `yic-light-lab-source.zip` contains the current complete source with a standalone dist build configuration.

The composition studies were inspected at 1440×900 and 390px; the white study was also checked for horizontal overflow at 320px. The comparison board uses actual browser captures from each study.

The cohesive question iteration was reviewed at 1440×900, 390×844 and 320×568. The question is intact without horizontal overflow at both mobile sizes. The workspace band enters the desktop first screen. Entrance timing remains unchanged; its choreography was not retimed or replaced. The previous source is retained in `yic-before-cohesive-question-saved.zip`. The giant-identity compositions remain isolated archived studies, not the live hero.

## Navigation wordmark fit

`/?mark=study` compares the previous mark with three close fits at enlarged and actual navigation size. The applied Closer fit uses DM Sans semibold, shared green ink, bulb center x278 and C x336 within the unchanged 540×300 frame. Bulb scale remains 75% and its downward correction remains eight units. The opening transform compensates for the new bulb centre so its close-up and reveal origin stay centred before assembly. The previous source is saved as `yic-before-mark-fit-saved.zip`. Desktop and 390px navigation appearances were inspected. Build and existing geometry/timeline/content checks pass.

## Smaller navigation fit

The corner mark is now 76px wide on desktop and 68px on mobile, approximately 21% smaller. Its home-link target remains 44px tall. The shared green and DM Sans semibold are retained. Y moves inward to x22 and C outward to x344 around the bulb at x278, within a 552×300 frame. This balances the visible spaces rather than grouping C more tightly with the bulb. Bulb scale and baseline correction remain unchanged. The opening close-up still starts centred. Checked desktop and 390px navigation rendering, home-slot dimensions and overflow; build, TypeScript and existing checks pass. Previous source: `yic-before-smaller-nav-mark-saved.zip`.

## Layered wordmark hero directions

`/?hero=all` compares three isolated hero directions; `/?hero=1`, `2`, `3` opens each at full size. All use the supplied layered wordmark image in navigation, a wide question, the existing CTA and date/location, and workspace links. Offset ink uses displaced gold lettering, Paper shift highlights our ideas, and An open question pairs italic lettering with the bulb-centre gold circle. The supplied image is cropped for navigation through CSS, not redrawn or edited. These routes do not alter the live page or intro. Actual desktop browser captures populate the board. Reviewed all three at 1440×900, variants 2/3 at 390px and variant 1 at 320px; no horizontal overflow was observed in the checked narrow layouts. Build, TypeScript, existing checks and hero content/link checks pass.

## Poster hero study

`/?hero=poster` opens one focused hero and its first scroll into a working hub preview. The main page and prior studies remain available. The question uses locally bundled Bricolage Grotesque with a large gold banner behind together. The new vector layered wordmark uses the same filled silhouettes for the green and gold Y/C, giving the gold C the same weight as its green counterpart. A small folded-paper edge appears on desktop. Native scrolling gently recedes the headline and changes the banner and fold angles; body text and controls remain stable. Reduced motion disables these transforms. There is no scroll interception, timed hold or animation-driven document resizing.

Reviewed at 1440×900, 390×844 and 320×568: question and banner fit without horizontal overflow. Checked scroll reversal, return-home anchor, event-hub CTA, keyboard activation and all three disclosure expansions. Existing checks now also render the poster and validate its heading, disclosures, unique IDs and local anchors. Production build and TypeScript pass. The font is Bricolage Grotesque by Mathieu Triay, distributed under the SIL Open Font License; see public/fonts/Bricolage-OFL.txt and https://github.com/ateliertriay/bricolage. The preceding source is saved as yic-before-poster-study-saved.zip.

## Poster entrance integration

`/?hero=poster` now runs the approved 3550ms entrance before revealing the poster hero. `/?hero=poster&view=page` opens the completed composition immediately. The same Bulb SVG remains mounted through tracing, light-up, path morph and docking into the layered vector wordmark. The letter-only layered SVG and the persistent bulb share the 660×340 viewBox geometry; final bulb position and scale exactly match the nested bulb in the static layered logo. The real header slot is measured on resize and font readiness. The question and CTA enter on the unchanged headline timeline.

Native scroll, wheel, touch and navigation keys dismiss the remainder over the existing 160ms blend. Direct hub anchors, restored positions and reduced motion bypass. Footer Start again resets to the top and returns focus to the home link. This is the only animation-related scroll position change. The poster scroll effects resume after entrance. Reduced motion disables the decorative transforms while preserving the fixed identity positioning.

Verified build and TypeScript; checks cover the shared timing, one persistent poster bulb, exact layered-logo docking and filament-origin endpoints at four viewport sizes, anchors, disclosures and replay-only scroll correction. Browser checks observed the dark tracing start and completed desktop/mobile landing, replay, early scroll settlement with unchanged document height, direct hub bypass, and exact mobile slot containment. Perceptual quality throughout every intermediate animation frame remains for user review. Pre-integration source: `yic-poster-before-entrance-saved.zip`.

## Quieter hero and synchronized arrival

The poster question now uses the exact docking progress for its entrance opacity and translation, finishing with the navigation identity at 3350ms rather than trailing it to 3550ms. The bulb trace, filament, dark hold and reveal timing are unchanged. The hero CTA and small date/location link are removed; navigation retains direct Event hub access and the skip link remains. The poster font and its settings are unchanged, pending a separate typography pass. The main prototype still retains the full date/program information. Desktop and 390px composition checked, no mobile overflow, zero hero links, and completed logo/headline progress agree. Build, TypeScript and content/geometry checks pass. The previous source is saved as yic-poster-before-simplifying-hero-saved.zip.


## Audience-focused page and gallery mockup
The poster route (?hero=poster) now leads with the public story, dates, topics and four expandable day descriptions. Participant access remains in navigation and opens the submissions disclosure; judge access lives in the footer. The Made at YIC section contains three clearly labeled project placeholders, with one featured position and two supporting positions. Replace these with real prior projects when available; no project claims or demo links have been invented. The accepted hero, font and 3550ms entrance are preserved. Use ?hero=poster&view=page for immediate review. Desktop 1440px and mobile 390px/320px layouts were inspected; anchors and native disclosures were checked. Production build, TypeScript and verification pass.


## Expressive middle revision
Replaces the neutral explanatory blocks with a gold introduction and six topic shapes, followed by four coloured sticky day surfaces with bounded scroll-linked title and number movement. The four native disclosures retain practical day descriptions. Redundant program filler removed. Hero, 3550ms entrance, participant access, gallery placeholders and footer preserved. Reduced motion removes sticky panels and decorative transforms. Desktop 1440px and mobile 390/320px inspected with no horizontal overflow; keyboard expansion and page scrolling checked. Previous source saved in yic-before-expressive-middle-saved.zip.


## Introduction redesign
Replaced the gold Four days / Make something block and oval topics with a cream, staggered AI tools / Your ideas composition, concise event context, linked dates and a plain typographic topic index. Day panels, gallery and entrance unchanged. Desktop and 390/320px inspected; no horizontal overflow. Build, TypeScript and verification pass. Prior version saved in yic-before-about-redesign-saved.zip.


## Connected editorial scroll and real projects
Current route: ?hero=poster; immediate review: ?hero=poster&view=page.
Hero now reads “What happens when we bring our ideas together?” Introduction: “Four days. What will you make of them?” with broad topic fields and public San Jose dates. Native day disclosures follow the welcome packet: Arrive & connect, Discover, Build, Pitch.
Four equally weighted gallery entries replace the numbered mockups: FloodGuard AI, GeoGuardian, Anchor, TreeBuddy. Preview images are actual prototype browser screenshots and the first-slide Anchor cover retrieved through Google Slides. Prototype and presentation destinations are the six supplied URLs. Captions describe concepts/prototypes, not verified impact. Images are locally optimized JPEGs; original captures remain alongside them.
Motion uses stable document-space geometry, passive scroll input and one RAF controller. Gold banner departure, cream introduction edge, first-day surface inset and gallery masks reverse with native scroll. No animation-driven scroll/height changes. Open day disclosures and visible keyboard focus disable sticky stacking. Mobile headings remain visible on arrival. Reduced-motion CSS and pure composition paths disable choreography.
Validation: production build (including TypeScript) and verify.mjs passed. Browser checked at 1440×900, 1280×600, 768×1024, 390×844 and 320×740; no horizontal overflow. Checked image loading, stable document height during scrolling, reversal, direct gallery anchor, skip link, participant/judge/day disclosures, replay and early-input dismissal. Browser error log empty. Physical touch-device testing and an OS reduced-motion visual pass remain pending; reduced-motion branches have automated/source validation.
Previous source: yic-before-connected-scroll-saved.zip. Original YIC checkout, backend, hosting and dependencies unchanged.


## Whole compositions and quieter content — current iteration
The poster route now moves complete opaque section surfaces using stationary document-flow wrappers. About, days and gallery enter from 12svh below while the preceding composition recedes by up to 12svh and scales to .92. A forest backing and fixed 12svh overlap expose the depth. Heading and image masks, independent banner departure and disclosure-dependent positioning are removed. Scroll remains native and reversible; direct anchors settle their destination and focused interactive controls freeze their surface while operated.

Four day descriptions are permanently visible; no day expansion controls remain. Sticky stacking is enabled only for panels that fit beneath navigation, and disabled on short viewports. Topic fields are Education, Health, Environment and Opportunity, labeled Areas to explore for assistive technology.

Gallery contains four equal preview/name primary links, plus presentation links only for GeoGuardian and TreeBuddy: six supplied destinations total. Focused crops use the authentic FloodGuard map, GeoGuardian chart, Anchor title and TreeBuddy sunflower. The footer is a compact ruled band with proportional partner marks, judge access and replay. The approved 3550ms entrance, persistent bulb, Bricolage and hero copy/banner remain unchanged.

Validation: production build including TypeScript and verify.mjs pass. Browser inspected at 1440×900, 1280×600, 768×1024, 390×844 and 320×640. Checked opaque full-surface handoffs, fast scroll and reversal, stable document height, unchanged day geometry after tapping, visible day descriptions, skip link, participant access, direct gallery entry, replay and early dismissal. No observed horizontal overflow or browser console errors. Direct-anchor focus edge case corrected. Physical touch-device testing and an OS reduced-motion visual pass remain pending; reduced-motion behavior has source/composition validation.

Prior source preserved in yic-before-whole-surfaces-saved.zip. Original checkout, dependencies, backend and hosting unchanged.


## Gold sweep and studio wall — current iteration
The first hero handoff expands the measured together banner into a fixed gold sheet across the first 40% of its scroll interval, then sweeps it upward through the remaining 60%. The hero travels without shrinking; the complete introduction is revealed beneath it. Navigation stays above the sheet. The later introduction/day movement remains distinct. Direct anchors and reduced motion bypass the sheet; scroll reversal uses the same pure geometry.

The gallery now uses two offset columns above 899px, with the right column 80px lower; one column below 900px. Both columns arrive fully visible with at most 4svh relative displacement. Authentic screenshot material is composed with each project's name and existing colours: FloodGuard map, GeoGuardian chart, Anchor title slide, TreeBuddy sunflower. Decorative repeated titles are hidden from assistive technology. Four primary links and two presentation links remain intact. No new images, claims, dependencies or deployment.

Validation: production build including TypeScript and verify.mjs pass. Added pure sweep coverage/endpoints and gallery settling tests. Browser inspected at 1440×900, 1280×600, 768×1024, 390×844 and 320×640. Checked full gold coverage, native reversal, stable height during scrolling, no horizontal overflow, settled project anchors and keyboard focus, participant disclosure, short-screen day flow, persistent bulb/replay and early dismissal. Browser error log empty. Physical touch-device testing and an OS reduced-motion visual pass remain pending; reduced-motion source/composition checks pass. Intro timing remains 3550ms.

Previous version: yic-before-gold-sweep-saved.zip. Original YIC checkout unchanged.


## Shared-scene composition studies — review stage
Routes: ?scene=all (comparison board), ?scene=question, ?scene=possibility and ?scene=day. These are static compositions for the agreed frame-review step, not integrated scroll choreography. The active poster page, bulb entrance, gallery and footer are preserved. The possibility frame places the smaller question, invitation and four existing day colours together. Narrow layouts use natural flow, with all four day tiles visible rather than clipped. The first-day endpoint keeps the visible description and outlined day number.

Production build including TypeScript and existing content/motion checks pass. Browser reviewed desktop, tablet, narrow mobile and short-screen layouts. A tablet date/paragraph collision was found and corrected using natural flow below desktop width. No horizontal overflow observed in inspected frames. Review-board navigation confirmed. Current source is saved in yic-light-lab-source.zip; prior version in yic-before-shared-scene-studies-saved.zip. Motion integration awaits review of these compositions as specified in the plan.


## Possibilities wheel — isolated feasibility study
Open ?study=possibilities. This separate route tests twelve candidate domains as large type along a partial wheel with its centre beyond the right edge. Candidate labels are exploratory vocabulary, not official event tracks or promised outcomes. The opening poster and its bulb entrance, gallery and earlier studies are unchanged.

A finite 360svh section uses ordinary sticky positioning and native document scroll. A pure exponential density curve reduces the scroll travel between later words; a continuous within-step curve gives each centre position more weight. There is no autoplay, input interception, delayed catch-up or scroll correction. One passive listener schedules one animation frame. All positions are recalculated from the current scroll position; reversal uses the same mapping. The first day follows in normal flow. Reduced motion replaces the wheel with a static accessible list of all themes; a skip link goes directly to the first day.

Build/TypeScript, existing verify.mjs and new verify-possibilities.mjs pass. New checks cover finite/reversible endpoints, increasing density, active-label geometry over desktop/mobile/short-screen sizes and absence of autoplay/input interception. Browser tested arrival, progression, fast pass, reversal, narrow layout, stable document height, accessible skip-link exit and no console errors. Physical touch and OS reduced-motion visual testing remain pending. This is a motion experiment, not the final integrated second beat. Prior source archive: yic-before-possibility-wheel-saved.zip.


## Clock-stop wheel refinement
The isolated possibilities study now lands on whole-word stops, with an 85ms CSS transform/opacity transition between positions. Scroll travel is 600px desktop / 480px narrow screens rather than 260svh. The existing acceleration curve keeps early words more spacious and later words quicker. Native document scrolling remains free, with no input interception or automatic scroll corrections. The root now has a valid top anchor. Browser verified a short keyboard movement settling on Health; no console errors observed. Build, TypeScript and both checks pass. Saved previous continuous wheel in yic-before-clock-wheel-saved.zip.

Clock-stop pacing correction: restored the original 360svh track after the fixed 600/480px range made medium gestures skip the sequence. Whole-word stops and 85ms movement remain. Browser check: a 722px gesture reached Health at 25% progress rather than the final theme. Build and wheel checks pass.

Fluid-wheel refinement: removed whole-word rounding and the 85ms transform transition after downward movement felt sticky. The wheel again follows continuous scroll progress directly; within-word weighting is reduced from .72 to .25, retaining a subtle centre emphasis. The longer 360svh range remains. Build and both check scripts pass. Browser confirmed no CSS transition delay. Prior version: yic-before-fluid-wheel-saved.zip.

Wheel endpoint refinement: Environment is now the first centred theme. Three decorative neighbouring entries extend before and after the finite sequence so neither arrival nor departure leaves an empty side of the wheel. All twelve distinct themes remain in the accessible list. Browser inspected populated arrival; build and endpoint/geometry checks pass.

Shorter possibilities sequence: ten distinct domains, ending at Agriculture. Removed Livelihoods and Disaster resilience; retained decorative neighbours at the finite endpoints. Track reduced from 360svh to 320svh. Build and wheel checks pass.

Fast-scroll rendering cleanup: replaced per-frame visibility toggles with continuous peripheral opacity, clamped out-of-arc angles to prevent wraparound, moved font-size writes to measurement frames, and bounded stage painting. Build and both test scripts pass, including opacity continuity near the former cutoff. Browser inspected arrival and confirmed no dynamic visibility switches; high-speed physical trackpad visual acceptance remains pending.

Wheel copy composition: added the approved “Build for something bigger.” as a stationary semantic heading on the left. On phones it sits above the wheel, whose reading position moves lower with a static upper-edge fade to avoid collisions. The accessible domain list retains its label; reduced motion keeps the heading visible above the static list. Build/TypeScript and wheel checks pass; browser checked desktop and 390/320px widths, one h1, no overflow and no console errors. Preview server restarted.

Wheel hierarchy refinement: heading now reads across two stronger lines, “Build for / something bigger.” Reduced desktop wheel type by roughly 18% and radius from .54w/.6h to .42w/.46h. The reading position is .84w, bringing the smaller wheel inward. Mobile heading uses two lines and a smaller wheel centred at .6h. Desktop and 390/320px inspected; no overflow; measured long-word separation from heading. Copy, theme order and pacing remain unchanged. Build and wheel checks pass. Previous source: yic-before-wheel-hierarchy-saved.zip.


## Integrated hero → possibilities — current poster iteration
Open ?hero=poster for the complete entrance; ?hero=poster&view=page bypasses the bulb timing for review. The saved isolated ?study=possibilities and ?scene=all routes remain available.

A single sticky opening carries the complete question and its gold banner out while the complete “Build for something bigger.” / Environment composition arrives. The old gold screen overlay is removed. The handoff consumes 85svh; only after arrival does the wheel consume its existing 220svh reading range, ending at Agriculture. The opening releases naturally into Four days, dates/location, the factual introduction and participant disclosure, then the original four coloured day panels and gallery. Desktop panes travel a full scene height; on phones their travel overlaps to avoid an empty midpoint. All motion derives from native scroll, without intercepted input, automatic scroll corrections or timed catch-up.

The wheel composition and label-rendering functions are shared between the isolated study and integrated page. The poster retains one passive listener and one RAF controller. Fonts/header/stage bounds are remeasured on resize and font readiness. The persistent bulb and approved 3550ms entrance are unchanged. Direct About/skip anchors land at the wheel's first state, Days lands below navigation, and replay returns focus to home. Reduced-motion CSS places the hero and visible heading/static theme list in normal flow.

Validation: production build including TypeScript, verify.mjs and verify-possibilities.mjs pass. New checks cover shared-stage endpoints, nonoverlapping wheel reading progress, phone overlap geometry, reversal and static reduced-motion values. Existing content checks confirm one question h1, both utility disclosures, all public anchors, four projects and six destinations. Browser inspected desktop 1280×720, tablet 768×1024, 390×844, 320×640 and short 1280×600; no horizontal overflow observed. Inspected midpoint, arrival, faster scroll into intermediate themes, reverse travel, stable document height, participant expansion, project image loading, direct Days anchor, skip link and replay. Completed entrance has one persistent bulb and no console errors. Physical touch and OS reduced-motion visual checks remain pending.

Previous source: yic-before-integrated-wheel-saved.zip. Original YIC checkout, dependencies, backend and hosting unchanged.


## Curved hero handoff and PaperDrops gallery spacing — latest iteration
The previous vertical handoff is replaced with a scroll-linked curved reveal originating from the wheel side. The question and gold banner enlarge slightly and travel up-left; the incoming wheel turns into place along its arc, with Environment centred at completion. The same 85svh handoff and 220svh reading range remain. Mobile uses a higher reveal origin so the heading arrives during the turn. No input interception, automatic scroll correction, new timers or document-height changes. One mounted bulb and the 3550ms entrance remain unchanged.

Gallery spacing follows the measured Featured Projects composition at https://tympanus.net/Demos/PaperDrops/: approximately 8.33vw outer margins and column gaps, alternating 1:.85 / .85:1 rows, square larger previews, 9:8 smaller previews and generous row separation. Existing artwork and six destinations retained. Mobile stacks all entries in source order. Removed the old independent column drift so rows retain their intended relationship.

Validation: production build/TypeScript and both verification scripts pass. Tests cover reversible curve geometry, radius coverage at all viewport corners, static reduced-motion state, no topic advancement during arrival and gallery row/link counts. Browser inspected desktop forward/reverse, 390px and 320px handoffs/gallery, tablet and short viewport direct anchors, stable height and no horizontal overflow; four project captures load and six destinations remain. Physical touch/trackpad feel and OS reduced-motion visual acceptance remain pending. Snapshot: yic-before-turn-and-gallery-saved.zip.


## Faster wheel tempo — latest refinement
The integrated poster's wheel reading range is now 110svh rather than 220svh. The approved curved arrival remains 85svh and Environment still centres before topic advancement begins. The opening is 295svh minus header height. The Four days composition overlaps by 28svh, entering during the final themes instead of waiting for the wheel to finish. All ten themes, reversible native scrolling, the bulb entrance and gallery remain unchanged; the isolated wheel study preserves the earlier tempo. Reduced motion removes the overlap and retains normal flow.

Build/TypeScript and both verification scripts pass. Checks cover shortened progress endpoints, unchanged arrival, reversible geometry, and reduced-motion overlap reset. Snapshot: yic-before-wheel-tempo-saved.zip.


## Direct wheel-to-days handoff
Removed the Four days heading, general YIC paragraph, date/location row and Team submissions block from between the wheel and day panels. The first day now follows the wheel directly using the existing overlap. Participant access still links from navigation to a compact footer disclosure containing only Access coming soon. Day headings are h2s. The gallery and entrance remain unchanged. Build/TypeScript and both verification scripts pass. Snapshot: yic-before-cutting-program-intro-saved.zip.


## Pitch matches the day stack
Removed Pitch-only extra bottom padding at all breakpoints. The gallery now shares the day stack's containing block, allowing it to slide over the pinned Pitch panel just as days 2–4 cover their predecessors. Standard panel dimensions, short-viewport and reduced-motion fallbacks remain shared. Desktop browser confirmed Pitch at 390px (Discover and Build also 390px), sticky top 84px while the gallery advances over it, and no horizontal overflow. Build/TypeScript and both checks pass. Snapshot: yic-before-pitch-stack-saved.zip.


## Down, then left — latest hero handoff
The first 30% of the existing 85svh handoff now follows ordinary vertical scroll at 1:1 distance, with no lateral movement, scale or wheel reveal. The remaining 70% performs the curved left turn. Arrival time, shortened 110svh theme range and subsequent day stack remain unchanged. Build/TypeScript and both verification scripts pass, including vertical-first behavior, continuity at the turn, reversal and unchanged endpoints. Desktop browser confirmed 144px scroll produces exactly 144px vertical travel and no sideways movement, followed by the curved turn. Snapshot: yic-before-down-then-left-saved.zip.


## Equal arrival-to-arrival pacing — latest
Both hero → wheel and wheel → first day now use 125svh of native scroll. The wheel's reading budget subtracts its natural departure travel, rather than adding a separate exit after the topic animation. The opening height is 278svh (two 125svh beats plus the existing 28svh day overlap), without subtracting the header a second time. The initial 25.5svh vertical run-in remains unchanged before the curved left turn. All domains remain reversible and available. Build/TypeScript and both verification scripts pass, including equal arrival budgets at all tested sizes. Desktop browser measured wheel arrival at 900px, then first day arrival at 1800px with the panel exactly below the 84px header. Snapshot: yic-before-even-beats-saved.zip.


## Reverted equal beats; six themes
Restored the pre-equal-distance hero movement, including the 85svh down-then-left handoff. Reduced the wheel to Environment, Education, Health, Food, Water and Energy. Its reading range is proportionally shorter at 66svh, with opening height 251svh minus header. The existing day overlap and Pitch/gallery stack remain. Build/TypeScript and both verification scripts pass.


## Wheel → Day 1 curved handoff
Added a reversible scroll-linked departure: the wheel's final rotation carries upward while its heading travels more slowly, and the first green day surface rises with a curved crest that flattens at navigation. The crest is an absolutely positioned decorative SVG, preserving readable panel contents, document height and the original day stack. The shared day backing is transparent so the curved edge is visible. Reduced motion and direct-anchor state settle immediately with no crest. No new input handling, timers, dependencies or scroll distance. Build/TypeScript and both verification scripts pass, including departure endpoints, reversal, finite geometry and static fallbacks. Desktop browser inspected initial/mid/reverse states and stable document height. Snapshot: yic-before-wheel-day-turn-saved.zip.


## Pitch → gallery takeover
The first two projects rise at different heights, slightly enlarged and tilted on desktop, before opening out into the existing PaperDrops-inspired spacing. Made at YIC rises from behind the project row as it settles. All elements remain rendered and opaque. The arrival follows native scroll and reverses; no new section height, holds or input interception. Mobile reduces scale, lateral motion and rotation to preserve single-column readability. Direct gallery access and reduced motion show the settled state; keyboard focus freezes the current composition while links are operated.

Build/TypeScript and both verification scripts pass, including takeover endpoints, reversal, mobile geometry and static fallback. Browser inspected desktop initial/middle/settled and reverse states, unchanged document height, correct direct gallery settlement and no horizontal overflow. Snapshot: yic-before-gallery-takeover-saved.zip.


## One clean project cover — FloodGuard trial
FloodGuard now uses the glacial-lake artwork already present in its actual prototype, edge to edge, upright, with the name only below. Removed the added poster title, coloured poster backing and permanently tilted dashboard crop for this entry only. The other three entries, gallery spacing and transition are unchanged for comparison. Source: https://akdnxipn2026.lovable.app/assets/hero-glacier-Cklr-YM6.jpg (downloaded original, no generated replacement). Build/TypeScript and both verification scripts pass. Desktop browser confirmed one visible project name, upright frame, correct image and no overflow. Snapshot: yic-before-single-preview-refinement-saved.zip.


## Actual captures in 4:3 frames — current gallery
Restored FloodGuard's original interface capture and removed the glacier asset from the active project. All four preview frames are now 4:3, upright, with names only below. FloodGuard and GeoGuardian use wider existing dashboard screenshots; Anchor retains its actual presentation-title crop and TreeBuddy uses its existing app screenshot. Removed added poster titles, permanent image rotations and square/9:8 overrides. Static source-image crops exclude navigation/badges on the two dashboards without animation or altering the original files. Gallery spacing, destinations and arrival motion remain unchanged. Build/TypeScript and both verification scripts pass. Browser confirmed all four captures load, every frame is 4:3, zero added title overlays, and no desktop overflow. Snapshot: yic-before-landscape-captures-saved.zip.


## Unified closing footer
Combined the closing line and access/replay controls into one copy group alongside the partner marks. Removed the repeated event name and internal full-width divider that made it read as two footer versions. Footer margins now align with the gallery; mobile stacks the same groups within one closing band. Participant and judge disclosures, replay and partner proportions remain. Build/TypeScript and both checks pass. Desktop browser confirmed one footer, no inner divider or overflow, and working participant disclosure. Snapshot: yic-before-unified-footer-saved.zip.


## Pitch curtain → stationary gallery
Replaced the floating first-row cards and moving gallery heading with a whole-surface handoff. The full gallery rests underneath Pitch; the green Pitch surface translates upward at native scroll speed until clear, then the gallery resumes normal document travel. A measured negative overlap and equal trailing space reuse Pitch's existing flow allocation, so no new scroll distance is added. Previews keep their upright 4:3 frames throughout. Native gallery anchors account for the overlap and arrive fully settled. Short screens and reduced motion use normal flow.

Build/TypeScript and both verification scripts pass. Tests cover matching Pitch/gallery movement, stationary gallery coordinates, reversible endpoints and static fallbacks. Desktop browser confirmed gallery stays at 84px while Pitch's edge lifts; direct entry lands at 84px. Mobile entry lands at 72px with no horizontal overflow. Snapshot: yic-before-gallery-curtain-saved.zip.


## MADE AT YIC — typographic portal
Replaced the curtain with a full-screen forest/gold typographic entrance. Native scrolling pushes into the opening of a custom geometric A; its true SVG-mask aperture reveals the single mounted gallery beneath and expands beyond every viewport corner. The remaining letters use the bundled Bricolage. Desktop uses two lines and mobile a stacked three-line composition. The gallery stays composed and upright; covered links are inert until the portal completes. Direct gallery access skips to the settled view. Reduced motion removes the portal and its travel. The new entrance consumes one visible scene of native scrolling, then releases; no artificial wait or scroll interception.

Build/TypeScript and both verification scripts pass. Tests cover exact endpoints, all-corner aperture coverage, reversible camera movement, stationary gallery geometry and static fallback across desktop, tablet, mobile and short dimensions. Browser inspected the desktop opening and midpoint, mobile three-line title and plunge, successful direct gallery access, stable document height and no horizontal overflow. One persistent bulb, six authentic project destinations and the unified footer remain. Snapshot: yic-before-typographic-portal-saved.zip.


## Monochrome portal and clearer top-of-gallery landing
Changed the portal to graphite #181818 with neutral-white #f7f7f7 typography, breaking the repeated green/gold sequence. The aperture now approaches the heading area rather than the viewport centre. The zoom clears at 82% of the same allocated native travel; the remaining 18% keeps the gallery top fixed to absorb ordinary continued scrolling. No extra scroll distance or input interception. Tightened gallery top padding and heading-to-row spacing so the heading and complete first desktop row fit on the arrival screen.

Build/TypeScript and both verification scripts pass, including all-corner mask coverage at the new upper origin and the landing interval. Desktop browser measured heading top 124px and both first entries ending above 669px within a 720px viewport. After the portal cleared, continued scrolling kept heading top at 124px through the landing interval. Snapshot: yic-before-monochrome-portal-landing-saved.zip.


## Gallery as a finite project space — latest trial
Replaced the typography portal with a spatial handoff. Pitch remains the same mounted day panel, then recedes, tilts and passes below the camera. The four actual interface/presentation captures occupy a black scene at different depths. Native scroll advances through the collection, while prior projects remain farther back; movement reverses naturally. Pointer movement adds a small shared perspective shift. No invented project artwork, duplicate project copies, visible ranking, new dependencies, loaders or scroll interception.

The scene uses a finite 300svh track (including its viewport), overlapping Pitch's existing flow height. Entry consumes 65svh, followed by 135svh through the four projects, then ordinary scrolling reveals the unified footer. Project focus brings that project forward for keyboard operation. Reduced motion renders the same four entries in a normal-flow static grid. The earlier bulb, hero/wheel choreography, day content, six destinations and simple access disclosures remain unchanged.

Validation: production build/TypeScript and both verification scripts pass. Model tests cover all four foreground positions, bounded depth with no near-plane crossing, persistent background projects, focus override, static fallback and reversible endpoints across desktop/tablet/mobile/short sizes. Browser inspected desktop arrival and Pitch mid-transition, mobile foreground and keyboard focus (including bringing GeoGuardian and Anchor forward), four project entries, six destinations, stable document height and no horizontal overflow. Physical touch and OS reduced-motion visual inspection remain pending. Snapshot: yic-before-spatial-gallery-saved.zip.


## Continuous repeat browsing
The four existing project planes now repeat on periodic depth paths. Previous/next controls and left/right keys step through the collection; horizontal wheel input and continued downward wheel input at the page bottom follow every pixel at the same 45svh-per-project rate as native gallery travel. Removed the gesture threshold, one-step latch, 180ms rearm gap and timed wheel stepping that made repeat browsing feel sticky. Arrow controls retain their short transition. The wheel listener remains passive; upward scrolling and footer access remain native.

Production build/TypeScript and content/composition checks pass. Tests cover periodic project geometry, tiny input response, split-gesture equivalence, large continuous travel and native upward exit. Browser checked the rendered gallery/footer and upward return. Automated scroll-at-bottom did not visibly exercise wheel continuation, so physical trackpad feel remains pending. Snapshot: yic-before-continuous-loop-saved.zip.


## Wide collection arrival
The void now opens on four fully visible, upright, opaque project previews in a staggered composition. A larger Made at YIC heading anchors the arrival. Project title sizes compensate for the wide-view scale. The next 30svh of existing travel brings the collection into the continuous project orbit; no extra page length or new input restrictions. Actual project captures, six destinations, loop controls, bulb entrance and prior sections remain intact.

Production build/TypeScript and both verification scripts pass. Added responsive wide-arrival bounds, distinct project positions, opacity and approach endpoint checks. Desktop browser reviewed wide arrival and the move into the orbit. Mobile geometry checked by model; rendered mobile/device inspection remains pending. Snapshot: yic-before-wide-gallery-saved.zip.


## Direct project arrival
Removed the wide collection prelude. Pitch now reveals the full-size FloodGuard foreground composition directly, with neighbouring projects in depth. Retained opaque project planes, larger gallery heading and continuous repeat browsing. No added travel. Wide study preserved in yic-wide-arrival-study-saved.zip. Production build, TypeScript and both verification scripts pass; desktop direct gallery arrival browser checked. Mobile rendered acceptance remains pending.


## Gallery closing signature
Moved the single closing footer inside the sticky black gallery scene. See you in December remains the closing signature at left, with access/replay beneath; supplied partner marks are smaller, bottom-aligned and rendered in pale monochrome at right. Mobile stacks the credits. There is no separate cream footer or exit link. At the document end the complete gallery remains on screen while passive downward wheel input continues cycling projects. Native upward scroll remains available. Project geometry reserves measured closing height and resizes when disclosures expand. Reduced motion keeps a normal-flow static gallery and closing area.

Build/TypeScript and both verification scripts pass. Browser inspected desktop document-end composition, judge disclosure expansion, mobile 390px layout and continued browsing without losing the closing signature. Physical touch-device interaction remains pending. Prior version: yic-before-gallery-signature-saved.zip.
