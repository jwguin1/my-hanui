# Research notes archive

The clinic retains the 28 notes published through 2026-12-21 (Korea time) at https://research.ilsanhan.com. The main clinic site shares the my-hanui Vercel project. Keep the research domain, host routing, existing article URLs, categories, sitemap, RSS, and links from the clinic site.

## Publication stopped on 2026-12-21

The GitHub Actions collection and publication workflow, queue runner, attempt history and the sole unpublished item were removed. There is no scheduled source check or automatic withdrawal. The archive validator rejects published entries dated after the cutoff. Never use an old deployment to restore just one note, as it may still contain the future publication queue.

## Maintaining existing notes

- Article data lives in src/data/research-articles.json. Keep the original publication date when correcting a note and change updatedAt. Draft or withdrawn items are hidden. Only record humanReview after actual review.
- Preserve the assets for retained notes. Keep review-only skin papers in `scripts/research/sources/<PMCID>.xml` outside the public site. The validator checks that directory first, then `public/research-assets` for remaining sources. It checks source XML, license, hashes, evidence, review flags and referenced legacy image files. The reader-facing explanations do not attach the paper figures.
- To review source notices manually, check each retained PMID on PubMed and DOI on Crossref. The read-only checkPubMedNotice and crossref helpers in scripts/research/sources.mjs do not modify articles. Investigate any correction or withdrawal before editing content.
- Run node --test scripts/research/*.test.mjs scripts/test-research-proxy.mjs and node scripts/research/validate.mjs. Run npm run build and node scripts/research/smoke.mjs against a running server using RESEARCH_SMOKE_ORIGIN or the production default. Check the sitemap, feed and existing article links after deployment.
