---
title: "Data formats overview"
testedWith: "2026.10.19.5638"
sidebar:
  label: "Data Formats Overview"
  order: 20
---

What KSA stores, and in what.

## XML: content definitions

Almost everything moddable is XML. There are three root elements you will meet:

| Root | Used for | Loaded via |
|---|---|---|
| `<Assets>` | Parts, materials, meshes, textures, sounds, celestial bodies, situations, reactions, and most other things | `assets` in `mod.toml` |
| `<System>` | A star system entry | `systems` in `mod.toml` |
| `<VehicleSaveData>` | One craft's part tree | `defaultvehicles\<Name>\vehicle.xml` |

All stock files start with `<?xml version="1.0" encoding="utf-8"?>`.

A typical `<Assets>` file:

```xml
<?xml version="1.0" encoding="utf-8"?>
<Assets>
    <PbrMaterial Id="MyMaterial">
        <Diffuse Path="Textures/my_diffuse.ktx2" Category="Vessel"/>
        <Normal Path="Textures/my_normal.ktx2" Category="Vessel"/>
        <AoRoughMetal Path="Textures/my_pbr.ktx2" Category="Vessel"/>
    </PbrMaterial>

    <SubPart Id="MyPart_SubPart">
        <PartModel Id="MyPart_PartModel">
            <Mesh Id="MyPartMesh"/>
            <Material Id="MyMaterial"/>
        </PartModel>
        <MeshView>
            <Mesh Id="MyPartMesh"/>
        </MeshView>
    </SubPart>

    <Part Id="MyPart" DisplayName="My Part">
        <SubPart InstanceOf="MyPart_SubPart"/>
        <EditorTag Value="Structural"/>
    </Part>
</Assets>
```

`<Assets>` accepts around sixty different child element types. See [&lt;Assets&gt; Tag](/xml/assetstag/) for the catalogue.

> [!WARNING]
> **Unknown elements are ignored, not rejected.** A typo in an element name does not throw. The element is skipped and whatever it was meant to configure keeps its default. If something you wrote appears to do nothing, suspect a spelling mistake before you suspect the game.

## TOML: configuration

| File | Where | What |
|---|---|---|
| `mod.toml` | Mod root | What a mod loads. See [The mod.toml file](/guides/mod-toml/) |
| `manifest.toml` | Documents dir | Which mods are enabled, in order |
| `settings.toml` | Documents dir | Game settings |
| `meta.toml` | Save / vehicle folder | Name, timestamps, build the save was made on |

There is no `Settings.xml`. Settings have been TOML for a while.

## GLB: meshes

3D models are **GLB** (glTF 2.0, binary).

Required vertex attributes:

- `POSITION`
- `NORMAL`
- `TEXCOORD_0`

Stock content ships one **mesh atlas** per part pack (`Meshes\CorePropulsionA_MeshAtlas.glb` and friends) loaded with `<MeshAtlas>` rather than a `<MeshFile>` per model. All 45 stock meshes are atlases. Individual `<MeshFile>` entries still work and are simpler for a small mod.

## KTX2: textures

Stock textures are **KTX2**, for both terrain and vessels. PNG and DDS still load and are fine for small mods and placeholders, but nothing in stock content uses them for part or planet surfaces any more.

Terrain textures are **cubemaps**. [Linx's Ktx2CubemapProcessor](https://github.com/Linx-RW/Ktx2CubemapProcessor) converts equirectangular maps into the right format and is kept current with the game.

Every texture reference takes a `Category`, which decides which resolution-cap setting applies to it:

| Category | Used for |
|---|---|
| `Default` | Anything uncategorised |
| `Terrain` | Planet surface colour, detail, clutter |
| `TerrainHeight` | Height, normal and biome maps, anything where resolution loss corrupts geometry |
| `Vessel` | Part textures |

### PBR materials

`<PbrMaterial>` takes up to five maps:

| Element | Contents |
|---|---|
| `<Diffuse>` | Base colour / albedo |
| `<Normal>` | Tangent-space normals |
| `<AoRoughMetal>` | Ambient occlusion, roughness and metallic packed into three channels |
| `<Emissive>` | Emission. Optional |
| `<ThinFilm>` | Thin-film interference, for heat-tinted metal. Optional |

The first three are required. Leaving one out has historically caused a `NullReferenceException` on load, so use a flat placeholder rather than omitting it.

## Audio

`.ogg` and `.wav`. Definitions live in `Content\Core\Sounds.xml`, not in `DefaultAssets.xml`. See [Creating and playing audio](/code/audio/).

## Star fields

`.bin`, a 4-byte little-endian count followed by 16 bytes per star. See [Star Binaries](/guides/star-binaries/).

## Saves

`Documents\My Games\Kitten Space Agency\saves\<name>\`, one folder per save, containing `universe.xml` and a `meta.toml`. Uncompressed XML, so you can read and hand-edit them. See [Save and load mod data](/code/save-and-load-mod-data/).

## Logs

`Documents\My Games\Kitten Space Agency\logs\KittenSpaceAgency.log`, plain text with timestamps. Crash dumps go to `crashdumps\` alongside it. See [Logs and Debugging](/troubleshooting/logs-and-debugging/).
