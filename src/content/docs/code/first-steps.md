---
title: "Getting started with writing Code for KSA"
testedWith: "2026.10.19.5638"
sidebar:
  label: "First Steps"
  order: 10
---

> [!NOTE]
> Unofficial project  
> There is currently no official way to add custom code to Kitten Space Agency. The tools used in this guide are developed by the community. They are not affiliated with or endorsed by the KSA developers.

## Overview
This guide explains how to add custom code execution to Kitten Space Agency.

## Prerequisites
To develop mods using visual studio you need the following prerequisites

- Any [Visual Studio](https://visualstudio.microsoft.com/downloads/) version with c# .NET 10 development tools installed. A fresh install of Visual Studio 2026 includes .NET 10 by default. Visual Studio Community edition is free.

## Step 1: Setting up the development environment

Currently the most popular way to create mods is by using [StarMap](https://github.com/StarMapLoader/StarMap). 

Before starting this guide it is recommended to set up the example mod and running it to verify StarMap is working. You can find a guide [here](/getting-started/installing-mods/) and an example mod [here](https://github.com/StarMapLoader/StarMap-ExampleMods/releases/tag/0.1.4)

> [!WARNING]
> This guide is written against **StarMap 0.4.6**. Check the [releases page](https://github.com/StarMapLoader/StarMap/releases/latest) for the current version.

### Creating the Visual Studio project
1. Create a new visual studio project by pressing `Create a new project`. This name is going to be your mod name and needs to match your mods class, dll and mod folder.  
![create-project.png](./images/create-project.png)

1. Filter for the C# language
2. Select `Class Library`
3. Click next  
![project-type.png](./images/project-type.png)

1. Enter `FirstMod` as the name of the project
2. Select a location
3. Press next  
![project-details.png](./images/project-details.png)

1. Select .NET version 10 (Long Term Support)
2. Press create  
![select-dotnet-version.png](./images/select-dotnet-version.png)

### Setting up StarMap
Now that we have a working Visual Studio project it is time to setup StarMap. 

We will have to add the StarMap.API nuget package

1. Right click the project
2. Select `Manage NuGet Packages`  
![manage-nugetpackages.png](./images/manage-nugetpackages.png)

3. Search for `StarMap.API` in the browser tab  
![manage-nugetpackages.png](./images/install-starmap-api-search.png)

4. Select `StarMap.API`
5. Install the latest stable version  
![manage-nugetpackages.png](./images/install-starmap-api-install.png)

6. StarMap should be set up

### Setting up Harmony

Follow the same steps when setting up StarMap.API but instead of searching for StarMap.API you search for `Lib.Harmony`

![install-harmony.png](./images/install-harmony.png)

## Step 2: Adding dependencies

When using StarMap to mod the game you will eventually need external resources from the game itself called assemblies or .dll files. For a basic mod you only need one dependency: KSA.dll. So this first-steps guide will do just that.

1. Right click on dependencies
2. Press Add Project Reference  
![add project reference](./images/add-project-reference.png)

1. Press Browse
2. Now go to your KSA install directory and find KSA.dll, select it and click add. The install path depends on where the game was installed, see [Directories and Files](/fundamentals/directories-and-files/).
3. Press OK  
![alt text](./images/browse-for-reference.png)

Another thing you have to do is configure Visual Studio's project file to work corrctly.

1. Find the .csproj file of your project. On Windows, it is usually in C:\Users\[username]\source\repos\FirstMod\FirstMod. (if you followed the guide and named your project FirstMod).
2. Open it in a text editor. (on Windows 11 you can also just press Edit in Notepad)
3. Inside the `<Reference>` tag, change or add `<Private>false</Private>`. This will avoid exporting every dependency DLL when building the mod.
4. Also change or add the tag `<PlatformTarget>x64</PlatformTarget>`. This will avoid the warning MSB3270 when Visual Studio doesn't export the mod for the right CPU.

## Step 3: Creating a Mod class

StarMap automatically loads the class with the same name as the .dll file and that has the `[StarMapMod]` attribute

Our first step will be creating this class. Our example will be using the name `FirstMod` for the mod.

### Creating the class

Create a class under the namespace FirstMod with the name FirstMod. And let it inherit from IStarMapMod by putting the `[StarMapMod]` attribute one line before the class.

```c#
using StarMap.API;

namespace FirstMod
{
    [StarMapMod]
    public class FirstMod
    {

    }
}

```

The api exposes a couple of attributes but for this simple hello world example we only need one:  
`[StarMapImmediateLoad]`. The function marked with this attribute will be run when the mod is loaded. The function this attribute is assigned to does need to take in `Mod definingMod` as a parameter.

The `Mod` class needs the `KSA` namespace (found in KSA.dll) so we will add `using KSA` on the top of the file.

```c#
using StarMap.API;
using KSA;

namespace FirstMod
{
    [StarMapMod]
    public class FirstMod
    {
        [StarMapImmediateLoad]
        public void Init(Mod definingMod)
        {

        }
    }
}

```

Lets make a simple hello world program now.

Just add a `Console.WriteLine("Hello World!")`

Inside FirstMod:
```c#
[StarMapImmediateLoad]
public void Init(Mod definingMod)
{   
    Console.WriteLine("Hello World!");
}
```

## Step 4: Creating mod.toml

A mod should always have a mod.toml file so it can be identified by StarMap. Lets Create that file.

1. Create a new file in Visual Studio and call it `mod.toml`.
2. Edit the file and add this inside, name should always be the name of both the dll and the class that implements IStarMapMod.
```toml
name = "FirstMod"
```

That is the only key a code-only mod needs. See [The mod.toml file](/guides/mod-toml/) for the rest.

3. Now right click on mod.toml and select `Properties`.
4. Under properties there is a field called `Copy To Output Directory` set it to `Copy always`.

## Step 5: Compiling

If you did all steps correctly simply right clicking the project and selecting `Build` should build the files.

The compiled files will now be in the following directory: `projectdir\FirstMod\bin\Debug\net10.0`.  
Now follow the [installation guide](/getting-started/installing-mods/) to test your brand new mod. If you did all the steps correctly you should see `Hello World!` in the console output of StarMap.exe.
