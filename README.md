# KSA Modding Wiki

Community documentation for modding **Kitten Space Agency**: parts, planets, star systems, shaders and code mods.

**Read it at [modding.kittenspaceagency.wiki](https://modding.kittenspaceagency.wiki)** · [Join the Discord](https://discord.gg/nt4fK4QuTz)

## Contribute

Click **Edit page** at the bottom of any wiki page to change it in your browser. All you need is a GitHub account. [How to contribute](src/content/docs/contributing/how-to-contribute.md) explains editing, adding pages, images and info boxes.

## Where things are

| Path | What it is |
|---|---|
| `src/content/docs/` | The pages, as Markdown files. Each folder is a sidebar group, and new pages appear in the sidebar by themselves. |
| `src/content/docs/<group>/images/` | The images used by that group's pages. |
| `astro.config.mjs` | Site settings and the order of the sidebar groups. |
| `redirects.json` | Old wiki addresses and the pages they lead to now. |

## Run it on your computer

You only need this to change the site itself or to see a full preview. Install [Node.js](https://nodejs.org) 22.23.4 or newer, then run:

```bash
npm install
npm run dev
```

Open the address it shows, usually `http://localhost:4321`. Search only works in a full build: run `npm run build`, then `npm run preview`.

## Publishing

Every pull request is built and checked for broken internal links. Merging into `main` publishes the wiki to GitHub Pages.

The names in "Last edited by" come from the Git history, so builds need the full history (`fetch-depth: 0`).

The wiki is built with [Astro Starlight](https://starlight.astro.build). The previous MkDocs version is kept under the [`old-wiki`](https://github.com/KSAModding/KSAModding/tree/old-wiki) tag.

## License

Content is licensed under [CC BY-NC-SA 4.0](LICENSE).

This is an unofficial community project. It is not affiliated with or endorsed by the developers or publishers of Kitten Space Agency.
