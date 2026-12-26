# BusinessOS Website

A redesigned public-facing BusinessOS website built with React, TypeScript and Vite.

## Source of truth
Product scope, feature descriptions and implementation boundaries are based on the [BusinessOS repository](https://github.com/gkbusiness/BusinessOS). The visual direction uses only the open-source [UI UX Pro Max Skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) and the BusinessOS design-system record generated from that skill.

## UI system
- Minimalism & Swiss Style with restrained Bento grouping.
- Trust navy, accessible blue, neutral slate and semantic status colours.
- Space Grotesk headings and DM Sans body/control typography.
- Horizontal desktop navigation and responsive mobile navigation.
- Keyboard focus, touch-friendly controls and reduced-motion support.

## Included
- BusinessOS platform overview and 15 connected modules.
- Searchable directory of 43 business categories.
- Local concept configurator with 6 visual systems, 5 layouts and 10 page architectures.
- 50-item website capability expansion library.
- 12 Special Features collections.
- 26 Experience Lab planning tools.
- AI experience overview, customer journey, trust/security notes, scope guidance and FAQs.
- Hindi/English switch for key navigation and hero content.

## Run locally
```bash
npm install
npm run dev
npm run build
```

## Deployment
Vite base path is configured for the `Site` repository (`/Site/`). Enable GitHub Pages with GitHub Actions and verify the deployed route.

## Product boundaries
- Design combinations are selectable concept directions, not individually completed production websites.
- Experience Lab tools are browser-side planning demonstrations, not live AI or connected integrations.
- Dashboard visuals are illustrative and do not represent live customer, revenue or operational data.
- Customer request tracking and workspace actions depend on a separately hosted BusinessOS API/database.
- The payment adapter in the source project remains disabled until hosted API and responsible merchant configuration are completed.
- Production gates include default-deny permissions, row-level security, cross-tenant tests, email verification, MFA, backup/restore, monitoring and independent security review.
