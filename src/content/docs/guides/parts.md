---
title: "Kitten Space Agency - Parts Modding Guide"
testedWith: "2026.10.19.5638"
sidebar:
  label: "Parts"
  order: 10
---

## Overview
This guide explains how to add custom 3D models as vehicles/parts in Kitten Space Agency (KSA).

## Requirements
- Blender (for 3D model preparation)
- Text editor for XML editing
- Your 3D model in a format Blender can import (FBX, OBJ, etc.)

## File Locations

The game directory depends on where the game was installed, see [Directories and Files](/fundamentals/directories-and-files/).

Inside it:

- **Meshes**: `Content\Core\Meshes\`
- **Textures**: `Content\Core\Textures\`
- **Part definitions**: split across sixteen packs as `Content\Core\Core*Assets.xml` paired with `Core*GameData.xml`, plus the shared `PartAssets.xml` and `PartGameData.xml`
- **Editor tag definitions**: `Content\Core\CoreEditorTagsGameData.xml`
- **Reactions**: `Content\Core\Reactions.xml`
- **Craft**: `Content\Core\defaultvehicles\<Name>\`
- **System files**: `Content\Core\EarthOnly.xml`, `EarthSystem.xml`, `SolSystem.xml`, `SolSystemDense.xml`

For your own parts, put your `*Assets.xml` in your mod folder and list it under `assets` in [`mod.toml`](/guides/mod-toml/). Editing Core's files directly works but gets overwritten on update.

## Step 1: Prepare Your 3D Model

### 1.1 Export to GLB Format

KSA uses GLB (GLTF 2.0 binary) format for meshes.

**Model Orientation:**

Before exporting, orient your model according to KSA's coordinate system:

- **+X = Forward** (nose, front of vehicle)
- **-X = Back** (engine nozzles, rear)
- **+Y = Right**
- **-Y = Left**
- **+Z = Up** (top of vehicle, doors on capsules)
- **-Z = Down** (radial parts attach here, bottom of vehicle)

Examples:

- Capsule: doors face up (+Z), nose forward (+X), base back (-X)
- Engine: nozzle points back (-X), attachment point forward (+X)
- Radial parts: attachment face down (-Z), outer face up (+Z)

**In Blender:**

1. Import your model (File > Import)
2. Rotate model to match KSA orientation (see above)
3. Apply all transforms (Ctrl+A > All Transforms)
4. Select all objects (A key)
5. Apply all modifiers if needed
6. **Important**: Check vertex attributes - model MUST have:
    - POSITION
    - NORMAL
    - TEXCOORD_0 (UV coordinates)
7. File > Export > glTF 2.0 (.glb)
8. Export settings:
    - Format: **GLB (binary)**
    - Include: Selected Objects only (or everything if you want)
    - Transform: +Y Up
    - **DO NOT** embed textures
9. Save as `your_model.glb`

### 1.2 Optimize File Size (Optional but Recommended)

1. In Blender Edit Mode, select all (A)
2. Add Decimate Modifier
3. Set Ratio: 0.2-0.3 (reduces polygons by 70-80%)
4. Apply modifier
5. Re-export

### 1.3 Split Multi-Part Models

KSA only renders the **first primitive per mesh**. If your model has multiple parts, you need to split them into separate GLB files.

> [!WARNING]
> Still true as of 2026.8.5.5168. Everything on the part rendering path takes primitive 0 of a mesh and ignores the rest, so a multi-primitive mesh silently loses everything after the first. Ground clutter objects are the one exception.

> [!NOTE]
> Mesh atlases do not get you out of this. Stock content ships one `*_MeshAtlas.glb` per part pack, but an atlas is many separate *meshes* inside one file, not many primitives inside one mesh. Each `<Mesh Id="...">` still has to be single-primitive.

**Split in Blender:**

1. Select your model
2. Edit Mode (Tab)
3. Select faces for one part (L key over connected faces)
4. Separate (P > Selection)
5. Repeat for each part
6. Export each part as separate GLB file

## Step 2: Prepare Textures

### 2.1 Required Texture Types
KSA uses PBR (Physically Based Rendering) materials with 3 texture types:

1. **Diffuse** (Base Color/Albedo) - Required
  
   - The main color/texture map
   - Format: KTX2 in stock content, PNG and DDS also load
   - RGB channels

2. **Normal** (Tangent Space) - Required
 
   - Height/bump information
   - Format: KTX2 in stock content, PNG and DDS also load
   - RGB: (128, 128, 255) = flat normal (no bumps)

3. **AoRoughMetal** - Required
 
   - Combined texture with 3 properties:
   - Red channel: Roughness (0=smooth, 255=rough)
   - Green channel: Metallic (0=non-metal, 255=metal)
   - Blue channel: Ambient Occlusion (shadows)
   - Format: KTX2 in stock content, PNG and DDS also load

`<PbrMaterial>` takes two more optional maps that stock parts use: **`<Emissive>`** for anything that glows, and **`<ThinFilm>`** for the heat-tinted metal look on nozzles and engine bells.

All stock part textures ship as `.ktx2` atlases, one set per pack, for example  
`CorePropulsionA_TextureAtlas_Diffuse.ktx2`. PNG is easier for a first mod.

### 2.2 Create Placeholder Textures

If you don't have normal or AoRoughMetal textures, you need to create placeholder ones.

**Flat Normal Map:**

- Create a 512x512 PNG image filled with RGB color (128, 128, 255) - this is a flat blue color that represents no bumps
- Save as `your_model_normal.png`

**Neutral AoRoughMetal Map:**

- Create a 512x512 PNG image filled with RGB color (128, 0, 255)
- Red channel (128) = medium roughness
- Green channel (0) = not metallic
- Blue channel (255) = full ambient occlusion
- Save as `your_model_roughmetalao.png`

You can create these in Photoshop, GIMP, or any image editor.

### 2.3 Put the textures where your mod can find them

Copy all texture files (diffuse, normal, and AoRoughMetal) into a `Textures` folder inside your mod, next to the `*Assets.xml` that references them. Paths in the XML are relative to the mod folder.

## Step 3: Register Mesh Files

In your mod's assets file:

```xml
<MeshFile Id="YourModelMesh" Path="Meshes/your_model.glb" Category="Vessel"/>
```

If you have multiple parts:
```xml
<MeshFile Id="YourBodyMesh" Path="Meshes/your_body.glb" Category="Vessel"/>
<MeshFile Id="YourHeadMesh" Path="Meshes/your_head.glb" Category="Vessel"/>
<MeshFile Id="YourLegsMesh" Path="Meshes/your_legs.glb" Category="Vessel"/>
```

## Step 4: Create Materials

In the same file, after the mesh definitions:

```xml
<PbrMaterial Id="YourModelMat">
    <Diffuse Path="Textures/your_model_diffuse.png" Category="Vessel"/>
    <Normal Path="Textures/your_model_normal.png" Category="Vessel"/>
    <AoRoughMetal Path="Textures/your_model_roughmetalao.png" Category="Vessel"/>
