# Rescheduled December meeting · 2026-11-28

The user rescheduled gradient descent to Tuesday, December 8, 2026. Updated the shared meeting date; Room 130 and after-school timing remain confirmed. This supersedes the December 3 date in the historical notes below.

# Confirmed December logistics · 2026-11-28

The user confirmed December 3, 2026 and Room 130. The next meeting's shared data now includes that date and room, and the site's room summary agrees. The Python meeting remains completed on November 23. This follow-up supersedes the pending-date and deployment-hold notes below.

# December website update · 2026-11-28

GitHub branch update; not deployed. Existing edits to the roadmap and meeting history were preserved and incorporated. Older validation notes below describe earlier revisions.

## Changes

- Shared meeting data now records October 15, October 30, and the rescheduled November 23 meeting. The user subsequently confirmed that November's lesson activities and Leo's October segment took place, so their descriptions now use completed-activity wording.
- Gradient descent is the next meeting across the hero, announcement, featured meeting, roadmap, and meeting index. It includes all eight requested topics, laptop preparation, beginner guidance, and the verified presenter notes. Its date and room are shown as awaiting confirmation. No calendar feed or separate calendar component exists in this implementation; the meetings index and roadmap use the shared event data.
- October recaps connect both versions of the classifier. The retraining table reports 12/12 on the small new-photo test set and 328/372 (88.2%) on the original CGI set. The 60 new photographs were split into 36 training, 12 validation, and 12 test images. The 100% figure is explicitly limited to the 12-image test set; overall classroom generalization is not claimed. Leo's tools/plugins segment is confirmed as completed by the user.
- Added an eight-step learning path with completed, upcoming, and planned labels while preserving the 28-meeting curriculum, five phases, routes, historical archives, and Byte illustrations.
- Grouped original/retrained notebooks and meeting materials by meeting, added architecture documentation and presenter notes, and linked official Python learning references. Removed stale Room 129 directions from current member-facing information; historical room references remain intact.
- Added a static, accessible loss-curve illustration in the existing blue palette. No dependencies or animations were added.

## Verification

- `npm run validate`: passed, including local assets, archives, unique meeting numbers, dates, categories, and phase order. Validation now also checks documentation URLs and meeting illustrations.
- `npm run build`: passed, including `tsc -b`. After the user's confirmation and integration of the latest `main`, output is JavaScript 216.77 kB (68.03 kB gzip), CSS 50.78 kB (11.25 kB gzip). The existing non-blocking Browserslist age notice remains.
- No lint command or separate type-check command is configured; TypeScript checking runs as part of the build. Edited components were reviewed with the React best-practices checklist and formatted with Prettier.
- Production preview checked with Playwright at 375, 768, and 1440 pixels on all seven routes: one H1 per page, no horizontal overflow, no observed broken images or application exceptions. Desktop and mobile meeting screenshots were visually inspected.
- Verified the evaluation table, eight gradient descent topics, filter reset through deep links, direct-link refresh, and all 28 curriculum cards after expanding the phases. The kickoff is a separate historical card, not a duplicate curriculum meeting.
- Eight linked local resources returned successful HTTP responses in the browser check; the data validator additionally checks the full local asset and archive inventory.
- All ten external URLs found in source and archive link attributes returned HTTP 200. Classroom redirects to Google sign-in as expected; HTTP reachability does not establish signed-in functionality or execution of the notebooks.
- Connected Drive content verified the retraining results and available materials. Permission metadata confirmed `anyone` access for the two notebooks, October 30 slides, architecture documentation, and gradient descent presenter notes before linking them. No private documents were added or sharing permissions changed.
- Screenshots, the browser-check scripts, and HTTP results are in ignored `output/playwright/`.

## Sources and outstanding confirmation

