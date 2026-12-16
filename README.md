# TU Berlin Field Robot: project website

Website documenting our rover for the Field Robot Event 2027, to be hosted with GitHub Pages.

Plain HTML, CSS and a little JavaScript. No build step, no dependencies.

## View it

Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Edit it

- Each page is one `.html` file in the root folder. Content is inside `<main>`.
- Navigation and footer are shared, in `assets/layout.js`. A new page needs one line in `PAGES` there.
- All styling is in `assets/style.css`.
- Put photos in `assets/img/`. Replace a `<div class="placeholder">` with the real content.
- Rules for coding agents are in `AGENTS.md`.

## Publish it

In the GitHub repository: Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.
Everything pushed to `main` is then public on the internet.

## Backlog

- [ ] Find a unique name (currently "TU Berlin Field Robot").
- [ ] **Impressum:** check whether the website needs an Impressum, and add it if so.
- [ ] **Chair's rules:** ask the chair how they see this website and whether there are rules to follow (TU Berlin name and logo, content, approval, Impressum).
- [ ] Team: agree with everyone on names, roles and photos, then fill in `team.html`.
- [ ] Add photos, videos and renderings.
- [ ] Sponsor section: how to support us, contact, logos.
- [ ] Code: once development is finished, set up a clean public repository and link it in `software.html`.
