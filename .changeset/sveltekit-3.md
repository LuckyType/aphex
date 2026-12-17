---
'@aphexcms/cms-core': minor
'@aphexcms/visual-editing': minor
---

Runs on SvelteKit 3 as well as 2.53+: the admin's navigations go through `navigate()`, which passes `goto` the options the app's Kit reads (`replace`/`reset`/`refreshAll` on 3, `replaceState`/`keepFocus`/`noScroll`/`invalidateAll` on 2). Kit 3 throws on the removed ones in dev and ignores them in production, so every list, tab and document navigation reset scroll and focus or did nothing.
