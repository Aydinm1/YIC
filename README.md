# YIC creative animation archive

This branch, `archive/creative-animation`, preserves the cinematic sanctuary prototype, robotic arm animation/frame editor, sketch components, reference artwork, and creative notes before the practical YIC website replaces them on `main`.

## Run it again

Use a separate checkout so the archive does not replace the working website:

```sh
git fetch origin
git worktree add ../YIC-creative origin/archive/creative-animation
cd ../YIC-creative
npm ci
npm run dev -- --port 5173
```

The original prototype commit is `95f1f76`. This archive also preserves the local dependency lockfile updates, supplied logo screenshot, and the practical site's planning document. Generated `dist/`, `node_modules/`, and OS metadata are excluded; rebuild with `npm run build`.

## Editor data outside Git

`src/components/RobotArmCatchMoment.tsx` saves keyframes under the browser localStorage key `yic-arm-animation-v1`. The built-in poses are in `src/components/armAnimationModel.ts`.

Browser-saved poses belong to the original browser profile and exact origin (scheme, host, and port). Use the same origin to recover them. Do not clear site data. A separate checkout alone does not move browser storage.

Browser-only edits have **not** been exported or verified: the available browser connection did not expose a prototype tab. No matching keyframe/animation JSON or TypeScript export was found by filename in Downloads. The source has one localStorage persistence key; other transient editor state may disappear on reload.

If saved poses exist, open the editor in the original browser/origin, use its **TypeScript export** control, and save the constants into a file on this branch. For an exact storage backup, run this in that page's browser console, then save the copied text as `arm-keyframes.localStorage.json` and commit it on the archive branch:

```js
copy(localStorage.getItem('yic-arm-animation-v1'))
```

To restore that JSON on the intended prototype origin, run the following in its browser console, replacing the placeholder with the saved JSON object, then reload:

```js
localStorage.setItem('yic-arm-animation-v1', JSON.stringify(/* saved JSON object */))
```

The practical site's cleanup does not clear browser storage. Returning to the prototype on the original origin should load valid saved keyframes automatically.

## Where to resume

- `src/App.tsx` → `BuildFrameScene`: active scene.
- `src/components/RobotArmCatchMoment.tsx`: arm rig, timeline, pose controls, editor export.
- `src/components/armAnimationModel.ts`: default keyframes and sampling.
- `src/components/sketch/` and other scene components: earlier drawing/scene experiments.
- `docs/creative-world-prototype.md`: creative direction and scene notes.
- `docs/robot-arm-catch-plan.md`: catch poses, timing, and references.
- `docs/`: source/reference artwork.

Resume creative exploration on this branch or a new branch based on it. Keep it separate from the practical site's submission, judging, and gallery work unless deliberately integrating a finished feature.
