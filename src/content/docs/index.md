---
title: "KSA Modding Wiki"
testedWith: "2026.10.19.5638"
---

![image.png](./images/image.png)

Community documentation for modding **Kitten Space Agency**: parts, planets, star systems, shaders and code mods, written by modders and checked against the game itself.

> [!NOTE]
> This is an unofficial, community project. It is not affiliated with or endorsed by the KSA developers.

> [!TIP]
> **Need help or want to collaborate?** [Join the KSA Modding Discord](https://discord.gg/nt4fK4QuTz) to ask questions, showcase projects and chat with fellow modders.

**Just want to play with mods?** Get [Borea](https://ksamodding.github.io/Borea/), the community mod manager.

## New here? Start with these

1. [Overview](/getting-started/overview/): what you can mod and how a mod is put together.
2. [Installing Tools](/getting-started/installing-tools/): the editor and tools you need.
3. [Directories and Files](/fundamentals/directories-and-files/): where the game keeps its files and where yours go.
4. [Mod TOML](/guides/mod-toml/): the one file every mod needs.
5. Then pick a guide below. [Parts](/guides/parts/) and [Planets](/guides/planets/) are the usual first mods.

## Content mods

No programming needed. These are XML files and assets.

- **[Parts](/guides/parts/)**: Making a part and how it is put together.
- **[Part Functions](/guides/part-functions/)**: RCS thrusters, engine propellant flow and custom modules.
- **[Modeling Pipeline](/pipelines/modeling-pipeline/)** and **[Texture Pipeline](/pipelines/texture-pipeline/)**: From Blender to the game.
- **[Planets](/guides/planets/)**: Terrain, atmospheres, oceans and clouds.
- **[System](/guides/system/)**: Building your own star system.
- **[Multiple Star Systems](/guides/multiple-star-systems/)**: Binary stars, barycenters and stars at real distances.
- **[Star Binaries](/guides/star-binaries/)**: The background star field.
- **[Vehicles](/guides/vehicles/)**: Crafts and starting situations.
- **[Shaders](/guides/shaders/)**: Changing how things are drawn.

### Part features

- **[Parachutes](/guides/parachutes/)**: Canopies, drogues, clusters and reefing.
- **[Colliders](/guides/colliders/)**: Collision shapes and convex hulls.
- **[Interstellar Engines](/guides/interstellar-engines/)**: Fusion, antimatter ramjets and magnetic scoops.
- **[Explosions](/guides/explosions/)**: What plays when things blow up.

### Bodies and environment

- **[Magnetospheres and Radiation](/guides/magnetospheres/)**: Magnetic fields, radiation belts and aurorae.
- **[&lt;Assets&gt; Tag](/xml/assetstag/)**: Every element a body, sound or texture can take.
- **[&lt;System&gt; Tag](/xml/systemtag/)**: Everything a system file can contain.

## Code mods

C# mods loaded through StarMap, usually patching the game with Harmony.

- **[First Steps](/code/first-steps/)**: Setting up a code mod project.
- **[Harmony](/code/harmony/)**: Patching the game's methods.
- **[Code Changes Since 2026.8](/code/changes-since-2026-8/)**: What broke and what is new for code mods.
- **[GUI: Getting Started](/gui/getting-started/)**: Drawing your own windows.
- **[Keyboard Input](/code/keyboardinput/)**: Reacting to keys and the player's bindings.
- **[Save and Load Mod Data](/code/save-and-load-mod-data/)**: Storing your mod's data in save games.

## Going deeper

- **[Reverse Engineering](/internals/reverse-engineering/)**: Reading the game's code with a decompiler.
- **[Coordinates and Units](/fundamentals/coordinates-and-units/)**: Frames, axes and every unit the XML accepts.
- **[Logs and Debugging](/troubleshooting/logs-and-debugging/)**: Where the logs are and how to read them.

The sidebar lists every page, including notes on the game's internal classes under **Advanced & Internals**.

## Which game version is this for?

KSA is in active development and things change between builds. Most pages show, right under the title, the build they were last checked against.

If your game is newer and something does not work as described, the page may be out of date. Please say so on the Discord, or fix it yourself: see [How to contribute](/contributing/how-to-contribute/).

## License

Content on this wiki is licensed under [CC BY-NC-SA 4.0](https://github.com/KSAModding/KSAModding/blob/main/LICENSE).