- [October 30 slides](https://docs.google.com/presentation/d/1QrBOHct0-jqxUTEF3lm5ikxL2BLGJOXn215asl0bH_M/preview)
- [Retraining and architecture documentation](https://docs.google.com/document/d/1XJUu_5-y7n74NWAvwiaEjIf8qGMr_Zyr15C4nRZpJGE/preview)
- [Gradient descent presenter notes](https://drive.google.com/file/d/1hlj8eQpoMqL_v4fTles--YN1i0CCS3_N/view)
- The supplied brief is the source for November 23 and its lesson outline; the user's follow-up confirms those activities occurred. No attendance, outcomes, or photographs were invented.
- December 3, 2026 is provisional and must be confirmed before deployment. Room 130 also needs confirmation. Neither is presented as a confirmed December meeting detail in the application.
- Still needed: public links to November's meeting-specific materials; gradient descent slides and a standalone notebook if prepared. The available presenter notes are already linked. The user's confirmation that the sessions occurred does not supply additional resource links.

## Changed files

- `src/data/roadmap.ts` — shared meeting history, next meeting, resources, evaluation data, and learning path.
- `src/data/site.ts` — pending room information.
- `src/data/faq.ts` — current date/room guidance.
- `src/navigation.ts` — route descriptions.
- `src/components/MeetingCard.tsx` — topics, lesson caveats, results, related-project links, and status labels.
- `src/components/MeetingResources.tsx` — documentation links.
- `src/components/ProgramRoadmap.tsx` — eight-step learning path.
- `src/sections/HeroSection.tsx` — next-meeting feature.
- `src/sections/MeetingsSection.tsx` — announcement, illustration, topics, and pending logistics.
- `src/sections/MeetingHistory.tsx` — retained summary edits and added lesson caveat.
- `src/sections/ResourcesSection.tsx` — meeting groups and verified Python references.
- `src/sections/HomePreview.tsx` — updated meeting directions.
- `src/sections/JoinSection.tsx` — updated meeting directions.
- `src/styles.css` — restrained responsive styles for the new content.
- `scripts/validate.mjs` — validate documentation links and new visual assets.
- `public/illustrations/gradient-descent.svg` — new vector visual.
- `docs/VALIDATION.md` — this delivery and validation record.

## GitHub integration

Merged the latest `origin/main` into `codex/december-website-update` before pushing. Preserved the newer slides-archive entry, the classifier project recap and its deep link, confirmed October 15 logistics, explicit-only meeting logistics, and the separate planned online-session notice. The November 24 announcement was superseded by the user's corrected November 23 history. Extended archive validation to recognize and verify the existing hash-route link. Validation, build, and the seven-route browser checks passed again after resolving the merge. The branch does not trigger the Pages workflow, which deploys on pushes to `main`.

---

# Program revision validation · 2026-10-05

Production preview: `http://127.0.0.1:4174/AI-Club-Website/`.

## Build and data

- `npm install`, `npm run validate`, and `npm run build`: passed. There are no additional lint/test commands in package.json.
- Exactly 28 unique meetings numbered 1–28, six valid categories, and five chronological phases. Phase membership, required titles/summaries/tags, ISO dates, and at most one current meeting are validated.
- Resource validation rejects malformed paths, traversal, public/ prefixes, missing files, and invalid URLs. Legacy archive links are checked too.
- No new runtime dependencies. Build JS is approximately 201 KB (63.6 KB gzip), CSS 31.5 KB (7.6 KB gzip).
- All dates remain TBA. No sessions are marked completed and no new resource links have been fabricated.

## Browser checks

- Visually inspected 375px, 768px, and 1440px. No horizontal overflow; meetings remain a single chronological column.
- All 28 cards appear in order. All five phase controls open and close.
- Interest filters: All 28, Coding 11, Concepts 10, Careers 4, Ethics 5, Projects 3, Showcase 1. Filter counts can overlap because secondary tags are included. Empty phases disappear; buttons expose aria-pressed and results are announced.
- Keyboard checks passed for mobile navigation, phase/filter controls, meeting details, FAQ, and nested Math Corners at meetings 3, 14, and 17.
- Direct meeting links reveal the correct phase and reset a filter that hides the target. Same-hash links were checked as well.
- The all-TBA current/next panel works. The hero derives 12 coding/project/showcase sessions from the data.
- Latest Daily Bit and the three-entry `?view=bits` archive remain functional. Returning from the archive to Join works.
- Team names and order remain unchanged. Historical resources and social destinations are preserved.
- No application exceptions or failed site requests in the checked navigation flows. Reduced-motion behaviour passed.
- Mobile Lighthouse: Performance 95, Accessibility 100, Best Practices 100, SEO 100. Local lab results vary with host load and are not production field measurements.
- Social preview PNG refreshed from the matching 1200 × 630 SVG source.

Screenshots and raw Lighthouse output are saved in ignored `output/`. A non-blocking Browserslist database-age notice remains.

## Design and scope decisions

The revised model removes enforced alternation, fixed category totals, pairing by adjacent meeting number, preparation tiers, and hard-coded signature meeting numbers. `highlight` is optional content. Category labels/icons share one component; detailed meeting rendering lives in another.

Kept the existing light blue/white identity, Byte poses, GitHub Pages base, historical assets, and current team data. Did not add a large survey-results section because the sample is preliminary. Used a short early-feedback note instead. Did not build the planned assistant, agent, or lesson notebooks: this update describes those future sessions without inventing finished resources. No salary estimates or guaranteed career outcomes were added.

## Executive confirmation still needed

Confirm meeting dates, current progress, session leaders where desired, preparation instructions, and material links as they become available. Continue collecting member feedback before treating the early survey as representative of the entire club.


## Multi-page restructuring — October 5, 2026

- `npm run validate` and `npm run build` pass.
- Browser checks cover all seven routes at 375, 430, 768, and 1440 pixels: no horizontal overflow; exactly one H1 and one active navbar link per view.
- Checked direct route loading, refresh, browser Back/Forward, mobile route selection, Escape returning focus to the menu button, Coding filter (11 meetings), and deep links revealing meetings 14 and 20.
- Full Bit disclosure and FAQ deep links work; no page errors during interaction checks.
- Visually reviewed desktop Home and mobile AI Bits screenshots. Home is approximately 2,761 pixels tall at 1440 pixels wide.
- Existing meeting content, five phases, team order, resources, and historical data remain unchanged.