</PbrMaterial>
```

For multiple parts with different textures, create multiple materials:
```xml
<PbrMaterial Id="YourBodyMat">
    <Diffuse Path="Textures/your_body_diffuse.png" Category="Vessel"/>
    <Normal Path="Textures/flat_normal.png" Category="Vessel"/>
    <AoRoughMetal Path="Textures/neutral_roughmetalao.png" Category="Vessel"/>
</PbrMaterial>

<PbrMaterial Id="YourHeadMat">
    <Diffuse Path="Textures/your_head_diffuse.png" Category="Vessel"/>
    <Normal Path="Textures/flat_normal.png" Category="Vessel"/>
    <AoRoughMetal Path="Textures/neutral_roughmetalao.png" Category="Vessel"/>
</PbrMaterial>
```

## Step 5: Define Parts

In the same file. Search stock `Core*Assets.xml` for other `<Part Id=` definitions to use as reference:

### Simple Single-Part Vehicle
```xml
<Part Id="YourModelPart">
    <SubPart Id="YourModelSubPart">
        <PartModel Id="YourModelPartModel">
            <Mesh Id="YourModelMesh"/>
            <Material Id="YourModelMat"/>
        </PartModel>
    </SubPart>
</Part>
```

### Multi-Part Vehicle (Body + Head + Legs example)
```xml
<Part Id="YourBodyPart">
    <SubPart Id="YourBodySubPart">
        <PartModel Id="YourBodyModel">
            <Mesh Id="YourBodyMesh"/>
            <Material Id="YourBodyMat"/>
        </PartModel>
    </SubPart>
