---
title: "Adding text to your GUI window"
testedWith: "2026.10.19.5638"
sidebar:
  label: "Text Elements"
  order: 20
---

This page will be the next example and explanation of the KSA/Brutal ImGuiApi. The topic of this page is text elements.

> [!WARNING]
> This documentation page is not finished yet. Some sections or method pages may  be missing, incomplete, or incorrect.

## Basic Text

### Prerequisites

To begin, you will need the basic setup from the overview page, or if you have your own code, an ImGui window created with `ImGui.Begin()` and `ImGui.End()`. We are not going to use any `ImGuiWindowFlags` to start.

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

This code will create a window looking like this.

![example_window.png](./images/example_window.png)

### Methods

* `void ImGui.Text(ImString text)`
* `void ImGui.TextColored(in float4 col, ImString text)`

### Adding Text

To add text to your window, all you need is `ImGui.Text()` inside the if-statement where your `ImGui.Begin()` is. Inside the `()` you put the text string you wish to display.

```csharp
if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.Text("Hello World!");
}
ImGui.End();
```

The above code will now display a line of text saying `Hello World!`.

![hello_world.png](./images/hello_world.png)

Note that the text will be cut off if the window is resized to no longer fit the text.

![text_cutoff.png](./images/text_cutoff.png)

With `ImGui.Text()` you can also use formatted strings to display information as the code is executed every frame, so the formatted string values will also be updated.

```csharp
using KSA;

if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.Text("Hello World!");
    ImGui.Text($"Current Vehicle: {Program.ControlledVehicle.Id}");
}
ImGui.End();
```

> [!NOTE]
> `Program.ControlledVehicle.Id` will return the Id (name) of the currently controlled vehicle.

> [!NOTE]
> To use `Program.ControlledVehicle.Id` you need to put `using KSA` at the top of your file.

This will now show a second line of text saying `Current Vehicle: [Vehicle Name]`, and this will update in real time if you switch between vehicles.

![rocket.png](./images/rocket.png)

![hunter.png](./images/hunter.png)

Because you can use formatted strings, it is entirely possible to use loops to create set amounts of text without hardcoding each value. 

### Colored Text

To add a little bit of style to your text, you can add color to it. This is possible by changing the `ImGui.Text()` statements to `ImGui.TextColored()`, and then putting in the color you wish the text to be.

```csharp
using Brutal.Numerics;

if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.TextColored(Color.Blue, "Hello World!");
    ImGui.TextColored(Color.Green, $"Current Vehicle: {Program.ControlledVehicle.Id}");
}
ImGui.End();
```

> [!NOTE]
> `Color.Red` and `Color.Blue` are both `float4` enum values provided by `Brutal.Numerics` for color.

This will make `Hello World!` Blue and `Current Vehicle [Vehicle Name]` Green.

![colored_text.png](./images/colored_text.png)

### Conclusion

Now that you know how to use some basic text, I would recommend trying out using logic to dynamically change what text is being shown and/or what color the text is.

The next section will go into more specialized styling of text.

## Stylized Text

### Prerequisites

