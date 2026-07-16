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

The app currently uses `docs/AI Image Upscaler (1).png` as the active background plate so we can judge the same composition with a sharper source image. The previous `docs/build.png` remains the original reference/source plate.

The visible implementation is background-driven again because this build image has the strongest environmental read. The image supplies the architecture, lighting, shelves, floor, plants, and overall mood. Code-owned animation layers will be added only for the specific parts we decide to animate.

Current animated scope:

- environmental presence only:
  - subtle pointer parallax;
  - skylight god rays;
  - slow dust motes;
  - initial frame settle and atmosphere fade.
- librarian arm:
  - book enters with velocity;
  - arm reaches from behind the pillar in an athletic catch;
  - motion is currently pose-first: rest, book keyframes, catch, absorb, return.

Prepared future anchors:

- drone;
- turntable.

The next creative decision should be whether the arm's rest and catch poses are correct before adding another resident.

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

- `BuildFrameScene`: active background-driven composition.
- `EnvironmentPlate`: upscaled `docs/AI Image Upscaler (1).png`, using `docs/build.png` as the original reference.
- `AtmosphereLayer`: subtle skylight bloom, haze, and bounce light over the plate.
- `DustLayer`: subtle particles drifting through skylight beams.
- `RobotArmCatchMoment`: pose-first transparent arm prototype using `docs/transparentArm.png`.
  - Full-arm layer first, not segmented slices, to avoid visible joint tearing.
  - Base is hidden behind the foreground pillar; no brown socket.
  - Detailed pose plan lives in `docs/robot-arm-catch-plan.md`.
- `ForegroundDoorFrame`: subtle edge/vignette depth aligned to the doorway.
- `MotionLayerSlots`: invisible positioning anchors for future drone and turntable overlays.

Older sketch and matte components may remain as scratch components, but they are not the active visual source of truth.

## Current Composition Notes

- Let the active build plate carry the world.
- Do not recreate architecture in CSS while this image is the active foundation.
- Add animated objects as separate layers only when their behavior is intentional.
- Preserve the existing camera, doorframe, column, skylight, library wall, balcony, plant, and floor relationships.
- Environmental motion should remain restrained; it should make the space feel inhabited, not like a camera pan effect.

## Residents And Infrastructure

### Plant-Care Drone

- Quiet, precise caretaker.
- Inspects greenery.
- Straightens one leaf.
- Backs away to admire the result.
- Closes or retracts its tool in a subtle "done" gesture.

### Librarian Arm

- Mounted to the left bookshelf with enough reach to catch falling books.
- A book enters with force, as if from a chute or shelf system.
- The arm does not chase it; it glides into the catch early.
- Shoulder, forearm, wrist, gripper, and book motion overlap.
- It catches the book without a jolt, turns it as if reading the title, then shelves it.
- After completion it flexes once or twice, then resets for the next book.
- Competent, vain, mischievous, and almost lazy in its mastery.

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
