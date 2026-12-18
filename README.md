# Northcut Studio starter site

A one-page site for a video editing studio. Plain HTML, CSS and a little JavaScript. No build step, no libraries, no image files, so it works on GitHub Pages as it is.

All names, wording and pictures are samples. Replace them before you publish.

## Change these first

| What | Where |
|---|---|
| Studio name | `index.html`: search for `Northcut Studio` (menu, title, footer, and `data-studio` on the form) |
| Email address | `index.html`: the contact link with `data-email`. The quote form reads the address from there, so change it once. It is `hello@example.com` for now. |
| Sample frames | `index.html`: each `<svg class="frame">` is a drawn picture. Swap it for `<img class="frame" src="images/shot.jpg" alt="Describe the frame">`. |
| Showreel | In the "Selected work" section, replace the `<svg>` with `<video class="frame" controls preload="none" poster="images/poster.jpg" src="videos/reel.mp4"></video>`. For YouTube or Vimeo, use their embed `<iframe>` code. |
| Colours | `css/site.css`, the `:root` block at the top. `--mark` is the orange accent. |
| Wording | Everything is in `index.html`. Scope lists are plain `<li>` items. |

Add a price list only if you have real prices. The page has none on purpose.

## See it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Put it on GitHub Pages

1. On github.com click **New repository**. Name it `yourusername.github.io` and make it **Public**.
2. Upload everything in this folder, including the hidden `.nojekyll` file, or push it with git.
3. Open **Settings, Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute or two the site is at `https://yourusername.github.io`.

All links in the site are relative, so it also works from a project address such as `yourusername.github.io/my-site`.

## Files

```
index.html        the page
css/site.css      colours, type, components
css/opening.css   the opening section layout
css/body.css      layout of the sections below it
css/button.css    the orange button
js/main.js        before/after slider, quote form, timeline motion
assets/           embedded fonts (Figtree, Anybody) and the menu script
```

## Credits

Fonts are Figtree and Anybody under the SIL Open Font License. The licence is in `assets/OFL.txt`. Keep it with `assets/font.css`.
