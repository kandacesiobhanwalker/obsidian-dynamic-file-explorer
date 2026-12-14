<div align="center">

# Dynamic File Explorer
### An animated, responsive sidebar

**File and folder icon animations for Obsidian's native file explorer.**

Navigate your notes at a glance with a more visually dynamic sidebar: folder icons that animate on click and file icons that update automatically as you type.

![badge](https://shieldcn.dev/badge/release-v0.0.3.svg?split=true&color=0088ff&labelColor=8e8e93&valueColor=f2f2f7&labelTextColor=48484a) [![badge](https://shieldcn.dev/badge/obsidian-≤1.7.0.svg?split=true&logo=obsidian&logoColor=8b5cf6&color=8b5cf6&labelColor=8e8e93&valueColor=f2f2f7&labelTextColor=48484a)](https://obsidian.md) [![badge](https://shieldcn.dev/github/kandacesiobhanwalker/obsidian-dynamic-file-explorer/license.svg?split=true&color=0088ff&labelColor=8e8e93&valueColor=f2f2f7&labelTextColor=48484a)](https://github.com/kandacesiobhanwalker/obsidian-dynamic-file-explorer) 

</div>

## Changelog
v0.0.3
Use explicit Lucide IDs to bypass Obsidian’s legacy `folder` alias, which resolves to folder-open.

v0.0.2
Track the collapse control’s own collapsed state and leave an 8 px gap between the folder icon and its label.

v0.0.1
Replaces the file explorer's disclosure chevrons with Obsidian's built-in Lucide `folder` and `folder-open` icons. Opening and closing crossfades the two icons over 180 ms while the open folder's front panel moves. This is a flap transition, not an SVG outline morph.

The original collapse controls remain in place, preserving clicking, keyboard interaction, dragging and Flexplorer sorting. Icons inherit the theme's size, stroke and colour. Reduced-motion preferences disable transitions. Disabling the plugin removes its icons and restores the existing controls.

No dependencies, settings, network access or changes to note content. Only file explorer views are decorated. Other tree views retain their chevrons.

If installed while Obsidian is running, reload the app once to discover the plugin. Enable **Animated Folders** under **Settings → Community plugins** if needed.

---

## License
(GPL 3.0)[LICENSE]
