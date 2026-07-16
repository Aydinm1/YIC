# Robot Arm Catch Plan

## Goal

Build the robotic arm moment around two clean poses before polishing the animation:

- a relaxed resting arm hidden behind the foreground pillar;
- an athletic one-handed catch inspired by `objcatch.webp`.

The arm should communicate relaxed mastery: it sees the book coming, extends with minimal wasted motion, catches it like the task is easy, and settles.

## References

- `robotarmpos.png`: rest pose and pillar relationship.
- `objcatch.webp`: athletic catch attitude, not literal anatomy.
- `transparentArm.png`: primary visible arm asset.
- `Robotic Arm.png`: non-transparent mechanical/proportion reference.

## Asset Decision

Use `transparentArm.png` as the visible arm for this pass. It has the long middle section needed for reach and avoids the broken segmented-slice artifacts from the previous rig.

Do not use the circular wall/base disk as visible architecture. The arm starts behind the pillar, so the pillar should hide the root.

## Poses

### Rest Pose

- Root is hidden behind the foreground pillar.
- Arm hangs diagonally down/right in a relaxed state.
- The sign can be partially covered, but the `Y` in `YIC` must remain readable.
- No book visible.

### Book Keyframe A

- Book emerges from the gap between the ceiling and left bookshelf.
- It is tilted and moving downward/right.
- It should feel thrown or dropped with velocity.

### Book Keyframe B

- Book is lower, rotating into the catch lane.
- Still uncaught.
- This should be the last readable pre-catch book frame.

### Catch Pose

- Arm extends upward/right like a one-handed football catch.
- Shoulder/root begins the motion.
- Claw meets the book in motion, not after waiting under it.
- Movement should feel minimal, athletic, and confident.

### Absorb Pose

- Book is caught.
- Arm gives a tiny settle/absorb motion.
- No bounce or cartoon impact.

## Timing

- `0.00s`: rest pose.
- `0.55s`: book keyframe A begins.
- `0.78s`: book keyframe B.
- `0.70s`: arm starts leaving rest.
- `1.08s`: catch.
- `1.20s`: absorb.
- `1.55s`: return begins.
- `2.20s`: back near rest.

## Implementation Notes

- First pass uses one full-arm image layer.
- Use named pose constants in `RobotArmCatchMoment`.
- Add `POSE_DEBUG` for freezing `rest`, `bookA`, `bookB`, `catch`, or `absorb`.
- Use a pillar occlusion layer to hide the root.
- Keep reduced motion on rest pose with the book hidden.

## Acceptance

- Base/root is hidden behind pillar.
- `Y` in `YIC` remains readable.
- Arm reach is long enough without fake segment stretching.
- Catch feels like an athletic one-handed reach.
- Book starts from the ceiling/bookshelf gap.
- No brown socket.
- No separated arm-piece artifacts.
