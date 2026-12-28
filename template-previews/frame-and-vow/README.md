# Frame & Vow — Wedding & Portrait Photography Studio Website Template

A static, one-page website template for wedding photographers, portrait studios, and film studios. Open `index.html` in a browser, or host the folder on any static host. No build step is required.

## What's included

- `index.html` — page structure, copy, image URLs, and form markup
- `styles.css` — layout, responsive rules, and CSS variables for color and type
- `app.js` — filters, gallery or menu interactions, drawers, FAQ, and form confirmation
- `README.md` — this quick-start guide
- `LICENSE.txt` — Single-Site and Agency / Extended license terms

Interactive features included:

- Hero with portfolio and date-inquiry calls to action
- Filterable portfolio gallery with lightbox
- Same-day-edit film cards that open the matching gallery still
- Wedding and portrait package cards with PHP rates
- Package estimator with travel and add-on totals
- Date-inquiry form with validation and on-page confirmation
- Studio section with consultation and travel notes
- FAQ accordion
- Mobile navigation drawer

## Edit text and placeholders

1. Open `index.html` in any editor.
2. Replace the visible brand name **Frame & Vow** with your business name.
3. Search for square-bracket placeholders and swap in real details:
- [Business Name], [City], [Region], [Destination], [Country]
- [Street Address, City], [Phone], hello@example.com, [Year]
4. Update rates, hours, package names, and FAQ answers in the same file.
5. Keep `styles.css` and `app.js` linked with relative paths (`styles.css`, `app.js`) so the folder works as a download and on GitHub Pages.
6. If you rename the travel radio values `[City]`, `[Region]`, or `Destination`, update the matching keys in `TRAVEL_RATES` in `app.js`, the default checked value, and the reset logic.

## Swap images

Photography is hotlinked from Unsplash. Each `<img>` tag uses a full `https://images.unsplash.com/...` URL.

1. Replace those URLs with your own image files or hosted URLs.
2. If you add a local `images/` folder, use relative paths such as `images/hero.jpg`.
3. Update matching `alt` text so it describes the new photograph.
4. Gallery scripts in `app.js` read image URLs from the portfolio buttons. Update those `<img>` tags when you change gallery photos. Film cards open gallery items by `data-gallery-index`.

**Unsplash License:** placeholder photos are free to use under the [Unsplash License](https://unsplash.com/license). They are included so the template looks complete out of the box. For a production site, replace them with photographs you own or have licensed.

## Customize colors and fonts

Open `styles.css` and edit the `:root` variables at the top of the file.

Key color variables: `--cream, --ink, --bronze, --taupe, --white`

Font stacks: `Cormorant Garamond and Plus Jakarta Sans`

To change type:

1. Update the Google Fonts `<link>` in `index.html`.
2. Point `--serif` and `--sans` in `styles.css` at the new family names.

## Wire up the inquiry form

The form (`#inquiry-form`) currently validates fields and shows an instant on-page confirmation. It does not send email until you connect a form service.

**Formspree**

1. Create a form at [https://formspree.io](https://formspree.io) and copy the form endpoint.
2. In `index.html`, set the form `action` to that endpoint and `method="post"`.
3. In `app.js`, remove or relax the `event.preventDefault()` call on submit after you confirm the hosted form works, or post with `fetch()` and keep the on-page confirmation.

**Netlify Forms**

1. Deploy the folder to Netlify.
2. Add `netlify` (or `data-netlify="true"`) to the `<form>` tag, plus a hidden `form-name` input.
3. Keep the existing field `name` attributes so Netlify can collect the values.

**Custom endpoint**

Point the form at your own HTTPS endpoint, or send the field values with `fetch()` from `app.js` after validation succeeds. Keep the on-page confirmation if you want visitors to see an immediate receipt.

## Deploy in minutes

No build step is required. Upload `index.html`, `styles.css`, and `app.js` (plus this README and LICENSE if you want them in the repo).

**GitHub Pages**

1. Push this folder to a GitHub repository.
2. In the repository settings, enable Pages from the `main` branch root, or from `/docs`.
3. If the files live in a subfolder, the site URL will include that folder name.

**Netlify**

1. Drag the template folder onto [https://app.netlify.com/drop](https://app.netlify.com/drop), or connect the Git repository.
2. Leave the build command empty and set the publish directory to this folder.

**Vercel**

1. Import the repository in Vercel.
2. Set the framework preset to Other.
3. Leave the build command empty and set the output directory to this folder.

After deploy, open the live URL on desktop and mobile, submit the form, and confirm the on-page receipt still appears.

## License

See `LICENSE.txt`. Single-Site License covers one personal or commercial website. Agency / Extended License covers unlimited client and personal websites. Do not resell or redistribute the source files.
