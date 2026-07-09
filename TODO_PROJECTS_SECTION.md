# TODO - Projects section update (Video preview cards)

## Goal
Update ONLY the Projects section.

## Requirements applied
- Remove generated SVG preview system completely.
- Each project uses a real local video from `public/videos/`.
- Project type is:
  - title, description, tools[], video
- Replace the project card image with an HTML5 `<video>` preview.
- Video preview:
  - first frame shown
  - NOT autoplay, NOT loop
  - native controls
  - controls, playsInline, preload="metadata"
  - object-cover, rounded corners match
- Remove the "Watch Project" button completely.
- Keep all premium UI exactly the same otherwise (layout, card design, colors, typography, glassmorphism, hover animations, Framer Motion animations, responsive behavior, spacing).

## Steps
1. Update `Project` type (remove `image`, keep `video`).
2. Replace `projects` data so each `video` points to `/videos/projectX.mp4`.
3. Remove the modal/overlay video preview system (generated SVG + any overlay) and all related state/handlers.
4. In each project card, replace the `<img ... />` with the HTML5 `<video ...>` element using:
   - controls
   - preload="metadata"
   - playsInline
   - className="aspect-[1.18/1] w-full object-cover rounded-[1.55rem]"
5. Remove the "Watch Project" button from each card.
6. Ensure hover animations remain exactly the same by keeping the same wrapper structure and existing gradient overlays.
7. Run `npm run build` or `npm run typecheck` to confirm TypeScript success.

