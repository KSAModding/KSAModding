---
title: "Creating a Collapsing Header"
description: "An ImGui Component"
testedWith: "2026.10.19.5638"
sidebar:
  label: "Collapsing Header"
  order: 30
---

This page will go over the Collapsing Header element in Brutal's ImGui API.

### Prerequisites

To begin, you will need the basic setup from the overview page, or if you have your own code, an ImGui window created with ImGui.Begin() and ImGui.End(). We are not going to use any ImGuiWindowFlags to start.

The code below will be used as the starting point for this page.

```csharp
using StarMap.API;
using Brutal.ImGuiApi;

namespace ImGuiExamples
{
    [StarMapMod]
    public class Examples
    {
        private bool ShowWindow = true;

        [StarMapAfterGui]
        public void AfterGUI(double dt)
        {
            if (!ShowWindow) return;

            if(ImGui.Begin("Text Window", ref ShowWindow))
            {
                // New ImGui code will go here
            }
            ImGui.End();
        }
    }
}
```

### Methods

* `bool ImGui.CollapsingHeader(ImString label, [ImGuiTreeNodeFlags flags = ImGuiTreeNodeFlags.None])`
* `bool ImGui.CollapsingHeader(ImString label, ref bool pVisible, [ImGuiTreeNodeFlags flags = ImGuiTreeNodeFlags.None])`

### Adding a Collapsing Header

To add a collapsing header, just put a `ImGui.CollapsingHeader()` inside the if-statement that contains the `ImGui.Begin()` method. Inside the `()` put the label, as a string, of the Collapsing Header.

```csharp
if (ImGui.Begin("Collapsing Header Window", ref ShowWindow))
{
		ImGui.CollapsingHeader("Example 1");
}
ImGui.End();
```

This code will create a window with a blue box with a dropdown.

![collapsing_header.png](./images/collapsing_header.png)

Since the Collapsing Header is not in an if-statement, and there is no ImGui elements after it is created, the dropdown arrow currently doesn't do anything.

![no_dropdown.png](./images/no_dropdown.png)

To change this, we can put the Collapsing Header as the conditional of an if-statement, because it returns a bool, and some text inside the if-statement to display when opened.

```csharp
if (ImGui.Begin("Collapsing Header Window", ref ShowWindow))
{
    if (ImGui.CollapsingHeader("Example 1"))
    {
        ImGui.Text("The best example");
    }
}
ImGui.End();
```

The window now looks like this when the dropdown is clicked

![text_shown.png](./images/text_shown.png)

You can also add a bool reference to the Collapsing Header to be able to remove it from the window.

```csharp
// This is created outside the function
private bool ShowCollapsingHeader = true;

if (ImGui.Begin("Collapsing Header Window", ref ShowWindow))
{
    if (ImGui.CollapsingHeader("Example 1", ref ShowCollapsingHeader))
    {
        ImGui.Text("The best example");
    }
}
ImGui.End();
```

This will create a Collapsing Header like this

![header_with_x.png](./images/header_with_x.png)

and is removable

![header_deleted.png](./images/header_deleted.png)

> [!WARNING]
> To reshow the Collapsing header, you must make a separate way to change the value of `ShowCollapsingHeader` to true.

### Adding TreeNodeFlags

You can add a specific type of ImGui Flags to the Collapsing Header called `ImGuiTreeNodeFlags`. This page won't go into full detail of each flag, but will still show one flag that may be very useful. To Learn more about the `ImGuiTreeNodeFlags`, check out the relevant page.

> [!WARNING]
> As of 12/12/2025, when this page was created, the `ImGuiTreeNodeFlags` page does not exists.

This flag is the `ImGuiTreeNodeFlags.DefaultOpen`, which as it says, makes the collapsing header default to open. To add this flag to your code, just put the flags after the bool reference, or if you don't have a bool, just after the string label.

```csharp
// This is created outside the function
private ImGuiTreeNodeFlags TreeFlags = ImGuiTreeNodeFlags.DefaultOpen;

if (ImGui.Begin("Collapsing Header Window", ref ShowWindow))
{
    if (ImGui.CollapsingHeader("Example 1", ref ShowCollapsingHeader, TreeFlags))
    {
        ImGui.Text("The best example");
    }
}
ImGui.End();
```

By default the collapsing header will start like this.

![default_open.png](./images/default_open.png)

### Conclusion

You now know one of the many ways to organize and style your GUIs. The Collapsing Headers can contain all sorts of ImGui elements inside them. If you want to learn more try experimenting with different combinations or check out the other ImGui wiki pages.

## Contributors

* MrJeranimo: 12/12/2025, created the `Collapsing Header` page.
