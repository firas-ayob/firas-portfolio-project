# Firas portfolio

## Run it
1. Install Node.js 18+ from nodejs.org
2. In this folder:  `npm install`  then  `npm run build`
3. Open `portfolio.html` in your browser (needs internet for fonts and React).
   Rebuild after every edit.

## Where to edit
- `src/data.js`  ALL your content: name, email/phone/GitHub/LinkedIn (CONFIG),
  schools (EDU), projects (PROJECTS), courses (COURSES), skills (SKILLS), qualities (PRINCIPLES).
  Anything written like [YOUR_EMAIL] is a placeholder: replace the whole bracketed text.
- `src/pages.jsx`  page layouts and wording.
- `src/sims.jsx`   the four simulators in the Sandbox.
- `src/media.jsx`  photo and screenshot upload slots. Uploaded images are saved in the
  browser (localStorage), not in the built file. To ship fixed images, put them in a
  folder and show them with a normal <img> instead of <ImageSlot>.
- `src/input.css`  colours. Change `--accent` (light and dark blocks) for a different accent.

## Add a project
Copy one object in PROJECTS (data.js), change id, code, title, cat (web | mobile | security | ops),
summary, problem, stack, skills (keys from SKILLS), contribution, diagram. Set demo: null if no simulator.
Its screenshot slot is created automatically.
## Remove a project
Delete its object in PROJECTS, and delete its id from EDU[].projects, COURSES[].related
and PRINCIPLES[].evidence if it appears there.
