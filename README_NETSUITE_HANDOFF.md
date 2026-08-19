# ISG Header — NetSuite / SuiteCommerce Handoff

This package contains the approved ISG header front end with the supplied SVG icon set wired into the dropdown menus.

## Files
- `index.html` — local preview using separated assets.
- `components/header.html` — reusable header markup for the SuiteCommerce theme/template integration.
- `css/isg-header.css` — header styling only (does not include the EPIC page or footer CSS from the original working file).
- `js/isg-header.js` — hover/click dropdowns, Programs membership accordion, search panel, mobile navigation, and sticky-header behavior.
- `isg-logo.png` — extracted ISG logo used by the header, placed at the repo root for GitHub preview use.
- `*.svg` icon files — supplied SVG pack renamed to clear production-friendly filenames and placed at the repo root for GitHub preview use.
- `standalone/ISG_Header_Standalone_SVG_Icons.html` — one-file review version with CSS, JS, logo, and SVGs embedded.

## NetSuite / SuiteCommerce integration note
This is a front-end handoff package, not a one-click SuiteCommerce deployment bundle. A SuiteCommerce developer should place `components/header.html` into the site's header/theme template, move the CSS/JS/assets into the appropriate theme or extension folders, and update asset URLs to NetSuite's theme asset paths/helpers.

The current `href="#..."` links are placeholders and should be replaced with the final NetSuite/SuiteCommerce page URLs or CMS-managed links.

## Supplied SVG mapping
- For Members intro: `members-people.svg`
- Supplier Directory: `supplier-directory.svg`
- File Processing: `file-processing.svg`
- Member Resources: `member-resources.svg`
- Member Locator: `member-locator.svg`
- Accounting Center: `accounting-center.svg`
- My Account: `profile.svg`
- Programs intro: `programs-target.svg`
- Membership Types: `membership-types.svg`
- Category Programs: `category-programs.svg`
- EPIC National Accounts: `epic-national-accounts.svg`
- Marketing Programs: `marketing-programs.svg`
- Affinity Programs: `affinity-programs.svg`
- Direct Buy Resources: `direct-buy-resources.svg`
- Why ISG: `why-isg.svg`, `careers.svg`, `contact-us.svg`
- Events: `industry-week.svg`, `more-events.svg`
- For Suppliers: `members-people.svg`, `file-processing.svg`, `member-resources.svg`, `profile.svg`

The magnifying-glass Search icon remains CSS-drawn because the supplied SVG ZIP did not include a search/magnifying-glass asset. The existing header behavior and appearance are preserved.

## 100% browser zoom sizing update
This version is tuned so the header viewed at **100% browser zoom** has the same visual scale as the prior header viewed at **125% browser zoom**. The 1.25 scaling is scoped to `.site-header` (with an 80% pre-zoom width), so it does **not** enlarge the rest of the host NetSuite / SuiteCommerce page. CSS media-query thresholds and the JavaScript desktop/mobile threshold were adjusted by the same 1.25 factor, and dropdown positioning is zoom-aware.



## 100% browser zoom sizing
This version keeps the 125%-style visual sizing at 100% browser zoom while the header itself spans the full viewport width.
