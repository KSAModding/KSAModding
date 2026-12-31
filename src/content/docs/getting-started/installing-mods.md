---
title: "Installing mods"
testedWith: "2026.10.19.5638"
sidebar:
  label: "Installing Mods"
  order: 30
---

This page covers the ways to install mods for KSA. The easiest is Borea, which does everything for you.

## How to install mods

### Method 1: Borea (recommended)

[Borea](https://ksamodding.github.io/Borea/) is the community mod manager. It installs mods and their dependencies from the [content index](https://github.com/KSAModding/content-index), keeps them in separate instances so your normal game stays untouched, and installs StarMap for you when a mod needs it.

First install Borea: see [Installing Tools](/getting-started/installing-tools/#borea-mod-manager-for-ksa---installation). Then:

1. Start Borea. It looks for your KSA installation and asks if it should use it. Click **Use it**. If it finds nothing, set the game folder under **Settings**, **Game**.
2. Create an instance in the **Library**. Your first instance becomes the active one on its own.
3. Open **Discover** and click **+** on a mod. Borea installs it with its dependencies into the active instance.
4. Press **Play**. If the mods need StarMap and it is not installed yet, Borea offers to install it and then starts the game.

Already have mods installed by hand? The **Library** offers to import them from your game into a new instance.

### Method 2: by hand with StarMap

First make sure you installed StarMap via this guide: [StarMap installation guide](/getting-started/installing-tools/#starmap-ksa-code-loader)

1.  Download the mod's zip that contains the class library dll as well as any dependencies.
2.  Extract the zip folder so that the .dll file is inside a folder with the same name as the .dll file.
    ```
        StarMap.ExampleMod
        └── StarMap.ExampleMod.dll
        └── ...
    ```
3. Put this folder inside of the game content files: `Documents/My Games/Kitten Space Agency/mods/`.
4. Lastly the mod needs to be added to the manifest.toml in the `Documents/My Games/Kitten Space Agency"` folder, the id needs to match the name of the folder, the .dll file, the name variable inside mod.toml.
```
[[mods]]
id = "Core"
enabled = true

[[mods]]
id = "[mod name]"
enabled = true
```
5. When now loading the game via `StarMap.exe`, the mod should be loaded and run.

> [!WARNING]
> The `id` is the mod's folder name and it is case-sensitive. Core is `Core`, with a capital C. The game rewrites `manifest.toml` itself when you toggle mods in-game, so it will correct its own casing, but a hand-written entry with the wrong case will not load.

See [The mod.toml file](/guides/mod-toml/) for what goes in the mod's own manifest.

### Method 3: CKAN

There is a KSA fork of CKAN at [KSAModding/CKAN-KSA](https://github.com/KSAModding/CKAN-KSA). It has to be built from source for now. Build instructions are on [Installing Tools](/getting-started/installing-tools/) rather than repeated here.