</Part>

<Part Id="YourHeadPart">
    <SubPart Id="YourHeadSubPart">
        <PartModel Id="YourHeadModel">
            <Mesh Id="YourHeadMesh"/>
            <Material Id="YourHeadMat"/>
        </PartModel>
    </SubPart>
</Part>

<Part Id="YourLegsPart">
    <SubPart Id="YourLegsSubPart">
        <PartModel Id="YourLegsModel">
            <Mesh Id="YourLegsMesh"/>
            <Material Id="YourLegsMat"/>
        </PartModel>
    </SubPart>
</Part>
```

## Step 6: Add RCS Thrusters (Optional)

Verified against stock `PartGameData.xml` and `CorePropulsionBGameData.xml` (KSA 2026.7.9.5018). A single RCS thruster is a **`RocketThrusterController`** (binds a control axis to a `Rocket`) plus a **`Rocket`** (references a `Combustor` core and one or more `DeLavalNozzle` exits) plus the `Combustor`/`Reaction`/`FeedsFrom` machinery from the section above.

These four elements go alongside `SubPart`/`EditorTag`/`Connector` in the same `SubPartGameData` block matched by Id to your part's `SubPart` (see [Building Player-Attachable Parts](#building-player-attachable-parts-vabeditor) above) , not inside `SubPart` itself:

```xml
<SubPartGameData Id="YourModel_SubPart">
    <!-- Binds a control axis to the Rocket below. ControlMap CSV names come from the list further down. -->
    <RocketThrusterController Id="YawLeft">
        <ControlMap CSV="YawLeft"/>
        <RocketReference Id="YawLeft"/>
    </RocketThrusterController>

    <!-- One Core (combustion chamber) feeding one or more Nozzles. -->
    <Rocket Id="YawLeft">
        <Core Id="YawLeftCombustor"/>
        <Nozzle Id="YawLeftNozzle"/>
    </Rocket>

    <Combustor Id="YawLeftCombustor">
        <FeedsFrom Parent="true"/>
        <Reaction Id="MMH_NTO">
            <MixtureRatio>1.6</MixtureRatio>
        </Reaction>
        <MaxPressure Bar="7"/>
        <ThermalEfficiency Value="0.75"/>
        <MinimumPulseTime Seconds="0.008"/>
    </Combustor>

    <DeLavalNozzle Id="YawLeftNozzle">
        <ExitDiameter M="0.02"/>
        <AreaRatio Value="50"/>
        <FlowEfficiency Value="0.72"/>
        <ExpansionEfficiency Value="0.13"/>
        <ExhaustLocation X="-0.2" Y="-0.15" Z="0.0"/>
        <ExhaustDirection X="0.0" Y="1.0" Z="0.0"/>
        <VolumetricExhaust Id="MmuRcsVac"/>
        <SoundEvent Action="On" SoundId="DefaultRcsThruster"/>
    </DeLavalNozzle>

    <!-- Repeat the four-element group above per control axis for full 6-DOF control. -->
    <!-- See stock PartGameData.xml (KittenBackPackSubPart) for a complete 6-axis example. -->
