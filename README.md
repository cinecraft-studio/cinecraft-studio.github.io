# Cinecraft Studio website

A one-page site for Cinecraft Studio. Plain HTML, CSS and a little JavaScript. No build step and no libraries, so it works on GitHub Pages as it is.

Live at https://cinecraft-studio.github.io

## Brand

Colours come from the brand sheet and live at the top of `css/site.css`:

| Name | Hex | Used for |
|---|---|---|
| Jet Black | `#0F1115` | Page background |
| Deep Midnight Navy | `#0B1B3D` | Panels, timeline clips, the soft light behind the photo |
| Electric Blue | `#0066FF` | Buttons, the second clip |
| Cyan Accent | `#00D2FF` | Second line of big headings, icons, focus rings |
| Pure White | `#FFFFFF` | Headings and button text |

Logo files, cut from the brand sheet:

- `assets/brand/logo-lockup.png`: the logo with the wordmark, on a transparent background (for dark backgrounds).
- `assets/brand/icon.png`: the app icon. `favicon-64.png` is a small copy for the browser tab.

The portrait is `images/founder.jpg` with a smaller `founder.webp` copy. Replace both to change it.

`images/hero-suite.webp` (with a `.jpg` copy) is the edit-suite photo behind the opening, and again, mirrored and dimmed, behind "Send us the footage". The darkening over it is set in `css/opening.css` and `css/body.css`.

## Platforms and textures

- The "Cut for every platform" section shows the YouTube, Facebook, Instagram and TikTok logos from `assets/icons/`. They come from gilbarbara/logos (CC0); `assets/icons/icons-credits.json` lists the source of each. Instagram and TikTok use their light versions so they show on the dark page. The names and logos are trademarks of their owners, as the footer says.
- The faint line drawings behind the sections are in `assets/bg/`: grading wheels, a film strip, framing guides, timeline tracks, an audio waveform and a keyframe curve. Each section's strength is the `opacity` in the texture block at the end of `css/body.css`.

## Still to change

| What | Where |
|---|---|
| Email address | `index.html`: the contact link with `data-email`. The quote form reads the address from there. It is `hello@example.com` for now. |
| Sample frames | Each `<svg class="frame">` is a drawn picture. Swap it for `<img class="frame" src="images/shot.jpg" alt="Describe the frame">`. |
| Showreel | In "Selected work", replace the `<svg>` with `<video class="frame" controls preload="none" poster="images/poster.jpg" src="videos/reel.mp4"></video>`, or a YouTube or Vimeo embed. |
| Wording | Everything is in `index.html`. |

Add a price list only if you have real prices. The page has none on purpose.

## See it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Updating the live site

Upload changed files on github.com in the `cinecraft-studio.github.io` repository (**Add file, Upload files**, in the matching folder). Pages republishes within a minute or two.

## Files

```
index.html             the page
css/site.css           colours, type, components
css/opening.css        the opening section
css/body.css           layout of the sections below it
css/button.css         the blue button
js/main.js             before/after slider, quote form, timeline motion
assets/brand/          logo, app icon, favicon
assets/icons/          platform logos and their credits
assets/bg/             the faint section textures
images/                the portrait and the edit-suite photo
assets/                embedded fonts (Figtree, Anybody) and the menu script
```

## Credits

Fonts are Figtree and Anybody under the SIL Open Font License. The licence is in `assets/OFL.txt`. Keep it with `assets/font.css`.
