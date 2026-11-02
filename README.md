# Triform Wellness — Website Update

Plain HTML, CSS, and JavaScript. No React, npm, database, or build step.

## Preview on your computer

Open `index.html` in a browser, or use VS Code’s Live Server extension. To preview with Python, run `python -m http.server 8000` inside this folder and open `http://localhost:8000`.

## Update your existing GitHub website

1. Extract this ZIP.
2. Open your existing Triform Wellness repository in VS Code.
3. Copy the **contents** of the extracted `TriformWellness` folder into the repository root (where the current `index.html` is). Replace matching files. Do not place the outer folder inside your repository.
4. Review the changes in VS Code Source Control, commit them, and select **Sync Changes** / **Push**.
5. Keep the existing GitHub Pages branch, root-folder setting, and custom domain. `CNAME` is preserved as `www.triformwellness.com`. If you use a separate demo repository without that domain, remove `CNAME` from that separate repository first.
6. After GitHub Pages finishes deploying, reload the website on your iPhone. If the old design is cached, close the tab and reopen it.

If you prefer the terminal, from your existing repository after copying:

```sh
git add .
git commit -m "Refresh Triform Wellness and add Roman osteopathy booking"
git push
```

## What changed

- Refreshed landing section with readable headline, service links, booking, and existing photography.
- Compact branded header and desktop navigation, with bottom tabs on phones/tablets and iPhone safe-area padding. No burger menu or general Book tab; profiles stay on the homepage.
- Roman’s profile, using his supplied bio and his original high-resolution portrait. No filters, retouching, AI face generation, or extra credentials.
- Osteopathy between stretch therapy and personal training, both in cards and Explore Our Services.
- Service cards grow with their content; no nested card scrollbars.
- Jane booking for Roman’s osteopathy only, linked from Roman’s sections and Contact. The landing section leads to Explore Services.
- Jane osteopathy option and the existing integrated Calendly free consultation calendar on Contact. The original floating Calendly consultation badge code is preserved.
- Updated Triform Wellness Instagram link throughout.
- Subtle reveal and tab transitions, with reduced-motion support.
- Consistent navigation on the retained reviews and shop pages. Original merchandise product IDs and checkout remain intact.

## Booking destinations

Roman’s osteopathy: https://triformwellness.janeapp.com/#/discipline/2/treatment/2

Free consultation: https://calendly.com/triformwellness/30min

Instagram: https://www.instagram.com/triformwellness?srtk=MXJ3MGJoNDN0MXlwdw==

The supplied Jane URL selects a discipline and treatment. It does not contain a practitioner ID. It is used exactly as supplied. If Jane later provides a Roman-specific practitioner deep link, replace the Jane URL in `index.html`, `services.html`, and `contact.html`.

## Where to edit

- `index.html`: landing section, service highlights, all three team profiles.
- `services.html`: four service cards and accessible service tabs.
- `contact.html`: booking options, phone, email, and Instagram.
- `reviews.html` / `shop.html`: retained client review images and merchandise.
- `assets/css/site.css`: current shared design and responsive styles.
- `assets/js/site.js`: current menu, tabs, and reveal enhancements.
- `assets/images/roman.jpg`: the supplied original portrait, preserved byte-for-byte.
- `assets/fonts/FONT-LICENSE.txt`: license for the small self-hosted heading font.

Original image/video assets and legacy CSS/JS are retained for compatibility. Updated pages load only `site.css` and `site.js`, plus the Stripe checkout script on the shop page. The original Calendly floating badge remains on all pages, with the integrated calendar on Contact. Videos, remote font kits, and jQuery do not load on the main pages.

This is the public business website update. It adds no account/login or client portal behavior.
