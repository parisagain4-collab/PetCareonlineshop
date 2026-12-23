# Pet Care Online Store

A static storefront for dog and cat supplies: raised bowls, carriers, toys, litter care, treats, and holiday apparel. Built with Vite, React, TypeScript, and Tailwind CSS. All 40 catalog photos ship in `public/products`.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The site is a client-side app with hash routing (`/#/shop`), so it works on static hosts without extra rewrite rules.

## Deploy

### Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Framework preset: Vite. Build command: `npm run build`. Output: `dist`.
3. Deploy. No environment variables are required.

### Netlify

1. Import this repository in [Netlify](https://app.netlify.com/start).
2. Build command: `npm run build`. Publish directory: `dist`.
3. Deploy. `netlify.toml` is already included.

### GitHub Pages

1. Run `npm run build`.
2. Publish the `dist` folder (GitHub Actions, `gh-pages`, or Pages from a branch).
3. Because routing uses hashes and asset paths are relative (`base: './'`), the built files can be served from a project site such as `https://<user>.github.io/PetCareonlineshop/`.

A GitHub Actions workflow in `.github/workflows/pages.yml` can publish `dist` after Pages is enabled for the repository.

## Store features

- Search, pet-type and category filters, sorting, quick view, and product galleries
- Slide-out cart with quantity controls, free-shipping progress at $50, and promo codes `PAWS10` (10%) and `HOLIDAY15` (15%)
- Checkout / order inquiry, contact, and newsletter forms send to `petcareonlinestore751@gmail.com` through FormSubmit, with a `mailto:` fallback if the request cannot be delivered

FormSubmit may ask the inbox owner to confirm the address the first time a form is submitted.
