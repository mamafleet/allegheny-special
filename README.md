# Allegheny Special — Website

Phone-first website with a fixed, looping, muted-by-default video background.
You scroll through the pages (Home / About / Music / Shows / Contact) and the
video stays in place behind everything.

## How it works

- `index.html` — the pages/sections and the sound button
- `style.css` — phone-first layout; the video is `position: fixed` with
  `object-fit: cover`, so it never scrolls away
- `script.js` — the sound on/off toggle (browsers require autoplay video to
  start muted, so visitors tap the big Sound button to unmute)
- `assets/background.mp4` — the background video (478×850 portrait, ~50s, loops)

## To view it

Open `index.html` in a browser, or turn on GitHub Pages for this repo
(Settings → Pages → Deploy from branch `main`, folder `/ (root)`) and visit
the Pages URL.

## Editing

- Swap the video: replace `assets/background.mp4` (keep the same filename).
- Add a show: copy the example in the Shows section of `index.html`.
- Add your contact info: edit the Contact section of `index.html`.