The prerequisites are the same as the above prerequisites. [Prerequisites](#prerequisites)

### Methods

* `void ImGui.TextWrapped(ImString text)`
* `void ImGui.TextDisabled(ImString text)`
* `void ImGui.BulletText(ImString text)`
* `void ImGui.LabelText(ImString label, ImString text)`

### Wrapping Text

To start, we will add a wrapping text line. This line will wrap around the edge and start on the next line if the window is resized to no longer fit the text.

```csharp
if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.TextWrapped("This is a long text string to test TextWrapped.");
    ImGui.Text("Hello World!");
}
ImGui.End();
```

The code above will display this when the window size fits.

![no_wrap.png](./images/no_wrap.png)

and this when the window no longer fits.

![wrapped.png](./images/wrapped.png)

### Disabled Text

There is also a unique looking text called disabled text. It is a text style that is meant to show disabled options through text or subtext.

```csharp
if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.TextDisabled("You can't do this");
    ImGui.Text("Hello World!");
}
ImGui.End();
```

The code will display this,

![disabled_text.png](./images/disabled_text.png)

The text appears a dark shade of grey, but has no other special properties.

### Bullet Text

There is also a way to make bullet points using text. These will automatically handle bullet point formatting.

```csharp
if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.BulletText("Do this 1st");
    ImGui.BulletText("Do this 2nd");
    ImGui.Text("Hello World!");
}
ImGui.End();
```

The code will display this,

![bullet_text.png](./images/bullet_text.png)

You can now make a To-Do list and much more.

### Labeled Text

You can also have text have a label put before the text. By default, this will have the label locked to the right side of the window or container it is in, and the text locked to the left side. The middle will be empty space.

```csharp
if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.LabelText("Universe", KSA.Universe.CurrentSystem.Id);
    ImGui.Text("Hello World!");
}
ImGui.End();
```

The code displays

![label_one.png](./images/label_one.png)

> [!NOTE]
> Note that the `Universe` label is on the right acting as supporting text for the current Celestial System.

![label_two.png](./images/label_two.png)

This type of text would be useful if you have two different lines of text that are likely to have similar results but are fundamentally different. You can use the label to differentiate them.

## Text Links

### Prerequisites

The prerequisites are the same as the first prerequisites. [Prerequisites](#prerequisites)

### Methods

* `bool ImGui.TextLink(ImString label)`
* `bool ImGui.TextLinkOpenURL(ImString label, [ImString url = default])`

### Link Text

This type of text just looks like a link, however clicking on the text will not take you to a website as the text doesn't take in a URL. However, it does return `true` when clicked so you can use it as a pseudo button.

```csharp
private bool ShowHiddenText = false;

if(ImGui.Begin("Text Window", ref ShowWindow))
{
    if(ImGui.TextLink("This just looks like a link"))
    {
        ShowHiddenText = true;
    }
    if (ShowHiddenText) ImGui.Text("I was hidden");
    ImGui.Text("Hello World!");
}
ImGui.End();
```

This code will show a hidden piece of text when the TextLink is clicked.

![text_link.png](./images/text_link.png)

and when the button is clicked,

![hidden_text.png](./images/hidden_text.png)

### Actual Links

This next text element will let you put actual URL links into your window. The link does return `true` when clicked so you can also use it in logic once again.

```csharp
private bool ShowHiddenText = false;

if(ImGui.Begin("Text Window", ref ShowWindow))
{
    if(ImGui.TextLinkOpenURL("GitHub", "https://github.com/KSAModding"))
    {
        ShowHiddenText = true;
    }
    if (ShowHiddenText) ImGui.Text("I was hidden");
    ImGui.Text("Hello World!");
}
ImGui.End();
```

The above code will create an actual link to the KSAModding GitHub page, the host of this Wiki.

![actual_link.png](./images/actual_link.png)

And when clicked,

![ksamodding_github.png](./images/ksamodding_github.png)

![hidden_text_two.png](./images/hidden_text_two.png)![alt text]

### Conclusion

You now know more ways to format your text and can start creating unique GUIs. The next section will talk about how to organize your text more.

## Separators

### Prerequisites

The prerequisites are the same as the first prerequisites. [Prerequisites](#prerequisites)

### Methods

* `void ImGui.Separator()`
* `void ImGui.SeparatorText(ImString label)`

### Basic Separator

This separator just creates a thin horizontal line across the window or container.

```csharp
private bool ShowHiddenText = false;

if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.Text("Above the Separator");
    ImGui.Separator();
    ImGui.Text("Below the Separator");
}
ImGui.End();
```

This code displays,

![separator.png](./images/separator.png)

This is useful for making certain sections of your text as well as making areas easier to read.

### Text Separator

This separator is similar to the basic separator as it has a line across the middle. However, in the line there is text added to the separator.

```csharp
private bool ShowHiddenText = false;

if(ImGui.Begin("Text Window", ref ShowWindow))
{
    ImGui.Text("Above the Separator");
    ImGui.SeparatorText("You Shall Not Pass!!");
    ImGui.Text("Below the Separator");
}
ImGui.End();
```

The code displays,

![text_separator.png](./images/text_separator.png)

This can be used to add more style to your separators.

### Conclusion

You now know how to organize your text neatly. However, this isn't every option available. To see more options, check out the `TreeNode` and [Collapsing-Header](/gui/collapsing-header/) pages.

> [!WARNING]
>As of 12/12/2025, the `TreeNode` page does not exist. Sorry about that.

## Contributors

* MrJeranimo: 11/22/2025, Created the ImGuiApi `Text Elements` page.
