# Content audit and review queue

The repository contains demo copy but no supplied source material proving organizational claims or safety contacts. These items remain explicit placeholders until the organization supplies and approves the details.

## Placeholders in the interface

- SMS and WhatsApp contact details, and verified emergency instructions: `[PLACEHOLDER]`. The National Institute of Mental Health lists 1926 as its National Mental Health Helpline; this app provides a call link.
- Impact totals for people served, workshops, and projects: `[PLACEHOLDER]` (home page).
- Founder identity, event attribution, and verified gallery content: `[PLACEHOLDER]` (About page; demo gallery rows removed).
- Partner names and descriptions: `[PLACEHOLDER]` (About page; demo partner rows removed).
- Public email and telephone contact details: `[PLACEHOLDER]` (footer).
- Bank transfer fields (bank, account name/number, branch, branch code, reference): `[PLACEHOLDER]` (Contact page).
- Programme descriptions, reporting practices, donation handling, and service boundaries: `[PLACEHOLDER]` (About and Contact pages).

## Behavior and privacy wording

Well-being records are stored in browser local storage on the current device. Anyone with access to that browser profile may be able to view them. Account and contact forms are preview-only and do not send or store submissions on a server. Do not publish assurances about confidentiality, secure accounts, response times, or third-party access until a production data flow and policy are supplied.

## Localization

The shared navigation/hero translation strings are in `src/i18n/`. Sinhala and Tamil copy added in this change is marked for native-speaker review in the respective locale files. The other route-specific English copy and content records have not yet been migrated to locale resources; full three-language coverage requires approved translations for those pages.
