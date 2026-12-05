ARCHIVED — Full Update Patch
Date: 2026-12-05

PURPOSE
This patch contains every file that differs between the supplied
archived-website-baseline.zip and archived-website-working.zip.

FILES INCLUDED
Modified:
- src/app/router.tsx
- src/features/contact/ContactPage.css
- src/features/contact/ContactPage.tsx
- src/features/services/ServicesPage.css
- src/features/services/ServicesPage.tsx

New:
- src/features/project/ProjectConfigurator.css
- src/features/project/ProjectConfigurator.tsx

WHAT THESE CHANGES ADD
- Services page content and service/package presentation.
- Project packages, package comparison and maintenance plan sections.
- Project configurator route at /start-project.
- Service/package/add-on selection flow.
- Project selection summary passed into the Contact page.
- Contact form prefilled with the project configuration and a suggested budget band.
- CTA spacing update in ServicesPage.css.

HOW TO APPLY
1. Make a backup of your current project folder.
2. Extract this ZIP into the root of your ARCHIVED project folder.
3. Allow the extracted src/ files to replace matching files.
4. Run: npm install
5. Run: npm run build
6. Test /services, /start-project and the Contact handoff.

IMPORTANT
- This is a source-code patch, not a complete project.
- It does not include node_modules, dist, .env files, credentials, or deployment settings.
- Keep your existing .env.local file; do not replace it.
- This patch was assembled by comparing the two ZIPs supplied in this conversation.
- No source-code build was run as part of generating this patch.