</SubPartGameData>
```

**ExhaustLocation/ExhaustDirection coordinate system** (same as the part's own +X-forward/+Z-up axes):

- X = Forward/Back (+X forward, -X back)
- Y = Left/Right (+Y right, -Y left)
- Z = Up/Down (+Z up, -Z down)

**ExhaustDirection:** Points opposite to thrust direction

- To thrust forward: ExhaustDirection X="-1.0"
- To thrust back: ExhaustDirection X="1.0"
- To thrust up: ExhaustDirection Z="-1.0"
- To thrust down: ExhaustDirection Z="1.0"

**Control Maps Available (`ControlMap CSV=`):**

- Rotation: `YawLeft`, `YawRight`, `PitchUp`, `PitchDown`, `RollLeft`, `RollRight`
- Translation: `TranslateForward`, `TranslateBack`, `TranslateLeft`, `TranslateRight`, `TranslateUp`, `TranslateDown`

`Reaction Id` must match a `MixtureReaction` in stock `Content/Core/Reactions.xml` , `MMH_NTO` (hypergolic, no ignition needed , the stock convention for RCS) or `Hydrolox` are both valid; `MixtureRatio` is the propellant's oxidizer:fuel ratio for that reaction.

## Step 7: Turn your parts into a craft

Craft are no longer defined in `Astronomicals.xml`. The old `<Vehicle>` block holding `<RootPart>`, `<Mass>`, `<Orbit>` and the rest is gone. `VehicleTemplate` reads four elements now and silently drops anything else, so a craft written the old way loads without an error and without appearing.

A craft is a folder under `Content\Core\defaultvehicles\` holding a `meta.toml` and a `vehicle.xml`, with its starting orbit defined separately as a `<Situation>`.

The quickest route, once your parts load, is to **build the craft in the editor and save it**, then copy the saved folder out of `Documents\My Games\Kitten Space Agency\vehicles\` into `Content\Core\defaultvehicles\`.  
That also proves your `Connector`, `EditorTag` and `MeshView` work, because you cannot assemble the craft without them.

Full walkthrough including the hand-written XML: [Adding a vehicle](/guides/vehicles/).

## Step 8: Add the craft to a system

In your system file:

```xml
<LoadVehicleFromLibrary Id="YourVehicle" Parent="Earth">
    <SituationRef InstanceOf="YourVehicleStartingSituation"/>
</LoadVehicleFromLibrary>
```

Not `<LoadFromLibrary>`, which only handles celestial bodies and will drop a craft without complaining.  
See [System](/guides/system/).

## Step 9: Test

1. Save all XML files
2. Launch Kitten Space Agency
3. Check the Tracking Station, your craft should appear in orbit
4. Select it and switch to it
5. Test RCS controls (N to toggle RCS, Q/E for roll, W/S for pitch, A/D for yaw)

## Building Player-Attachable Parts (VAB/Editor)

Reflecting changes verified against KSA Version 2026.7.9.5018.

Everything above builds a **static Vehicle** that spawns pre-assembled via `Astronomicals.xml`. If instead you want a part players can pick up, attach, and build into their own rocket in the vessel editor (fuel tanks, engines, RCS blocks, command cores, etc.), the `Part` definition needs three more pieces:
* *Connectors* (attachment points)
* *EditorTag* plus a matching *EditorTagDef* (category + attachment rules)
* for engines/cores *FeedsFrom* + *Reaction* (propellant flow).  
These three are also exactly what changed in the 2026.7.9.5018 game update; the symptoms below (no thrust, can't select as root, can't attach to the side) are what happens when they're skipped.

### Connectors (stack attachment points)

A part with no `<Connector>` can't be stacked onto anything. Each connector is a node with a local `Transform`; connectors face **+X** by default, so the "back" connector needs a 180° flip to face outward:

```xml
<Part Id="YourEnginePart" DisplayName="Your Engine">
    <SubPart InstanceOf="YourEngine_SubPart"/>
    <EditorTag Value="Propulsion"/>

    <Connector>
        <Transform><Position X="0.5"/></Transform>
    </Connector>
    <Connector>
        <Transform>
            <Position X="-0.5"/>
            <Rotation X="3.14159" Z="3.14159"/>
        </Transform>
    </Connector>
