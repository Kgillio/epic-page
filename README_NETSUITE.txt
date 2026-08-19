ISG EPIC National Accounts - NetSuite-ready asset structure

Keep this folder structure intact:

ISG_EPIC_National_Accounts.html
site-assets/
  icons/
    icon-best-for.svg
    icon-what-it-provides.svg
    icon-member-benefit.svg
    icon-how-to-participate.svg
    icon-about-members.svg
    icon-check.svg
    icon-brochure.svg
    icon-supplier-partners.svg
    icon-enroll.svg
    icon-support.svg

The HTML now references the SVGs as external files, for example:
  <img src="site-assets/icons/icon-best-for.svg" alt="">

For NetSuite:
1. Upload the icons to the chosen File Cabinet site-assets/icons folder.
2. Keep the same relative paths if possible, or replace the src paths in the HTML with the final NetSuite asset URLs/paths.
3. Avoid renaming files after the page is wired up unless the HTML references are updated too.
4. Keep a source/license log for third-party assets.

The page's existing hero image remains embedded in the HTML for now; this package changes the page-specific icons to external SVG assets.

LATEST EPIC PAGE UPDATES
- Breadcrumb remains unchanged.
- Removed "ISG Program" above the EPIC National Accounts title.
- Learn More now smoothly scrolls to the About EPIC National Accounts heading with sticky-header offset.
- Program at a Glance cards lift and gain a subtle shadow on hover.
- How It Works uses a translucent ISG cyan background with dark-blue text/numbers.
- Bottom Ready to Start Saving / Questions tiles have been reduced to roughly half their previous height.

UPDATE - 2026-08-19
The page now has an internal 1.25x visual scale so Chrome at 100% browser zoom matches the previous 125% appearance. Responsive CSS breakpoints and the desktop/mobile header JavaScript threshold were adjusted to preserve the same layout behavior.
UPDATE: Desktop dropdown positioning now accounts for the page's 1.25 CSS zoom so each dropdown begins directly under the highlighted navigation tab.
