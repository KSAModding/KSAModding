# KSA Modding Wiki

Built with [Astro Starlight](https://starlight.astro.build). Pages are Markdown files in `src/content/docs/`.

- **Edit a page:** change its `.md` file.
- **Add a page:** put a new `.md` file in the folder of its sidebar group. It appears in the sidebar by itself.
- **Images:** put them in the `images` folder next to the page and write `![What it shows](./images/name.png)`.
- **Info boxes:** start a quote with `> [!NOTE]`, `> [!TIP]` or `> [!WARNING]`.

Run it on your computer (needs Node.js 22.23.4 or newer): `npm install`, then `npm run dev`.

"Last edited by" comes from Git, so an automated build must check out the full history (`fetch-depth: 0`).
