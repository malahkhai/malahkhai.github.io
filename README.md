# Akinola Akintunde — Executive Portfolio

Static GitHub Pages website based on the supplied executive portfolio design, with four leadership pillars and documented Maxim and Flavie case studies.

## Edit and preview

- `index.html`: profile, career history, four pillars, brands, case studies and ventures.
- `script.js`: parallax, mobile navigation, venture filtering and executive briefs.
- `theme.css` and `tailwind.config.cjs`: inputs for the compiled `styles.css`.
- `assets/`: project previews and favicon.
- `portfolio.css`: shared site styles.

After changing either agent card in `index.html`, run `python3 build-agent-pages.py` to update the standalone `/maxim/` and `/flavie/` pages.

After changing utility classes in the HTML or JavaScript, rebuild the stylesheet:

```sh
npm exec --yes --package tailwindcss@3.4.17 -- tailwindcss -i theme.css -o styles.css --minify
```

Preview with `python3 -m http.server 8765`. GitHub Pages serves the static files directly. The original supplied HTML is preserved outside this repository.
