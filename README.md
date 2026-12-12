# Deepali Singh — Creative Portfolio

## What's included
- A refreshed cinematic home hero featuring a kinetic glass-crystal sculpture with flowing metallic fins (the previous oversized orbit rings have been removed).
- The hero typography is repositioned and scaled responsively; the decorative trailing dot has been removed.
- Section 02 features the first 10 poster images with staggered bottom-to-top reveal animation.
- `View All Projects` opens `archive.html`, which contains all 57 supplied visual images.
- Section 03 uses dimensional expertise cards and animated icon plinths.
- Section 04 showcases Photoshop, Illustrator, Figma, Canva and CorelDRAW software marks in 3D-style tiles.
- Section 05 is a separate Digital Experiences area for the Flowset PDF and Figma prototype.
- Section 06 is the contact finale.
- Digital projects are intentionally kept out of the 57-poster Visual Archive.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite. The complete Visual Archive is at `/archive.html`.

## Add another poster
1. Put the image in `public/images/` (for example `project-58.jpeg`).
2. Open `src/project.js`.
3. Add an object to the `projects` array:
```js
{ n: '58', cat: 'visual', title: 'Project title', desc: 'Short description', img: '/images/project-58.jpeg' }
```
4. Save. It appears automatically in the complete archive. The homepage continues to show the first 10 image projects.

## Build
```bash
npm run build
npm run preview
```
Both `index.html` and `archive.html` are configured as production build entry points.


## Updated portfolio notes
- Preserved the existing Three.js kinetic crystal sculpture and its animation system.
- Added a stronger cinematic 3D visual treatment across the hero, expertise, tools, digital projects and contact sections.
- Added five Adobe Illustrator projects under `public/projects/`.
- Added a dedicated Digital & Application Projects gallery for CorelDRAW, Figma and Illustrator work.
- The second CorelDRAW banner card is a styled preview placeholder; replace it with the final exported banner image when the original artwork file is available.

## Run locally
```bash
npm install
npm run dev
```


## Latest visual polish
- Refined the home hero headline, supporting copy, and primary work CTA.
- Replaced the previous contact orb with a layered CSS 3D kinetic sculpture, metallic rings, faceted shards, glowing core, and ambient grid.
- Added responsive and reduced-motion fallbacks for the closing section.

Run locally:
1. `npm install`
2. `npm run dev`

Note: A production build was not run in this environment because the Vite package was not available in the local npm cache.


## Latest home-page stability update
- Fixed the hero intro so GSAP no longer overrides the hero content's layout positioning.
- Normalized refresh entry to the top of the home page when no hash anchor is present.
- Sized the Three.js renderer from the actual hero container and added a ResizeObserver for stable resizing.
- Kept the existing glass-and-metal sculpture concept while refining scale, movement, lighting backdrop and responsive placement.
- Refined the home typography, spacing, copy and champagne-on-midnight palette.
