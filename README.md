# CipherPhi docs

The text of [docs.cipherphi.ch](https://docs.cipherphi.ch). Each page is one Markdown file in `pages/`. When a change reaches `main`, the site rebuilds and the change is live in about a minute.

## Editing a page

1. Open the page's file in `pages/` on GitHub and click the pencil.
2. Change the text. Keep the first line as the page title, starting with `# `.
3. Choose **Create a new branch and start a pull request**, then open the pull request.
4. The **Check** job runs on it. Once it passes and someone approves, merge it.

Write for donors, partners and Foundation signers, many of whom do not have English as a first language: short sentences, ordinary words. Only describe what CipherPhi does today.

## Adding a page

1. Add the file, for example `pages/donors/refunds.md`.
2. Add it to `nav.json`, in the section and position where it should appear. Its `path` is the file's path without `pages/` and `.md`: `/donors/refunds`. A folder's `index.md` takes the folder's path, for example `pages/donors/index.md` is `/donors`.

## What works in a page

Plain Markdown: headings (`##`, `###`), paragraphs, **bold**, lists, tables, links and code. A link to another page uses its path, for example `[the 8 categories](/donors/categories)`. HTML tags are not shown, and the check refuses them.

## Pictures

1. Put the picture in `images/`, as a PNG under 1 MB, named in lower case with dashes, for example `images/donor-give.png`.
2. Show it on its own line: `![The Give tab](/images/donor-give.png)`. The words in the brackets describe the picture for people who cannot see it, and the check refuses a picture without them.
3. Every picture in `images/` must be shown on a page.

Screenshots of the app are taken on a phone screen, 390 by 844 points at 2x. A picture of a test address or test data is fine; never show a real person's email or a real key.

Check your change on your own computer with `node scripts/check.mjs`.

## Publishing

`.github/workflows/publish.yml` asks Vercel to rebuild the site on every push to `main`. It needs the repository secret `VERCEL_DEPLOY_HOOK`, the deploy hook URL of the `cipherphi-docs` Vercel project.
