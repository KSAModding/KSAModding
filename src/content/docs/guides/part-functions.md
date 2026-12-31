---
title: "Part Functions: RCS, Engines and Custom Modules"
testedWith: "2026.10.19.5638"
sidebar:
  label: "Part Functions"
  order: 15
---

This page covers what a part does: thrusters, engine propellant flow, editor tag definitions and functions added by a code mod. To make the part itself, start with the [Parts guide](/guides/parts/).

## Elements and modules of a part

Element order inside `<Part>` follows `PartTemplate`'s schema, which runs roughly: `SubPart`, the rocket controllers, `EditorTag`, the engine cores (`Rocket`, `Combustor`, `SolidMotor`, `ThermalCore`, `AntimatterRamCore`), `ConsumerFeedWiring`, the nozzles (`DeLavalNozzle`, `MagneticNozzle`, `SolidMotorNozzle`), the mass geometry templates, `Battery`, `Generator`, `SolarPanel`, `SolarTracker`, `PowerConsumer`, `MagneticScoop`, `DockingPort`, `PrimarySequenceModule`, `Diameter`, `EVADoor`, `Control`, `Connector`, `Grab`, `Aligned`, `SymmetryGroup`, `SubPartGroup`, `Thumbnail`.

`<Part>` also takes an optional `CrashTolerance` attribute, in pascals: the contact pressure at which the part breaks. Leave it out and it is derived from the part's density. Core's engines use `CrashTolerance="3e6"` (30 bar).

`Collider` is **not** in that list. It is a *module*, along with `MeshView`, `PartModel`, `PartModelDynamic`, `PartModelGlass`, `Light`, `Tank`, `FuelPort`, `IVASeat`, `AttachedInternal`, `KeyframeAnimationModule`, `SolidGrainSegment`, `Decoupler`, `GrabRail` and `Parachute`. `Decoupler` used to be in both places and is now only a module; the XML is unchanged. A `<Parachute>` also gets `ParachuteDeploy` and `ParachuteCut` modules added automatically. See [Parachutes](/guides/parachutes/).

A `<Collider>` module takes `<Box>`, `<Sphere>`, `<Capsule>`, `<Cylinder>` and, since 2026.8.19.5261, `<ConvexHull>` shapes. See [Colliders](/guides/colliders/). Modules are registered at runtime rather than declared on the class, so they do not occupy a fixed slot in the order.

The engine cores `ThermalCore` and `AntimatterRamCore`, the `MagneticNozzle` and the `MagneticScoop` are covered on [Interstellar Engines](/guides/interstellar-engines/).

`PartTemplate`'s `XmlSerializer` silently ignores unknown elements, so a mod that wants its own data on a part has to re-parse the raw XML itself to read it back.

## Editor tag definitions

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

## Engine propellant flow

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

## RCS thrusters

Verified against stock `PartGameData.xml` and `CorePropulsionBGameData.xml` (KSA 2026.7.9.5018). A single RCS thruster is a **`RocketThrusterController`** (binds a control axis to a `Rocket`) plus a **`Rocket`** (references a `Combustor` core and one or more `DeLavalNozzle` exits) plus the `Combustor`/`Reaction`/`FeedsFrom` machinery described under [Engine propellant flow](#engine-propellant-flow).

These four elements go alongside `SubPart`/`EditorTag`/`Connector` in the same `SubPartGameData` block matched by Id to your part's `SubPart` (see the [Parts guide](/guides/parts/)) , not inside `SubPart` itself:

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

## RCS troubleshooting

- **Wrong exhaust directions**: Check `ExhaustDirection` vectors on the `DeLavalNozzle` are correct
- **Insufficient thrust**: Increase `<MaxPressure Bar="..."/>` or `<ExitDiameter M="..."/>` on the `Combustor`/`DeLavalNozzle` (there is no direct `Thrust N=` value , thrust derives from chamber pressure, nozzle geometry, and the `Reaction`)
- **No propellant**: Check the `Combustor`'s `<FeedsFrom .../>` actually reaches a tank (`Parent="true"` for the stack, or `Container="TankId"` for an onboard tank) , see [Engine propellant flow](#engine-propellant-flow)
- **No control response**: Confirm the `RocketThrusterController`'s `ControlMap CSV=` value is one of the names listed above and its `RocketReference Id` matches the `Rocket Id`

## Custom part functions in code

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
