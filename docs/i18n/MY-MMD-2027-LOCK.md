# MY MMD 2027 Hard Lock

The reference release combines the collapsible MY MMD 2027 Home, the [18-state LIFF design review](https://mmd-liff-payment-all-pages-review.mmdspace.chatgpt.site/), and the existing Private Kenji conversation and portrait.

- LINE verifies the account and preserves the selected destination. Home derives Curated or Private from server entitlement, opens the existing AD and then shows MMD NOW or SĪGIL NOW. New Model is visible outside the collapsible menu.
- Use `assets/brand/mmd-2027-champagne-gold.svg` for MMD verification and Curated. Use the approved SĪGIL 2027 asset for Private screens. Preserve approved backgrounds and character assignments.
- Load `assets/i18n/pages/my-mmd-2027.js` before the existing dictionary binder. Use the `my_mmd_2027.*` namespace for UI copy. The supported locale IDs are `th`, `en` and `zh` (Simplified Chinese, render as `zh-Hans`). Language selection changes presentation only. Use stable action identifiers for Kenji choices across languages.
- Load `assets/css/my-mmd-2027-typography.css` after WORLD-06. Set `data-mmd-app="2027"` and the server-confirmed `data-mmd-world="public"` or `"sigil"` on the document root. Load canonical font assets through the host page.
- Source amounts, expiry, account status, profile visibility and payment state from existing services. Translate labels and state copy. Prices and sample accounts in the LIFF review are for design review. The dictionary does not translate service data or Kenji's free-form replies.

This lock records the design and copy assets. The Worker and Webflow consumer assets are `assets/i18n/pages/my-mmd-2027-ui.mjs` and `assets/i18n/pages/my-mmd-2027-ui-labels.mjs`. The local integration uses the presentation-only `mmd_ui_locale` preference for TH, EN and ZH across MMD member pages. The consumer updates UI labels without replaying form submissions. A published app build and authenticated acceptance are separate from this source lock.
