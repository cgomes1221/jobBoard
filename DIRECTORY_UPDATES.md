# Company Directory Updates

After the one-time upload of the updated `companies.html`, new `company-directory.js`, `vercel.json`, and `scripts/build-directory.cjs`, keep adding jobs to `jobs-imported.js` as usual. The next Vercel build will include new employers automatically.

- The directory reuses the existing local company logo when available. Otherwise the build looks for employer branding on the recruiting board or public company site. Generated images are included in the deployed output only. Do not upload `dist/`.
- Careers links are inferred from supported recruiting boards. If a company uses an unusual job link, add `careersUrl` to any of its job entries. The directory still lists the company and links to its roles when a separate careers link cannot be found.
- Optional job fields: `companyWebsite` to help find public icons, `companyIndustry` for the industry filter, and `logo` for a supplied local asset. You can also keep using `jobs-company-logos.js` for logo overrides.
- If a site blocks lookups or publishes no supported icon, initials are shown until a logo is supplied. A failed remote lookup does not fail the deployment.

To test the production build locally with Node 20 or later, run `node scripts/build-directory.cjs` from the standalone project. Open `dist/companies.html` to see the generated result.
