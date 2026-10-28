---
title: "Reverse Engineering"
testedWith: "2026.10.19.5638"
sidebar:
  order: 10
---

For advanced modders who want to dig deeper into how KSA works internally.

> [!WARNING]
> **Do not publish decompiled code.** Decompiler output is the game's source in another form. Reposting it, dumping large chunks into Discord, or committing it to a public repo is not okay. Describe what you found, name the classes and methods, and share the few lines somebody needs to write their own patch. That is what everybody does and it is enough. At the end of the day you don't want to get into trouble with RocketWerkz and only have fun modding.

## Using ILSpy

[ILSpy](https://github.com/icsharpcode/ILSpy) is a free .NET decompiler. You can use it to browse KSA's code:

1. Download ILSpy
2. Open `KSA.dll` from your game folder. The install path depends on where the game was installed, see [Directories and Files](/fundamentals/directories-and-files/).
3. Browse the code to see how things work

This lets you find:

- What XML attributes are actually supported
- Internal class structures
- How vehicles and parts are loaded
- Available properties and methods

**Other tools:** dnSpy (debugger and decompiler), dotPeek, Process Monitor

Useful assemblies besides `KSA.dll`:

- `Brutal.ImGui.Abstractions.dll` for the `ImGui` API used by GUI mods
- `Brutal.Glfw.dll` and `Planet.Render.Core.dll` for keyboard and mouse input types
- `Planet.Core.dll` for engine-side maths and collections

> [!WARNING]
> **The Brutal assemblies were renamed in 2026.10.** `Brutal.Core.Numerics.dll` is now `Brutal.Numerics.dll`, `Brutal.Core.Common.dll` is now `Brutal.Core.dll`, and `Brutal.Core.Logging`, `.Maths`, `.Memory`, `.Strings` and `.Collections` lost the `.Core` part. `Brutal.Core.Package.dll` is gone. Namespaces did not change. If a project references the old file names, update the references and rebuild.
