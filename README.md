# kanjipop-website

Website for the KanjiPop app: https://poplanguage-studio.github.io/kanjipop-website/

Plain HTML, CSS and a small script. There is nothing to install or build.

## Preview

In this folder, run `python -m http.server 8417`, then open http://127.0.0.1:8417

## Publishing

GitHub Pages serves the `main` branch from the root folder. Push to `main` and the site updates in a minute or two.

Moving to another address? Replace `https://poplanguage-studio.github.io/kanjipop-website` in every `index.html`, `sitemap.xml` and `robots.txt`, and the two `/kanjipop-website/` paths in `404.html`.

## After publishing

- Add the site to Google Search Console and Bing Webmaster Tools, and submit `sitemap.xml` in both.
- Set the site as your website in Play Console. You can also use `/privacy/` as the privacy policy address.

## When the app changes

- **Version:** `softwareVersion` and `dateModified` in `index.html`, the table caption in `index.html` and `jlpt/index.html`, and the latest version in `about/index.html` (move the old one under "Older versions").
- **Kanji, word or grammar counts:** search all files for the old number.
- **Fonts:** the font files contain only the kanji used on the site. New kanji will show in a fallback font until the fonts are made again.
- **Ratings:** add them only once there are real ones on Google Play.