</Part>
```

Element order inside `<Part>` follows `PartTemplate`'s schema, which runs roughly: `SubPart`, the rocket controllers, `EditorTag`, the engine cores (`Rocket`, `Combustor`, `SolidMotor`, `ThermalCore`, `AntimatterRamCore`), `ConsumerFeedWiring`, the nozzles (`DeLavalNozzle`, `MagneticNozzle`, `SolidMotorNozzle`), the mass geometry templates, `Battery`, `Generator`, `SolarPanel`, `SolarTracker`, `PowerConsumer`, `MagneticScoop`, `DockingPort`, `PrimarySequenceModule`, `Diameter`, `EVADoor`, `Control`, `Connector`, `Grab`, `Aligned`, `SymmetryGroup`, `SubPartGroup`, `Thumbnail`.

`<Part>` also takes an optional `CrashTolerance` attribute, in pascals: the contact pressure at which the part breaks. Leave it out and it is derived from the part's density. Core's engines use `CrashTolerance="3e6"` (30 bar).

`Collider` is **not** in that list. It is a *module*, along with `MeshView`, `PartModel`, `PartModelDynamic`, `PartModelGlass`, `Light`, `Tank`, `FuelPort`, `IVASeat`, `AttachedInternal`, `KeyframeAnimationModule`, `SolidGrainSegment`, `Decoupler`, `GrabRail` and `Parachute`. `Decoupler` used to be in both places and is now only a module; the XML is unchanged. A `<Parachute>` also gets `ParachuteDeploy` and `ParachuteCut` modules added automatically. See [Parachutes](/guides/parachutes/).

A `<Collider>` module takes `<Box>`, `<Sphere>`, `<Capsule>`, `<Cylinder>` and, since 2026.8.19.5261, `<ConvexHull>` shapes. See [Colliders](/guides/colliders/). Modules are registered at runtime rather than declared on the class, so they do not occupy a fixed slot in the order.

The engine cores `ThermalCore` and `AntimatterRamCore`, the `MagneticNozzle` and the `MagneticScoop` are covered on [Interstellar Engines](/guides/interstellar-engines/).

`PartTemplate`'s `XmlSerializer` silently ignores unknown elements, so a mod that wants its own data on a part has to re-parse the raw XML itself to read it back.

### EditorTag + EditorTagDef (new requirement, 2026.7.9.5018)

**A bare `<EditorTag Value="X"/>` on a Part is no longer enough by itself.** A matching `EditorTagDef` must also be declared once per tag, near the top of the Assets file:

```xml
<EditorTagDef Id="Propulsion"
              RootPartWhitelist="true"
              FaceSnapTargetWhitelist="true"
              DiameterFilterlist="true" />
```

Without `<EditorTagDef>`:
- The editor tag doesn't get its own category tab in the parts list.
- Parts with `<EditorTag>` **can't be selected as the vessel root** (first part placed).
- Parts with `<EditorTag>` **can't accept radial/face-snap attachments** from other parts (e.g. an RCS block won't attach to the side of a probe core). Eventhough, connector-to-connector stacking (nose-to-base) still works.

`EditorTagDef` attributes, all optional booleans/lists (default off):

| Attribute | Effect |
|---|---|
| `RootPartWhitelist` | Part can be placed as the vessel's first/root part |
| `FaceSnapTargetWhitelist` | Other parts can radially/face-snap attach *to* this part |
| `FaceSnapBlacklist` | This part is excluded from radial attachment entirely |
| `FaceSnapTargetBlacklist` | This part cannot itself be the target of a face-snap |
| `DiameterFilterlist` | Part is filtered/grouped by diameter tier in the parts list |
| `NotaCategory` | Tag is used for filtering only, doesn't create its own category tab |

Check stock `Content/Core/CoreEditorTagsGameData.xml` for the full set of stock tag defs (`Structural`, `Command`, etc.) as reference.

### RocketCore / Combustor propellant flow (schema changed, 2026.7.9.5018)

Two related breaking changes for engines and rocket cores:

**1. Rocket cores need an explicit feed source.** A `RocketCoreTemplate` with no feed point logs `ERROR Rocket core X declares no FeedsFrom feed points; it will reach no propellant` and produces no thrust:

```xml
<FeedsFrom Parent="true"/>
```
(or `Container="..."` / `Connector="..."` to feed from a specific part instead of the parent stack.)

**2. `Combustion` was renamed to `Reaction` and changed type.** The old `SerializedReference` form is gone:

```xml
<!-- OLD (pre-2026.7.9.5018) -->
<Combustion Id="Hydrolox_5.5"/>

<!-- NEW -->
<FeedsFrom Parent="true"/>
<Reaction Id="Hydrolox">
    <MixtureRatio>5.5</MixtureRatio>
</Reaction>
```

`Reaction Id` must match a `MixtureReaction Id` defined in stock `Content/Core/Reactions.xml` (e.g. `Hydrolox`, `Kerolox`) , the mixture ratio moved out of the combined id string into its own `<MixtureRatio>` element.

### MeshView (required for editor picking)

A buildable part also needs a `MeshView` alongside its render mesh, or it can be placed but never re-selected in the editor:

```xml
<SubPart Id="YourPart_SubPart">
    <PartModel Id="YourPart_PartModel">
        <Mesh Id="YourPartMesh"/>
        <Material Id="YourPartMat"/>
    </PartModel>
    <MeshView>
        <Mesh Id="YourPartMesh"/>
    </MeshView>
