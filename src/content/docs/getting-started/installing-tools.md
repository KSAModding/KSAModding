---
title: "Installing Tools"
testedWith: "2026.10.19.5638"
sidebar:
  order: 20
---

This page describes the basic tools you'll likely want when creating mods for KSA.

## Essentials

- A **text editor** (VS Code, Sublime Text, etc.) for editing config files and scripts.
- A **file archiver/browser** for inspecting game data if needed.
- The **KSA game** itself, installed in a location where you can access its files.
- [**.NET 10.0**](https://dotnet.microsoft.com/en-us/download) for StarMap to work.

## StarMap (KSA Code Loader)

-   Download and unzip the latest release from [Releases](https://github.com/StarMapLoader/StarMap/releases/latest). Current version is 0.4.6.
-   Unzip it into `Documents\My Games\Kitten Space Agency\mods\StarMap\`, alongside the mods it will load.
-   Run StarMap.exe, this will fail and create a StarMapConfig.json.
-   Open StarMapConfig.json and set the location of your KSA installation.
    -   `GameLocation` should be set to the location where Kitten Space Agency was installed, pointing directly to that folder (e.g. `C:\\games\\Kitten Space Agency\\`)
    -   `RepositoryLocation` can be kept empty
    -   `GameArguments` is a list of extra command line arguments passed to the game, empty by default
-   Run StarMap.exe again, this should launch KSA and load your mods.

## Blender

1. Go to the [offical blender download website](https://www.blender.org/download/).
2. Download the installer for your OS (Windows, macOS, Linux)
3. Run the installer:
   - Windows: double-click .exe → follow prompts
   - macOS: drag Blender.app to Applications
   - Linux: extract tar.bz2 or use package manager
4. Open Blender

## Borea (Mod Manager for KSA) - Installation

Borea is the community content manager for Kitten Space Agency. It installs mods from the [content index](https://github.com/KSAModding/content-index), keeps them in separate instances of the game, and starts the game with the instance you pick.

You need Kitten Space Agency installed. Nothing else: Borea brings its own .NET runtime.

## 1. Download

Go to the [latest release](https://github.com/KSAModding/Borea/releases/latest) and download the App archive for your system:

| System | File |
| --- | --- |
| Windows | `Borea-<version>-win-x64.zip` |
| Linux | `Borea-<version>-linux-x64.tar.gz` |
| macOS, Apple silicon | `Borea-<version>-macos-arm64.tar.gz` |

The `Borea-Cli-` files are the command line on its own. You don't need them if you take the App archive, since it contains the command line too.

## 2. Unpack and start

Borea is not code signed yet, so the first start of each new version takes one extra step on Windows and macOS. That is expected.

### Windows

1. If your browser warns that the file is not commonly downloaded, keep it.
2. Before unpacking, right-click the zip, open Properties, tick Unblock at the bottom of the General tab, and click OK.
3. Unpack the zip to a folder of your choice and start `borea.exe`.
4. If you skipped step 2 and Windows says "Windows protected your PC", click More info, then Run anyway.
5. If Windows says Smart App Control blocked Borea, there is no Run anyway. Go back to step 2 and unpack again into a new folder.

Borea does not need administrator rights.

### Linux

Unpack the archive and start Borea from a terminal in that folder:

```sh
tar -xzf Borea-<version>-linux-x64.tar.gz
cd Borea-<version>-linux-x64
./borea
```

A normal desktop install has everything Borea needs. A minimal one may be missing libraries:

- Debian and Ubuntu: `sudo apt install libx11-6 libice6 libsm6 libfontconfig1 libssl3` plus your release's `libicu` package, for example `libicu76`
- Fedora: `sudo dnf install libX11 libICE libSM fontconfig libicu openssl-libs`

Alpine and other musl-based distributions are not supported.

### macOS

> Borea does not start on macOS yet. We're working on it in [#312](https://github.com/KSAModding/Borea/issues/312). The steps below are for when that is fixed.

Only Apple silicon Macs are supported. Unpack and start from Terminal, not from Finder:

```sh
tar -xzf Borea-<version>-macos-arm64.tar.gz
cd Borea-<version>-macos-arm64
./borea
```

If you already opened it from Finder, remove the download mark and try again from Terminal: `xattr -dr com.apple.quarantine Borea-<version>-macos-arm64`

## 3. First start

1. Borea looks for your KSA installation. When it finds one, it asks if it should use it. Click Use it. If it finds nothing, set the game folder under Settings, Game.
2. Create an instance in the Library. Your first instance becomes the active one on its own. Your normal game and its mods stay untouched.
3. Open Discover and click + on a mod. Borea installs it with its dependencies into the active instance.
4. Press Play. If the mods need StarMap and it isn't installed yet, Borea offers to install it and then starts the game.

Already have mods installed by hand? The Library offers to import them from your game into a new instance.

## Updating

Download the new release and unpack it the same way. Your instances and settings are kept, since they live outside the Borea folder. The Windows warning comes back once for each new version.

## Help

- Questions: the [KSA modding Discord](https://discord.gg/nt4fK4QuTz)
- Bugs: [GitHub issues](https://github.com/KSAModding/Borea/issues). In Borea, Settings, About, Copy diagnostics puts everything we need on your clipboard.
- More detail: the [README](https://github.com/KSAModding/Borea#readme) and the [website](https://ksamodding.github.io/Borea/)
- Want your mod in Borea? See the [content index guide](https://github.com/KSAModding/content-index/blob/main/CONTRIBUTING.md).

Borea is a community project by the KSA Modding team, not made by RocketWerkz.
