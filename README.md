# Triform Wellness — Flow preview

A React + Vite redesign of the Triform Wellness business website, with concise content, responsive layouts, and page transitions.

This is a separate design preview. The original GitHub repository and live website remain unchanged. Review the hosted preview before publishing this design to your own hosting.

## Run locally

Install the dependencies from the included lockfile:

```sh
npm ci
```

Start the development server:

```sh
npm run dev
```

Open the local URL printed in the terminal. Stop the server with **Ctrl+C**.

## Build and preview

Build the production website:

```sh
npm run build
```

The generated website is in `dist/`. To check that build locally:

```sh
npm run preview
```

Open the URL printed in the terminal.

## Project map

| Path | Contents |
| --- | --- |
| `src/main.jsx` | React pages, navigation, and interface components |
| `src/styles.css` | TFW colours, typography, responsive layouts, and transitions |
| `src/content.js` | Services, team information, client reviews, prices, and booking links |
| `src/ReviewShowcase.jsx` | Swipeable reviews carousel with keyboard controls |
| `src/review-showcase.css` | Reviews presentation and responsive styling |
| `public/` | Website images, fonts, and other static assets |
| `index.html` | Application entry page and website metadata |
| `package.json` | Development and build commands |
| `package-lock.json` | Locked dependency versions used by `npm ci` |
| `vercel.json` | Vercel hosting configuration, when included |

The full source package includes the assets and `package-lock.json`. It excludes `node_modules`; `npm ci` recreates that folder.

## Current preview updates

The home page uses the supplied gym photo. Reviews replaces People in the primary navigation; coach profiles remain accessible from the home page and footer. Reviews can be browsed using touch, keyboard, and on-screen controls.

## Online coaching packages

| Package | Price | Commitment |
| --- | --- | --- |
| Custom Programs | $100/month | 3 months |
| Complete Online Coaching | $200/month | 3 months |

Package features and prices are editable in `src/content.js`. Both plans use the existing consultation flow. Displaying these packages does not create coaching subscriptions or collect payments.

## Existing booking and checkout

- **Free consultation:** the original Calendly booking destination is preserved.
- **Osteopathy:** Roman's existing Jane booking destination is preserved.
- **Merchandise:** the existing public Stripe Buy Button configuration is preserved. Merchandise checkout uses the original Stripe buttons.

No environment variables are required for this website. The Stripe publishable key is intentionally public; no secret API key is included or required.

## Routes

The website uses hash routes such as `#/services/online`. Navigation happens within the React application. These routes support direct links and browser refresh on standalone static hosting because the server always receives the same application entry URL.

## Publish to Vercel after approval

No GitHub push is needed to review the hosted design preview.

After approving the design:

1. Create a new GitHub repository for the redesign and add the source files, including `package-lock.json` and `public/`. Keep `node_modules` out of the repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Select the **Vite** framework preset if Vercel does not detect it automatically.
4. Set the build command to `npm run build` and the output directory to `dist`.
5. Leave environment variables empty, then deploy.
6. Check the deployed pages, coaching packages, booking destinations, and merchandise links before making any custom-domain changes.

The original TFW repository and domain can stay as they are while the redesigned site is being reviewed.
