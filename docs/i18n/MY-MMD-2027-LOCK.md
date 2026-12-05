# MY MMD 2027 Hard Lock

## Owner amendment — 3 December 2026

Per supersedes the visual skin locked by PR #61 (merge `f14e6f17`) with **Next LV + the approved 2027 logos**. This unlock applies only to layout, page artwork, Home composition, cards and background colours. The historical visual references below no longer override this amendment.

- Source: `MMD-Prive/my-mmd-member-profile`, `public/my-mmd-next-lv/`; logo candidate PR #54, `claude/next-lv-2027-logos`, commit `5d601a69d93386e948b4030f299d1f0fe0c900a3`. A draft PR is a candidate, not proof of deployment.
- Curated header: `brand/mmd-2027.webp`; SĪGIL header: `brand/sigil-2027.webp`. Curated loading on a light background uses `brand/mmd-2027-gold-black.webp`, from the approved 4 November Final-Logo transparent-gold-black asset.
- Curated Home: four companions, “MMD NOW · ทุกวัน มีเรื่องดี ๆ ให้พบกัน”. SĪGIL Home: Kenji, “SĪGIL NOW · เวลาของคุณ ให้ผมดูแล”.
- **Hero lock (owner, 5 December 2026):** the SĪGIL Home hero image is Kenji — `public/my-mmd-next-lv/lv15/sigil/kenji-sigil-home-desktop-v1.webp` (16:9, used at every width; my-mmd-member-profile PR #60). The underground-door art (`cinema/sigil-underground-door.webp`) must not be used as the SĪGIL Home hero; it stays only on SĪGIL entry, the membership teaser and credits. The Curated Home hero stays the four companions (HITO, HIRO, HIMA, HIEI; `approved-ae-20261119/A02-*`). Changing either hero needs a new explicit owner decision.
- **The first LINE Verify page is excluded:** preserve its existing appearance and copy. **Preserve the existing AD unchanged.** Do not substitute the Next LV preview intro for the existing AD or add a second intro after it.
- Keep the journey: LINE verification → server entitlement → existing AD → Home selected by the server. A URL, theme, preview control or stored presentation preference cannot grant or change membership.
- Preserve TH / EN / ZH, the `my_mmd_2027.*` namespace, dictionary consumers and CI typography. Only a later explicit owner decision may retire them.
- Membership, Points, expiry and payment status come from the existing authoritative services. Missing or unverified values render “กำลังตรวจ” / “ยังไม่พร้อม” (or the corresponding locale); never substitute design fixtures or invented zero balances.
- SĪGIL page copy must not contain “MMD”, “ทีมงาน” or “เปอร์”; Kenji refers to himself as “ผม”. This does not rename internal API paths, dictionary namespaces or identifiers. The unchanged first Verify page and AD remain explicit exceptions to skin changes.
- Work through branches and PRs; runtime acceptance is staging-only. No merge, production deploy, Webflow publish or GitHub-to-Lovable synchronization is authorized by this amendment. Record the actual serving Worker versions and source hashes; source approval does not prove authenticated runtime acceptance.

## Owner rule — chat CTAs return to V Final (5 December 2026, 15:40)

- Every CTA that comes from a chat (Kenji, LINE OA, rich menu, ChatGPT / Codex / Claude test chats) must return to **MY MMD V Final** only, through **LIFF QA ID `2012247942-w3oDpgpB`** only.
- V Final = Next LV + 2027 logos + Kenji SĪGIL Home hero + full SĪGIL lockup: `my-mmd-member-profile` main `ead5574`, `mmd-workers` main `58ed3e4ac`, runtime on `mmd-isolated-qa-staging`.
- No chat CTA may open the legacy LIFF Digital Home or any other LIFF ID. The first LINE Verify page and the existing AD stay in this journey unchanged.
- Moving Production customer links (`2010862595-yT4DCEMc`) to this rule is part of the Production release and needs a separate explicit owner approval; the QA LIFF is behind Cloudflare Access and allowed QA LINE accounts, so customers cannot use it before that release.

## Retained functional and localization contract

The reference release combines the collapsible MY MMD 2027 Home, the [18-state LIFF design review](https://mmd-liff-payment-all-pages-review.mmdspace.chatgpt.site/), and the existing Private Kenji conversation and portrait.

- LINE verifies the account and preserves the selected destination. Home derives Curated or Private from server entitlement, opens the existing AD and then shows MMD NOW or SĪGIL NOW. New Model is visible outside the collapsible menu.
- Preserve the first Verify page's existing logo, artwork and copy. For application headers and Home artwork use the owner amendment above instead of the former Curated/Private skin assets.
- Load `assets/i18n/pages/my-mmd-2027.js` before the existing dictionary binder. Use the `my_mmd_2027.*` namespace for UI copy. The supported locale IDs are `th`, `en` and `zh` (Simplified Chinese, render as `zh-Hans`). Language selection changes presentation only. Use stable action identifiers for Kenji choices across languages.
- Load `assets/css/my-mmd-2027-typography.css` after WORLD-06. Set `data-mmd-app="2027"` and the server-confirmed `data-mmd-world="public"` or `"sigil"` on the document root. Load canonical font assets through the host page.
- Source amounts, expiry, account status, profile visibility and payment state from existing services. Translate labels and state copy. Prices and sample accounts in the LIFF review are for design review. The dictionary does not translate service data or Kenji's free-form replies.

This lock records the design and copy assets. The Worker and Webflow consumer assets are `assets/i18n/pages/my-mmd-2027-ui.mjs` and `assets/i18n/pages/my-mmd-2027-ui-labels.mjs`. The local integration uses the presentation-only `mmd_ui_locale` preference for TH, EN and ZH across MMD member pages. The consumer updates UI labels without replaying form submissions. A published app build and authenticated acceptance are separate from this source lock.
