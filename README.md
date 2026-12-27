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

## Selected work

- The 15 videos play from the public Google Drive folder "Nobin". Each card in `index.html` links to its file (`data-play` holds the Drive file id). With JavaScript on, a click opens the player on the page; without it, the link opens the video on Drive.
- The posters are in `images/work/` (`01.webp` to `15.webp`, in page order). They are Drive's own preview frames.
- The folder must stay shared as "Anyone with the link". If a file is moved, deleted or made private, its card stops playing.
- To swap a video: put the new Drive file id in that card's `href` and `data-play`, replace its poster, and change its title.

## Contact

The contact section shows two icons and no address or number. The Gmail icon opens Gmail's compose window with `mohammad.whop@gmail.com` in the To field. The WhatsApp icon opens a chat with `+880 1683 805398`.

Both live once in `index.html`: the Gmail link's `data-email` and the WhatsApp link with `data-whatsapp` (`https://wa.me/8801683805398`). The quote form reads them from there, so "Email this brief" opens Gmail and "Send on WhatsApp" opens WhatsApp, each with the brief filled in. To change the email, edit `data-email` and the `to=` in that link's `href`.

## About and before/after

- The About section ("Hi, I'm Raihan.") holds Raihan's own text and the portrait (`images/founder.*`). The whole page speaks as "I".
- "See what a grade changes" shows `images/grade/before-after.webp` as it was supplied: the left half is the camera image, the right half is graded. It has no drag handle, because the colours of the left half after grading are not in the picture. Send the raw frame and the graded frame as two separate full images to get the drag slider back. The slider styles and script are still in `css/site.css` and `js/main.js` (`[data-compare]`).
- The four platform screens use posters from `images/work/`.

## Pricing

- Every price lives in one file: `js/pricing-data.js` (US dollars, all starting prices). Change a number there and the home page and `pricing.html` both update. The "Popular services" lists look their prices up in the rate card, so each price is set once.
- The home page shows six popular one-off services in their own section ("Need a one-time edit?", `#pricing`, where the Pricing menu link goes) on a navy panel like the quote form's. Each service is a tile with its video shape (tall, wide or portrait) and its starting price; clicking a tile goes to the quote form with that kind of video picked. The six come from `homePopular` in `js/pricing-data.js`, where each one's `frame` (shape) and `type` (the form option it picks, word for word) are set. Then come the three monthly plans (`#plans`) with an "Explore all pricing" button and a custom-quote link.
- `pricing.html` opens like the home page (the edit-suite photo and the four reels; the reels are hidden on phones). Then come the plans, the 15 popular services in a navy panel, the full rate card (11 categories as tabs; each has its own address, for example `pricing.html#cat-youtube`), a pricing FAQ and a final quote button.
- The add-ons section was taken out on 2026-12-25. Its prices are still in `js/pricing-data.js`; to show them again, add `<ul class="rates" data-addons></ul>` to a page.
- "Choose Starter / Growth / Professional" opens the quote form with that plan picked in the new "Monthly plan" field. There is no checkout or payment on the site.
- The quote form also asks "What's your budget?"; the answer goes into the email and WhatsApp message as "Budget: ...".
- Desktop text sizes from Raihan's review (2026-12-25) sit in a block marked "Desktop sizes" at the end of `css/site.css`, `css/opening.css`, `css/body.css` and `css/pricing.css`. Phones keep the sizes above those blocks.
- The prices came from `video_editing_agency_pricing_brief.md`. That brief says they are suggested rates: check them against your editing time and fees before going live.

## Updating the live site

Stylesheet and script links end in `?v=20261227b`. GitHub Pages lets browsers keep those files for 10 minutes, so after changing any CSS or JS file, change that number in `index.html`, `pricing.html` and `404.html` (for example to the day's date). Visitors then get the new files straight away instead of a mix of old and new.

## Sharing and search

- `images/og.jpg` (1200×630) is the picture shown when the link is shared on WhatsApp, Facebook, LinkedIn or X. The tags are in the `<head>` of `index.html`.
- `sitemap.xml` and `robots.txt` help search engines. After the site has its own domain, add it in Google Search Console and submit the sitemap.
- `404.html` is shown for any address that does not exist.

## Still to come (needs Raihan's input)

| What | Why |
|---|---|
| Testimonials | 3 or more real quotes in each client's own words, with their real name (first name and last initial is fine) and their own photo or none, used with permission. The card styles are still in `css/body.css` (`.review`). |
| Social links | Instagram, YouTube, LinkedIn, Upwork or Fiverr profiles for the footer. |
| Own domain and email | For example `cinecraftstudio.com` and `hello@cinecraftstudio.com`. |
| Showreel and hover previews | Short silent clips cut from the work videos. Google Drive was blocking video downloads when this was built. |
| What was done on each video | One line per card: cut, captions, motion graphics, colour, sound. |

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
404.html               the page-not-found page
sitemap.xml, robots.txt  for search engines
css/site.css           colours, type, components
css/opening.css        the opening section
css/body.css           layout of the sections below it
css/button.css         the blue button
js/main.js             work player, quote form (with plan), timeline motion
js/pricing-data.js     every price on the site
js/pricing.js          builds the plan cards, price lists and rate card tabs
css/pricing.css        pricing styles
pricing.html           the full pricing page
assets/brand/          logo, app icon, favicon
assets/icons/          platform logos and their credits
assets/bg/             the faint section textures
images/                the portrait, the edit-suite photo, og.jpg (share preview)
images/grade/          the before/after picture
images/hero/           the four reel frames in the opening
images/work/           posters for the 15 videos
assets/icons/whatsapp.svg, gmail.svg  contact logos (gilbarbara/logos, CC0)
assets/                embedded fonts (Figtree, Anybody) and the menu script
```

## Credits

Fonts are Figtree and Anybody under the SIL Open Font License. The licence is in `assets/OFL.txt`. Keep it with `assets/font.css`.
