# BusinessOS Website

A mobile-first public marketing website starter built with React, TypeScript, Vite and CSS.

## Included
- BusinessOS public homepage
- Platform, features, AI products, Experience Center, pricing, about, FAQ and contact sections
- Responsive mobile navigation
- Illustrative dashboard and template previews
- GitHub Actions workflow for GitHub Pages

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## GitHub Pages
This project is configured for the repository name `digital-agency-business-os`.

1. Upload the project files to the root of that GitHub repository.
2. Push to the `main` branch.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Open the **Actions** tab and wait for the deployment workflow to finish.
6. Your site will be available at:
   `https://YOUR-GITHUB-USERNAME.github.io/digital-agency-business-os/`

If you use a different repository name, update the `base` value in `vite.config.ts` to `'/YOUR-REPOSITORY-NAME/'`.

## Important notes
- This is the public marketing website starter, not the complete BusinessOS application.
- Dashboard content is illustrative only. No authentication, database, payments, CRM records or AI APIs are connected.
- Pricing is informational/planned; no payment collection is implemented.
- Replace `hello@businessos.example` with your real contact email before publishing.
- The font stylesheet currently loads DM Sans and Manrope from Google Fonts. System fallbacks are included.
- Before merging into an existing project, back up the repository and compare files. Do not overwrite existing working application files blindly.
