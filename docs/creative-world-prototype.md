# Creative World Hackathon Prototype

## Current Focus

The goal of this pass is to make the footer feel like the actual bottom of the page, then make that bottom recede as the user tries to reach it.

Do not implement the reveal, droop, world transition, or separate page extension until this invariant is correct.

## Required Behavior

The landing page should behave like a normal full-screen website:

- first viewport shows brand, headline, copy, and CTA;
- footer is not visible on first load;
- scrolling reveals the real footer naturally;
- as the user approaches the footer, the page grows taller above it;
- the footer remains the final visible page content and the last child of the page;
- continued scroll must not visually pass the footer or expose anything beneath it;
- nothing appears beneath the footer.

## Visual Language

The page should remain editorial minimal:

- warm off-white surface;
- black/ink text;
- strong serif headline;
- one restrained action;
- real footer content;
- no floating page frame;
- no droop, band, extension, glow, portal, or dark underlayer.

## Implementation Notes

Use HTML/CSS/JS only.

For this pass:

- `.landing-page-plane` contains only nav, hero, and footer.
- `.world-stage` and CTA can remain in markup but must be hidden/inert.
- `script.js` should map browser scroll to `pageY` and a dynamic `--page-height`.
- The page height should grow in the same page surface, above the footer.
- The footer should approach the viewport but stay just out of reach once the growth behavior begins.

## Acceptance Criteria

- First viewport reads as a beautiful full-screen landing page.
- Footer is not visible initially.
- Footer content is real: `YIC`, `Apply`, `Projects`, `Contact`, `June 2026`.
- Footer begins to feel reachable as the user scrolls.
- Continued scroll makes the page grow and keeps the footer from being fully passed.
- No separate color band, shadow, or layer appears below the footer.
- No `.page-extension`, `.page-droop`, or droop-band behavior remains.
