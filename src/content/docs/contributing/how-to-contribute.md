---
title: "How to Contribute"
sidebar:
  label: "How to contribute"
  order: 10
---

Anyone can improve this wiki, from fixing a typo to writing a whole guide. You edit in your browser, on GitHub. All you need is a free [GitHub account](https://github.com/signup).

## Edit a page

1. Click **Edit page** at the bottom of the page you want to change. It opens in GitHub's editor.
2. If GitHub asks you to fork the repository, accept. That gives you your own copy to work in.
3. Make your change. The **Preview** tab shows roughly how it will look.
4. Click **Commit changes**, describe what you changed in a few words, and confirm.
5. If GitHub offers to open a pull request, click **Create pull request**.

A maintainer reviews your change. Once it is merged, it appears on the wiki.

## Add a page

1. Open the [folder with all pages](https://github.com/KSAModding/KSAModding/tree/main/src/content/docs) and go into the folder for the sidebar group your page belongs in, such as `guides` or `code`.
2. Choose **Add file**, then **Create new file**. Name it in lowercase with dashes and end it with `.md`, such as `landing-legs.md`.
3. Start the file with this block, then write your page below it:

```markdown
---
title: "Landing Legs"
testedWith: "2026.10.19.5638"
---
```

The title is shown at the top of the page, so don't repeat it as a heading. `testedWith` is the KSA build you checked the page against. Leave that line out if it doesn't apply.

The page appears in the sidebar by itself.

## Formatting

Pages are written in [Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).

- Use `##` and `###` headings to structure long pages.
- Put code, XML and console output in triple-backtick code blocks, with the language after the opening backticks, such as `xml` or `csharp`.
- Put backticks around tags in normal text, such as `<Assets>`. Without them, the tag disappears from the page.

For a coloured info box, start a quote like this:

```markdown
> [!NOTE]
> Something good to know.

> [!WARNING]
> Something that can go wrong.
```

## Images

Upload images to the `images` folder next to the page: open that folder on GitHub and choose **Add file**, then **Upload files**. Then show the image in your page:

```markdown
![The part editor with a landing leg selected](./images/landing-leg.png)
```

Describe what the image shows between the square brackets. Don't link to images on temporary hosting sites, because they may expire.

## Accuracy

- KSA is under active development. Always say which game build you tested against.
- If you document experimental features or reverse-engineered formats, add a note that they may change.
- Follow the [style guide](/meta/style-guide/), and the [code documentation guidelines](/meta/code-doc-guidelines/) for pages about the game's code.

## Need help?

Ask on the [KSA Modding Discord](https://discord.gg/nt4fK4QuTz). If you don't want a GitHub account, open a ticket there and describe the fix.
