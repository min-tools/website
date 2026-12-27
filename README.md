# Min Tools website

Static website for [min.tools](https://min.tools/), with a home page and pages for each app.

## Layout

| Path | Contents |
| --- | --- |
| `index.html`, `home.css` | The home page: apps, source code, privacy, and contributions. |
| `donate/` | Wallet addresses for direct donations, opened from the home page's Donate card and linked from each app's contribute page. Marked `noindex` and left out of the sitemap. |
| `langmin/`, `pastemin/`, `netmin/`, `keymin/`, `agemin/`, `passmin/`, `paletmin/` | Each app's landing page, icons, and `support/`, `privacy/`, `terms/`, and `contribute/` pages. Pastemin, Netmin, Keymin, Agemin, and Passmin have additional stylesheets and demo scripts; Paletmin has a stylesheet for its browser-window preview. |
| `landing.css`, `landing.js` | Shared landing-page styles, navigation, demos, and document dialogs. The app demo scripts use helpers exposed as `window.MinTools`. |
| `style.css` | Shared document styles for the support, privacy, terms, and contribute pages, with light and dark appearances. |
| `build_privacy.py` | Renders each app's `PRIVACY.md` into its privacy page. |
| `test_site.py` | Checks links and fragments, titles and canonical URLs, each app's pages and icons, the sitemap, and the generated privacy pages. |
| `test_landing.js` | Tests document dialogs and menu navigation with DOM stubs. |
| `test_browser.py` | Checks layouts, prices, footers, dialogs, demos, and keyboard navigation in Chromium. |
| `CNAME`, `robots.txt`, `sitemap.xml`, `.nojekyll` | GitHub Pages and search-engine files. |
| `brand/`, `logo-wide*.svg`, `favicon.*`, `apple-touch-icon.png`, `icon*.png`, `site.webmanifest` | Min Tools logos and site icons. |
| `fonts/` | Instrument Sans and Instrument Serif Italic as self-hosted WOFF2 files, with their license. |

Navigation and asset links use relative paths so the site can be previewed from disk or served over HTTP. The app previews use HTML and CSS and follow the system's light or dark appearance. Their shared colors are defined by the `--win-*` variables at the top of `landing.css`.

The apps link to these pages: `https://min.tools/<app>/`, `/<app>/support/`, `/<app>/privacy/`, `/<app>/terms/`, and `/<app>/contribute/`. Keep those paths stable.

## Privacy policies

Each app's `PRIVACY.md` is the source of truth. With the app checkouts beside this folder (`../langmin/langmin-macos`, `../pastemin/pastemin-macos`, `../netmin/netmin-macos`, `../keymin/keymin-macos`, `../agemin/agemin-macos`, `../passmin/passmin-macos`, `../paletmin/paletmin-chrome`), regenerate every privacy page with:

```bash
python3 build_privacy.py
```

Pass an app name to regenerate only its page. An optional second argument selects a different source file:

```bash
python3 build_privacy.py netmin ../netmin/netmin-macos/PRIVACY.md
```

Review the generated page before publishing.

Paletmin's page is rendered from the Chrome extension's policy. The Firefox add-on in `../paletmin/paletmin-firefox` keeps its own browser-specific policy; the site links to it from Paletmin's support page rather than rendering a second page.

## Fonts

Site text is set in Instrument Sans, loaded as one variable WOFF2 file, and the accented phrase in each hero heading in Instrument Serif Italic. Both are declared in `style.css`, so every page shares them, and each page preloads the files it uses. The drawn app windows, scenes, ledgers, and demo panes keep the system font so they look like real macOS and browser interfaces; `landing.css` resets them through the `--ui` variable. The fonts are licensed under the SIL Open Font License; see `fonts/LICENSES.md`.

## Icons and logo

The home page uses the Min Tools favicon. The root contains `favicon.ico` at 16, 32, and 48 pixels, a vector `favicon.svg`, and a 180-pixel `apple-touch-icon.png`. The web manifest references `icon-192.png` and the 512-pixel `icon.png`; `icon-128.png` is the smaller site icon.

Each app folder has its own 512-pixel `icon.png` and `icon-128.png` for app branding and social previews. These website copies are cropped and placed on a solid blue background; the app repositories' icons are unchanged. Paletmin's copies are drawn in the same style from the extension's star-and-A glyph, since the extension itself ships only small toolbar icons.

An app's pages use the app's own icon in the browser: `favicon.ico` at 16, 32, and 48 pixels, `icon-128.png` as the larger PNG icon, and an opaque 180-pixel `apple-touch-icon.png`, all made from its `icon.png` with ImageMagick:

```bash
magick app/icon.png -define icon:auto-resize=48,32,16 app/favicon.ico
magick app/icon.png -background "$(magick app/icon.png -alpha off -format '%[pixel:p{256,6}]' info:)" -flatten -alpha off -resize 180x180 app/apple-touch-icon.png
```

`brand/` contains the Min Tools icon, mark, and wide and square logos in SVG and PNG formats. The logos also have dark variants. The root icons are downscaled from `brand/mintools-icon-square.png`.

`logo-wide.svg` and `logo-wide-dark.svg` have transparent backgrounds and no metadata. The home-page header switches between them to suit its background. `logo-wide-white.svg` appears in the blue GitHub buttons.

## Preview and check

Open `index.html` for a disk preview, or run `python3 -m http.server` in this folder and visit `http://localhost:8000/`. Document dialogs use iframes in disk previews and fetch the pages over HTTP.

Run `python3 test_site.py` to check local links, fragments, page metadata, required app files, and site configuration. Privacy comparisons require the sibling app checkouts; missing policies are reported as skipped tests.

Run `node --test test_landing.js` to check document dialogs and interrupted menu scrolling. These tests use DOM stubs; check layout and browser interactions in the HTTP preview too.

For browser checks, use a disposable Debian VM with Chromium, `chromium-driver`, and `python3-selenium` installed. Run `python3 test_browser.py` from the copied website. The suite starts its own temporary HTTP server, checks phone and desktop widths in light and dark mode, and saves screenshots in the temporary directory printed at startup. It also checks document dialogs, failed requests, disk previews, keyboard tabs, and navigation without JavaScript.

## Publish

GitHub Pages serves this repository at `min.tools` (see `CNAME`). App support and bug reports go to the app repositories: [langmin-macos](https://github.com/min-tools/langmin-macos), [pastemin-macos](https://github.com/min-tools/pastemin-macos), [netmin-macos](https://github.com/min-tools/netmin-macos), [keymin-macos](https://github.com/min-tools/keymin-macos), [agemin-macos](https://github.com/min-tools/agemin-macos), [paletmin-chrome](https://github.com/min-tools/paletmin-chrome), and [paletmin-firefox](https://github.com/min-tools/paletmin-firefox).

Passmin is coming to the Mac App Store. Until its source repository is public, use [Min Tools issues](https://github.com/min-tools/.github/issues) for feedback. The passphrase preview cycles through fixed examples and never reads the clipboard.