</SubPart>
```

## Optional: Adding part functionality

When creating a part that also adds functionality, e.g. a reaction wheel, one has to combine creating a mod that adds the functionality and the part.

Add to the part xml:
```xml
<Part Id="YourMod_Part">
    ...
    <YourModElement YourAttribute="42" .../>   <!-- KSA ignores this -->
</Part>
```

Registry tracking parts using your mod functionality:
```csharp

namespace YourMod
{
    public static class YourModRegistry
    {
        public static void Register(string templateId, XElement yourModElement)
        {
   					// Store reference to the part with part config data
        }
    }
}
```

The `PartTemplate` of KSA is closed, so it won't load any unknown types that are added to the part. It is necessary to create a patch class that will read the 

```csharp
using System.Xml.Linq;
using HarmonyLib;
using KSA;

namespace YourMod
{
    [HarmonyPatch(typeof(Mod), "LoadAssetBundles")]
    public static class YourModAssetPatch
    {
        // Mod.Assets is private (the [TomlField("assets")] file list); read it reflectively.
        private static readonly FieldInfo? _assetsField = AccessTools.Field(typeof(Mod), "Assets");

        public static void Postfix(Mod __instance)
        {
            if (_assetsField?.GetValue(__instance) is not string[] assetPaths)
                return;

            foreach (string assetPath in assetPaths)
                ParseAssetFile(__instance.GetPath(assetPath));
        }

        private static void ParseAssetFile(string fullPath)
        {
            XDocument document;
            try
            {
                document = XDocument.Load(fullPath);
            }
            catch (Exception)
            {
                // KSA already logs malformed asset XML; nothing to register here.
                return;
            }

            if (document.Root == null)
                return;

            foreach (XElement part in document.Root.Elements("Part"))
            {
                string? templateId = part.Attribute("Id")?.Value;
                if (string.IsNullOrEmpty(templateId))
                    continue;
                
                // Register the part to you mod
                // (Optional) Find your xml element in `part` and load the data needed.
                YourModRegistry.Register(templateId, part.Element("YourModElement"));
            }
        }
    }
}
```

## Troubleshooting

### Game Crashes on Load

- **Missing Normal/AoRoughMetal textures**: All three texture types are REQUIRED
- **Invalid GLB file**: Check that your GLB has proper vertex attributes (POSITION, NORMAL, TEXCOORD_0)
- **XML syntax error**: Validate your XML changes

### Model Not Visible

- **Scene node issue**: GLB scene must reference the correct node
- **Scale too small/large**: Check your model scale in Blender before export
- **Wrong mesh path**: Verify `Path="Meshes/your_model.glb"` matches actual filename

### Only Part of Model Shows

- **Multi-primitive mesh**: KSA only renders first primitive - split your model into separate files
- **Child parts not attached**: Check the `<PartRef>` and `<SubPartRef>` nesting in the craft's `vehicle.xml`

### Black/Missing Textures

- **Inverted normals**: In Blender, select all faces > Shift+N (recalculate normals)
- **Wrong texture path**: Verify texture filenames match exactly in PbrMaterial definitions
- **Missing textures**: Check all three texture files are in Textures folder

### RCS Not Working

- **Wrong exhaust directions**: Check `ExhaustDirection` vectors on the `DeLavalNozzle` are correct
- **Insufficient thrust**: Increase `<MaxPressure Bar="..."/>` or `<ExitDiameter M="..."/>` on the `Combustor`/`DeLavalNozzle` (there is no direct `Thrust N=` value , thrust derives from chamber pressure, nozzle geometry, and the `Reaction`)
- **No propellant**: Check the `Combustor`'s `<FeedsFrom .../>` actually reaches a tank (`Parent="true"` for the stack, or `Container="TankId"` for an onboard tank) , see the "RocketCore / Combustor propellant flow" section above
- **No control response**: Confirm the `RocketThrusterController`'s `ControlMap CSV=` value is one of the names listed above and its `RocketReference Id` matches the `Rocket Id`

## Advanced: Fixing GLB Scene References

If your model doesn't appear in-game, the GLB file's scene might be referencing the wrong node. This happens when Blender exports the scene pointing to an empty node instead of the node containing your mesh.

The scene reference needs to point to the node that has the mesh attached. You can use tools like glTF Viewer or custom scripts to inspect and fix the scene node references in your GLB file.
