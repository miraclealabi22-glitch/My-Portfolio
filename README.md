# Alabi Miracle Portfolio

React + Vite portfolio using Tailwind CSS and GSAP/ScrollTrigger.

## Run locally

```sh
npm install
npm run dev
```

## Replaceable assets and project data

- The supplied, cropped portrait is used in the hero at `public/images/profile.jpg`. Replace it there when you want to use another photo.
- Add each approved project preview at the image path in `src/data/projects.js` (`shift-autos.webp`, `timson-pos.webp`, `retailflow.webp`). Current previews are designed placeholders.
- Add confirmed demo and repository URLs and update each project's description, stack, and status in `src/data/projects.js`.
- Update the `skills` array in `src/data/skills.js` to reflect the technologies Alabi wants to feature.

The four supplied references are preserved in `public/references/`. The brief also names `THEME-REF-01.webp`, `SKILLS-REF-01.webp`, `ABOUT-REF-01.webp`, `PROJECTS-REF-01.webp`, and `CONTACT-REF-01.webp`; those exact files were not supplied. The available hero/style, projects, and contact images informed the corresponding visual direction without being treated as those missing files.

GitHub profile data loads from the public GitHub REST API. The contribution history uses the public `ghchart.rshah.org` image endpoint. Both degrade to direct profile links when unavailable.
