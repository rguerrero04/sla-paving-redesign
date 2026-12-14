# SLA Paving — Website Redesign

Independent redesign prototype for SLA Paving Inc. Built with plain HTML, CSS and JavaScript; no framework or build tools required.

## Project structure

```text
index.html          Page structure, navigation, contact details and quote form
css/styles.css      Colors, layout, components, dark mode and responsive styles
js/content.js       Services, projects, reviews, photo URLs and Instagram settings
js/main.js          Carousels, gallery, navigation, Instagram embeds and quote form
assets/sla-logo.webp Original transparent company logo
README.md           Editing and deployment guide
```

## Run locally

Open index.html in a browser, or run a local web server (for example, `python -m http.server 8000`) from the repository root and open http://localhost:8000.

## Make common edits

- **Colors and spacing:** edit theme variables at the top of css/styles.css.
- **Contact details:** edit the Contact section of index.html; each team member has a clickable email and direct phone number in the same Email row. Update the quote destination in js/main.js if needed.
- **Projects, services, reviews and gallery:** edit the documented arrays in js/content.js. Interim project favicons or initials should be replaced with approved client logos.
- **Instagram:** the official profile is https://www.instagram.com/slapaving/. Add public post or reel permalinks to the instagram.posts array in js/content.js; the site will load Instagram's official embed script. Until post URLs are supplied, the page shows separately labeled company gallery photos. A live automatically updating feed would require an authorized service or API.
- **Behavior:** see the numbered functions in js/main.js. Both carousels pause on hover and support keyboard and manual controls.
- **Logo:** replace assets/sla-logo.webp with an approved transparent image (update the image paths if the file name changes).

## Deployment

For GitHub Pages, select Settings → Pages → Deploy from a branch, main, / (root). Private repository hosting depends on the GitHub plan. Keep the redesign private until company approval.

## Notes

External images, favicons, map and Instagram embeds require an internet connection. The map uses CSS dark-mode styling. The quote form opens an email draft rather than submitting to a backend. This is a prototype and does not replace the official SLA Paving site. Company branding and imagery belong to their respective owners.
