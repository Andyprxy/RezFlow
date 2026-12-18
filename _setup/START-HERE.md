# RezFlow deployment guide

This ZIP is rooted at the web root. Serve it over HTTPS at rezflow.co.za with directory indexes enabled. For a local preview, run `python -m http.server 8000` from the extracted folder and open http://localhost:8000/. Public demos use sample data. Operational pages retain production URLs even in a local preview.

## Publishing

1. Back up the current web root and any hosting rules. Test on staging first. Keep both _setup folders private and exclude them from public hosting. If using GitHub Pages with Jekyll, keep underscore directory exclusions enabled. The setup exports are reference materials. Do not reimport workflows for this frontend update.
2. Preserve the CNAME, directory structure, case and trailing slash behaviour. Replace the old extensionless file adowa/admin/access before copying the new directory of that name. Its contents now live in access/index.html and access-v1.html. Keep the original admin, security and maintenance root routes for bookmarks.
3. Check authorization for staff routes and their workflows before deploying. The two operational residences share multiple original n8n URLs. Verify the backend authenticates each request and restricts it to the correct property. Folder separation and separate browser session keys cannot enforce this. Existing student sessions need a fresh sign-in. Never use live staff screens as public demos.
4. Confirm capacity and inspection counts in each admin/settings.js. The inherited fallback is 241 beds and 445 inspection rooms across East and West. Complete room inventories override the bed fallback. Review the V1 sample inventory and supplier fallbacks before operational use. CJ had no lease PDF in either archive. Its link opens an email request to CJ Students until the approved file is provided.
5. Deploy the remaining contents together, including public-assets/ops. Enable gzip or Brotli for HTML, CSS and JavaScript. Revalidate HTML and scripts on updates. Use HTTP range requests for video. Test the two student survey pages and staff access without sending duplicate responses. Roll back by restoring the previous web root if checks fail.

## Where to go

The homepage is /index.html. Public pages include /landlords/, /students/, /platform/, /how-we-work/, /residences/, /contact/ and /demo/. Enquiries use the visitor's email app. The demo room includes the original three videos and nine read-only interactive views.

| Folder | Existing integrations | Sample-only additions |
| --- | --- | --- |
| /adowa/ | Sign-in, signup, verification, portal, admin with nine modules, security, transport, maintenance and lease | Standalone visitor and housekeeping views |
| /cjstudents/ | Landing page, sign-in, signup, verification, portal, ten admin modules, access and housekeeping | Standalone security, maintenance and transport |
| /phumelela/ and /ekaya/ | Each original hub, students/ questionnaire, admin/ survey dashboard and assets | All new operations and account views |
| /tkc/ | V1 supplied a logo and links only | All views |

Each residence has a demo/ workspace and an admin/operations/ sample shortcut. Switch roles in the same browser tab to follow a repair. Reset demo restores sample records. The workspaces have no network data connection. New sample-only standalone role routes open the relevant view directly. They require separate authenticated backend integrations to go live.

Existing Phumelela and eKaya survey and dashboard paths stay in place. No survey configuration, storage key or workflow export was changed. Original operational notes and previous release documents are retained for reference. Older design descriptions, checksums and archive instructions refer to the prior release.

## Checks before packaging

Local Chromium checks covered public layouts at 320, 390, 960 and 1360 pixels, nine tour combinations, a student repair through completion for all five sample residences, and 37 module selections across three admin shells using simulated network responses. The original files under phumelela and ekaya matched their input bytes. All 72 distinct literal Automania endpoint paths found in the HTML and JavaScript inputs were retained. These checks do not verify live authorization, staff data, workflow responses, GPS, mail delivery or production submissions.
