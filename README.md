# India Helping Hands — Seva Website (local demo)

A modern, bilingual (English / Hindi), fully responsive single-page site with GSAP animations,
background devotional music and a **fake (demo) payment gateway**. Built to run locally only.

## Run locally

Double-click `index.html`, or `start.bat` to serve it at `http://localhost:8000`.
Works offline except for the Google Fonts.

## Music

- Local copy: plays `assets/DDG_Aadesh_feat__Aditya_Gadhvi.mp3`, looped. The mp3 is in
  `.gitignore` (copyrighted song), so it is never uploaded to GitHub.
- Online copy (GitHub Pages): the mp3 is missing, so the same song plays from YouTube
  (`SETTINGS.youtubeId` = `KnKAT44jSLU`).
- It starts on load where the browser allows it. Most browsers block sound until the first
  click, so the preloader ends with an **"Enter with music"** button; any click/tap/key also
  starts it. The dock in the bottom-right corner plays/pauses it.

## Demo payment

Everything is simulated in the browser. No gateway is connected and nothing is charged.

| Method      | Test data                                                             |
|-------------|-----------------------------------------------------------------------|
| UPI         | any valid ID, e.g. `ram@okaxis` · `fail@upi` simulates a failure      |
| Card        | `4111 1111 1111 1111` success · `4000 0000 0000 0002` declined · any future expiry, any CVV · OTP `123456` |
| Net banking | pick any bank                                                         |

Successful demo donations are saved in `localStorage` and update the "Raised" bar and recent list.
Clear the browser's site data to reset. The demo QR code encodes plain text, not a UPI link.

## Files

- `index.html` — page structure (10 sections + checkout modal)
- `styles.css` — design system, layout, responsive breakpoints (1180 / 1020 / 720 / 400 px)
- `script.js` — GSAP animations, language toggle, music engine, demo checkout
- `vendor/` — GSAP 3.13 (core, ScrollTrigger, ScrollToPlugin) and the QR generator, stored locally
- `assets/` — supplied Girnar sadhu photographs and the song (mp3)
- `assets/demo/` — demo photos from Wikimedia Commons (cows, elders, langar, Girnar, diya)

## Before going live

Demo photos are from Wikimedia Commons; check each file's licence and add attribution, or replace
them with your own. Replace the demo checkout with a real, approved payment provider only after the
trust is registered.
