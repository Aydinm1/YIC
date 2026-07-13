# YIC Creative Sanctuary Prototype

## Current Focus

The prototype is now a bright creative sanctuary opening, with the next pass focused on intention and attention choreography.

The first section should feel like a visitor enters a colorful makerspace-playground that was already alive before they arrived. The main composition rule is: design a morning, not a room.

## Stack

Use the existing static stack:

- `index.html`
- `styles.css`
- `script.js`
- no framework
- no build step
- no animation library

## Experience Arc

1. Playful double doors fill the viewport.
2. A minimal cue invites entry.
3. The doors open quickly and confidently.
4. The camera pushes through the threshold.
5. A white creative sanctuary appears as one composed room with foreground, midground, and background.
6. The viewer follows three featured moments:
   - plant-care drone crosses first and straightens a bent leaf;
   - prosthetic arm flexes, pauses, then waves;
   - breakthrough books become the static evidence beat.
7. The scene settles toward a future empty workbench/CTA without making that the whole payoff.

## Visual Rules

- Bright, white, colorful, and active.
- Purposeful objects only; avoid generic decorative clutter.
- No dark cyberpunk, neon-purple AI gradients, sterile lab, luxury portfolio, or cute cartoon styling.
- Familiar objects should have changed missions.
- Use code-built placeholder objects until custom assets exist.
- The room should have one subject at a time.
- Background details should invite curiosity without competing.
- Evidence of work should cluster around the featured moments.

## Implementation Notes

Primary structure:

- `.door-intro`
- `.sanctuary-scene`
- `.foreground-threshold`
- `.background-habitat`
- `.maker-island`
- `.left-arm-station`
- `.drone-flight-path`
- `.book-focus`
- `.cubby-grid`
- `.prosthetic-arm-moment`
- `.plant-drone-moment`
- `.breakthrough-books`
- `.printer-station`
- `.future-workbench`

`script.js` owns the main timing variables:

- `--door-open`
- `--camera-push`
- `--sanctuary-reveal`
- `--arm-flex`
- `--arm-wave`
- `--drone-care`
- `--book-focus`
- `--settle`

## Placeholder Status

- Architecture, catwalks, cubbies, printer, drone, books, and arm are CSS-built placeholders.
- Future workbench is visible only as a direction marker.
- Background habitat is intentionally quieter than the three hero beats.
- No final event copy, schedule, FAQ, registration backend, or project gallery.

## Acceptance Criteria

- Door opening is the strongest first moment.
- The sanctuary reads as a physical room, not a dark abstract void.
- Paused at any moment, there is one clear subject.
- Objects feel like they are doing work, not floating for decoration.
- The drone, arm, and book moments are legible in sequence.
- The books imply someone found an answer and rushed back to build.
- Mobile uses a simplified but coherent composition.
- Reduced motion shows the opened sanctuary without intense movement.
