# YIC Cinematic Prototype

## Current Reset

The previous static door/sanctuary direction is intentionally cleared.

The project is now a Vite React TypeScript prototype with GSAP. The working style is film-first: build one memorable detail, critique it, then add the next detail only after the first one has a reason to exist.

## Stack

- Vite
- React
- TypeScript
- GSAP
- CSS
- no Framer Motion
- no Three.js
- no React Three Fiber

## Working Rule

Do not build the whole world at once.

Each pass should focus on one specific cinematic beat:

- what the viewer sees first;
- what moves;
- why it moves;
- what emotion it creates;
- what question it leaves behind.

## Current Surface

The app currently uses `docs/build-static-clean.png` as the active static matte plate for the sanctuary.

`docs/build.png` remains the untouched concept reference.

The static matte keeps:

- doorway foreground and threshold depth;
- left bookshelf, column, and library mass;
- circular skylight set into the observatory dome;
- stacked balconies and corridors;
- right greenery zone;
- central commons and rear corridor.

The animated layers recreate the objects that need independent motion:

- drone patrol;
- robotic arm catching a book and waving;
- pottery wheel station;
- foreground leaves;
- skylight dust.

This pass treats the image as a concept matte painting, not a final render. Static environment detail stays painted; purposeful moving objects sit above it as separate layers.

The next creative decision should still be one concrete detail, not a full sanctuary decoration pass.

## Shot Rule

Design the shot, not the whole building.

The viewer should feel like they are standing 5-8 feet inside the doorway, not looking at an architectural diagram. The room should be partially hidden by foreground objects. At least 40% of the architecture can be occluded if that makes the frame feel more physical.

## Emotional Goal

A 15-year-old should feel:

> I want to spend time here. What could I make?

The world should feel established, playful, crafted, technologically advanced, and full of delightful everyday invention.

## World Rules

- Impossible technology is ordinary here.
- Preserve familiar muscle memory; change the mission.
- Objects have personality through timing and behavior, never faces.
- Technology feels crafted, not mass-produced.
- The sanctuary is a connected vertical commons, not a flat room or isolated exhibits.
- Sell the payoff of creation, not debugging, revisions, or unfinished work.

## Architecture

- Ground-floor entrance into a circular central commons.
- Giant heavy doors open outward toward the viewer.
- Left alcove: bookshelf, book chute, librarian arm.
- Right alcove: turntable pottery station.
- Central circulation area implies routes deeper into the building.
- Atrium rises vertically with balconies, corridors, and a large circular window or skylight.
- Greenery is primarily visible through and around the upper architecture, with limited controlled growth indoors.
- Warm stone, dark green, muted wood, crafted metal, soft daylight.

## Component Structure

- `BuildFrameScene`: source-of-truth cinematic frame.
- `StaticBackgroundPlate`: implemented inside `BuildFrameScene` as the imported `build-static-clean.png` image.
- `AtmosphereLayer`: subtle skylight bloom, haze, and bounce light over the plate.
- `DustParticles`: subtle skylight dust.
- `DroneAccent`: independent SVG drone layer.
- `RoboticArmMoment`: independent arm animation layer.
- `PotteryWheelStation`: independent table and rotating wheel layer.
- `ForegroundLeaves`: independent leaf sway layer.
- `ForegroundDoorFrame`: subtle edge/vignette depth aligned to the doorway.

The current visible frame is a hybrid matte: static background plus independent animated layers. The older CSS-built observatory components may remain as scratch components, but they are not the active visual source of truth.

## Current Composition Notes

- Match `build.png` before adding new inventions.
- Keep the shot cinematic, not diagrammatic.
- Preserve occlusion: doorframe, bookshelf, column, balconies, greenery, and pottery table should block parts of the room.
- The skylight, drone, left library, right pottery table, and rear corridor are the anchor regions.
- Greyscale or muted color is acceptable for now, but the frame should still feel like the reference.
- The baked-in reference drone, arm, pottery station, and humans should not remain in the static plate.
- The environment should feel alive because a few objects do meaningful work, not because everything moves.

## Residents And Infrastructure

### Plant-Care Drone

- Quiet, precise caretaker.
- Inspects greenery.
- Straightens one leaf.
- Backs away to admire the result.
- Closes or retracts its tool in a subtle "done" gesture.

### Librarian Arm

- Mounted to the left bookshelf with enough reach to catch falling books.
- A book falls from a chute above.
- It catches and shelves it in one fluid movement.
- It notices the visitor, gives a confident flex and small wave.
- Competent, vain, mischievous.

### Background

- Loom weaving fiber-optic or Arduino-style cables.
- DDR-controlled elevator parked on another level with slight hover and wobble.
- Pottery station using a turntable.
- These are discoveries, not main performances.

## Opening Choreography

- Closed doors.
- First meaningful scroll or enter action triggers the sequence.
- Doors open with weight.
- Camera crosses the threshold.
- Straight-ahead view establishes the central commons.
- Librarian arm performs.
- Drone crosses the frame and draws attention upward.
- Camera follows the drone into the atrium reveal.
- Background systems become visible.
- Scroll control returns to the visitor.

## Explicit Prohibitions

- No generic CSS robots made from rounded rectangles.
- No visual invention by Codex without an approved sketch or asset.
- No neon AI gradients.
- No white showroom.
- No steampunk.
- No faces or googly eyes.
- No random clutter.
- No redesigning the concept while implementing it.
