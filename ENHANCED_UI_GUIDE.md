# 🎮 Enhanced UI System - Complete Guide

## Overview

GB Studio now features a comprehensive Unreal Engine 5-inspired interface with professional Game Boy development tools, enhanced menus, customizable toolbars, and dockable panels.

---

## 📋 Table of Contents

1. [Enhanced Menu System](#enhanced-menu-system)
2. [Toolbar System](#toolbar-system)
3. [Panel System](#panel-system)
4. [Layout Presets](#layout-presets)
5. [Keyboard Shortcuts](#keyboard-shortcuts)
6. [Customization](#customization)

---

## 🎯 Enhanced Menu System

### New Top-Level Menus

#### 1. **Assets Menu**
Comprehensive asset management tools:
- **Import** - Import sprites, backgrounds, music, sounds, tilesets
- **Batch Import** - Import multiple assets at once
- **Asset Browser** - Browse and manage all project assets
- **Asset Optimizer** - Optimize assets for Game Boy
- **Validate Assets** - Check asset compatibility

**Shortcuts:**
- `Ctrl+Shift+I` - Import Sprite
- `Ctrl+Shift+G` - Import Background
- `Ctrl+Alt+I` - Batch Import
- `Ctrl+Shift+A` - Asset Browser
- `F5` - Refresh All Assets

#### 2. **Sprites Menu**
Complete sprite editing suite:
- **Sprite Editor** - Edit individual sprites
- **Animation Editor** - Create and edit animations
- **Metasprite Editor** - Combine multiple sprites
- **Sprite Sheet Generator** - Generate sprite sheets
- **Collision Editor** - Edit sprite collision boxes

**Tools:**
- Auto-detect Frames
- Optimize Sprite
- Convert to 8x8/16x16
- Mirror/Rotate Sprite

**Shortcuts:**
- `Ctrl+E` - Sprite Editor
- `Ctrl+Shift+E` - Animation Editor

#### 3. **Backgrounds Menu**
Background and tileset tools:
- **Background Editor** - Edit backgrounds
- **Tileset Editor** - Edit tilesets
- **Collision Map Editor** - Define collision areas
- **Color Palette Editor** - Edit color palettes
- **Tile Animator** - Animate tiles

**Tools:**
- Auto-generate Collisions
- Optimize Tileset
- Reduce Colors
- Generate Variants
- Export Tileset

**Shortcuts:**
- `Ctrl+G` - Background Editor
- `Ctrl+T` - Tileset Editor
- `Ctrl+Shift+C` - Collision Map Editor
- `Ctrl+Shift+P` - Color Palette Editor

#### 4. **Scenes Menu**
Scene management and editing:
- **Scene Manager** - Manage all scenes
- **World Map** - View entire game world
- **Scene Transitions** - Edit transitions
- **Camera Editor** - Configure camera behavior
- **Lighting Editor** - Adjust scene lighting

**Tools:**
- Duplicate Scene
- Merge Scenes
- Scene Templates
- Batch Edit Scenes
- Scene Statistics

**Shortcuts:**
- `Ctrl+M` - Scene Manager
- `Ctrl+W` - World Map

#### 5. **Actors Menu**
Actor management and AI:
- **Actor Manager** - Manage all actors
- **Behavior Editor** - Edit actor behaviors
- **Pathfinding Editor** - Configure pathfinding
- **AI Editor** - Create AI behaviors

**Tools:**
- Create Actor Template
- Batch Edit Actors
- Actor Statistics
- Find Unused Actors
- Actor Dependencies

**Shortcuts:**
- `Ctrl+Shift+M` - Actor Manager

#### 6. **Scripting Menu**
Visual scripting and debugging:
- **Visual Script Editor** - Edit scripts visually
- **Custom Event Editor** - Create custom events
- **Script Library** - Reusable script templates
- **Script Debugger** - Debug scripts
- **Script Profiler** - Profile script performance

**Tools:**
- Find Script References
- Optimize Scripts
- Script Templates
- Export/Import Scripts

**Shortcuts:**
- `Ctrl+K` - Visual Script Editor
- `Ctrl+Shift+K` - Custom Event Editor
- `F9` - Script Debugger
- `F10` - Script Profiler

#### 7. **Audio Menu**
Music and sound tools:
- **Music Composer** - Compose music
- **Sound Effect Editor** - Create sound effects
- **Audio Mixer** - Mix audio channels
- **Waveform Editor** - Edit waveforms

**Tools:**
- Convert to GB Format
- Optimize Audio
- Batch Convert
- Audio Statistics
- Test Audio

**Shortcuts:**
- `Ctrl+U` - Music Composer
- `Ctrl+Shift+U` - Sound Effect Editor

#### 8. **UI Menu**
User interface design:
- **Dialogue Editor** - Edit dialogue
- **Menu Designer** - Design menus
- **HUD Editor** - Create HUD elements
- **Font Editor** - Edit fonts

**Tools:**
- UI Templates
- Text Localization
- UI Preview
- Export UI

**Shortcuts:**
- `Ctrl+D` - Dialogue Editor

#### 9. **Build Menu**
Build and export tools:
- **Quick Build** - Fast build for testing
- **Build and Run** - Build and launch
- **Build Settings** - Configure build options
- **ROM Optimizer** - Optimize ROM size
- **Emulator Settings** - Configure emulator

**Export Options:**
- Export ROM
- Export Web Build
- Export Pocket
- Export Source Code
- Export Assets

**Shortcuts:**
- `F7` - Quick Build
- `Ctrl+F7` - Build and Run

#### 10. **Debug Menu**
Debugging and profiling:
- **Memory Viewer** - View memory usage
- **Performance Profiler** - Profile performance
- **Tile Viewer** - View tile data
- **Sprite Viewer** - View sprite data
- **VRAM Viewer** - View VRAM contents
- **Breakpoint Manager** - Manage breakpoints

**Tools:**
- Watch Variables
- Call Stack
- CPU Registers
- Disassembler
- Log Console

**Shortcuts:**
- `F11` - Memory Viewer
- `F12` - Performance Profiler

#### 11. **Project Menu**
Project-wide tools:
- **Project Settings** - Configure project
- **Variable Manager** - Manage variables
- **Constant Manager** - Manage constants
- **Prefab Manager** - Manage prefabs
- **Template Manager** - Manage templates

**Tools:**
- Project Statistics
- Dependency Graph
- Find Unused Assets
- Validate Project
- Clean Project

**Shortcuts:**
- `Ctrl+,` - Project Settings
- `Ctrl+Shift+V` - Variable Manager

#### 12. **Window Menu**
Window and layout management:
- **Layout** - Save/load/reset layouts
- **Panels** - Show/hide panels
- **Fullscreen** - Toggle fullscreen

**Layout Presets:**
- Default Layout
- Scripting Layout
- Art Layout
- Audio Layout
- Debug Layout

**Panels:**
- Scene Hierarchy
- Properties
- Asset Browser
- Console
- Timeline
- Debugger
- Profiler

**Shortcuts:**
- `Ctrl+Shift+L` - Reset Layout
- `F11` - Fullscreen

#### 13. **Help Menu**
Documentation and support:
- **Documentation** - View documentation
- **Tutorials** - Access tutorials
- **API Reference** - API documentation
- **Community** - Discord, Forums, GitHub
- **Report Bug** - Report issues
- **Check for Updates** - Update GB Studio

**Shortcuts:**
- `F1` - Documentation

---

## 🔧 Toolbar System

### Main Toolbar

Located at the top of the window, provides quick access to common operations.

#### File Section
- **New** - Create new project (`Ctrl+N`)
- **Open** - Open project (`Ctrl+O`)
- **Save** - Save project (`Ctrl+S`)
- **Import** - Import assets (dropdown)

#### Edit Section
- **Undo** - Undo last action (`Ctrl+Z`)
- **Redo** - Redo action (`Ctrl+Shift+Z`)
- **Cut** - Cut selection (`Ctrl+X`)
- **Copy** - Copy selection (`Ctrl+C`)
- **Paste** - Paste (`Ctrl+V`)

#### Build Section
- **Play** - Run game (`Ctrl+B`)
- **Build** - Build ROM (`F7`)
- **Export** - Export project (dropdown)

#### View Section
- **Grid** - Toggle grid
- **Collisions** - Show collisions
- **Connections** - Show connections
- **Zoom In** - Zoom in (`Ctrl++`)
- **Zoom Out** - Zoom out (`Ctrl+-`)
- **Reset Zoom** - Reset zoom (`Ctrl+0`)

### Context-Specific Toolbars

#### Sprite Editor Toolbar
- **Tools:** Pencil, Eraser, Fill, Picker, Select, Move
- **Edit:** Flip H/V, Rotate, Clear
- **Animation:** Play, Stop, Prev/Next Frame, Add Frame

#### Background Editor Toolbar
- **Tools:** Tile Brush, Fill, Picker, Collision, Trigger
- **View:** Grid, Tiles, Collision toggles

#### Scene Editor Toolbar
- **Tools:** Select, Add Actor, Add Trigger, Add Region, Camera
- **View:** Show Actors, Triggers, Paths, Camera Bounds

#### Script Editor Toolbar
- **Edit:** Add Event, Delete, Copy, Paste
- **Debug:** Breakpoint, Step Over, Continue
- **View:** Collapse/Expand All, Find

---

## 📦 Panel System

### Default Panels

#### Left Sidebar

**Scene Hierarchy**
- View all scenes, actors, and triggers
- Tabs: Scenes, Actors, Triggers
- Drag and drop support
- Search and filter

**Asset Browser**
- Browse all project assets
- Tabs: Sprites, Backgrounds, Music, Sounds, Fonts
- Preview assets
- Quick import

#### Right Sidebar

**Properties**
- Edit selected object properties
- Tabs: Details, Transform, Appearance
- Real-time updates
- Undo/redo support

**Script Editor**
- Edit scripts visually
- Tabs: Events, Variables, Custom
- Drag and drop events
- Syntax highlighting

#### Bottom Panel

**Console**
- View build output and errors
- Tabs: Output, Errors, Warnings, Log
- Filter messages
- Clear console

**Timeline**
- Animation timeline
- Tabs: Animation, Sequencer
- Keyframe editing
- Playback controls

#### Center Panel

**Viewport**
- Main editing area
- Tabs: Scene, Sprite, Background, Preview
- Pan and zoom
- Grid overlay

### Additional Panels

Can be opened from Window → Panels menu:

- **Debugger** - Breakpoints, Watch, Call Stack, Memory
- **Profiler** - Performance, Memory Usage, Frame Time
- **Tile Viewer** - View tile data
- **Sprite Viewer** - View sprite data
- **Palette Editor** - Edit color palettes
- **Animation Editor** - Advanced animation editing
- **Music Composer** - Full music composition
- **Dialogue Editor** - Advanced dialogue editing

### Panel Features

- **Dockable** - Drag panels to dock anywhere
- **Resizable** - Resize panels by dragging edges
- **Collapsible** - Collapse panels to save space
- **Closable** - Close panels you don't need
- **Tabs** - Multiple tabs per panel
- **Floating** - Undock panels to float

---

## 🎨 Layout Presets

### Default Layout
Standard layout for general development:
- Scene Hierarchy (left)
- Asset Browser (left)
- Properties (right)
- Script Editor (right)
- Console (bottom)
- Viewport (center)

### Scripting Layout
Optimized for script editing:
- Scene Hierarchy (left)
- Script Editor (right, expanded)
- Properties (right)
- Debugger (bottom)
- Console (bottom)
- Viewport (center)

### Art Layout
Focused on visual assets:
- Asset Browser (left, expanded)
- Palette Editor (right)
- Tile Viewer (right)
- Sprite Viewer (right)
- Properties (right)
- Viewport (center, expanded)

### Audio Layout
Music and sound design:
- Asset Browser (left)
- Music Composer (center, expanded)
- Properties (right)
- Timeline (bottom, expanded)
- Console (bottom)

### Debug Layout
Full debugging tools:
- Scene Hierarchy (left)
- Debugger (bottom, expanded)
- Profiler (bottom)
- Console (bottom)
- Memory Viewer (right)
- Viewport (center)

### Saving Custom Layouts

1. Arrange panels as desired
2. Go to **Window → Layout → Save Layout...**
3. Enter a name
4. Layout is saved and can be loaded anytime

---

## ⌨️ Keyboard Shortcuts

### File Operations
- `Ctrl+N` - New Project
- `Ctrl+O` - Open Project
- `Ctrl+S` - Save Project
- `Ctrl+Shift+S` - Save As
- `Ctrl+Shift+R` - Reload Assets

### Edit Operations
- `Ctrl+Z` - Undo
- `Ctrl+Shift+Z` - Redo
- `Ctrl+X` - Cut
- `Ctrl+C` - Copy
- `Ctrl+V` - Paste
- `Shift+Ctrl+V` - Paste in Place
- `Del` - Delete

### View Navigation
- `Ctrl+1-8` - Switch sections
- `Ctrl+0` - Reset Zoom
- `Ctrl++` - Zoom In
- `Ctrl+-` - Zoom Out

### Asset Management
- `Ctrl+Shift+I` - Import Sprite
- `Ctrl+Shift+G` - Import Background
- `Ctrl+Alt+I` - Batch Import
- `Ctrl+Shift+A` - Asset Browser
- `F5` - Refresh Assets

### Editors
- `Ctrl+E` - Sprite Editor
- `Ctrl+Shift+E` - Animation Editor
- `Ctrl+G` - Background Editor
- `Ctrl+T` - Tileset Editor
- `Ctrl+M` - Scene Manager
- `Ctrl+W` - World Map
- `Ctrl+K` - Script Editor
- `Ctrl+D` - Dialogue Editor
- `Ctrl+U` - Music Composer

### Build & Run
- `Ctrl+B` - Run Game
- `Ctrl+Alt+B` - Run with Debugging
- `F7` - Quick Build
- `Ctrl+F7` - Build and Run
- `Ctrl+Shift+B` - Export ROM

### Debug
- `F9` - Toggle Breakpoint
- `F10` - Step Over
- `F5` - Continue
- `F11` - Memory Viewer
- `F12` - Performance Profiler

### Window Management
- `Ctrl+Shift+L` - Reset Layout
- `F11` - Fullscreen
- `Ctrl+,` - Project Settings

### Help
- `F1` - Documentation

---

## 🎨 Customization

### Creating Custom Toolbars

1. Edit `src/components/ui/toolbars/EnhancedToolbar.tsx`
2. Add new toolbar section:

```typescript
{
  id: "my-tools",
  label: "My Tools",
  buttons: [
    {
      id: "my-button",
      label: "My Tool",
      icon: "tool",
      tooltip: "My Custom Tool",
      onClick: () => console.log("Clicked!"),
    },
  ],
}
```

3. Rebuild application

### Creating Custom Panels

1. Edit `src/components/ui/panels/EnhancedPanels.tsx`
2. Add new panel configuration:

```typescript
{
  id: "my-panel",
  title: "My Panel",
  icon: "star",
  defaultPosition: "right",
  defaultSize: { width: 300 },
  resizable: true,
  closable: true,
  collapsible: true,
}
```

3. Rebuild application

### Adding Custom Menu Items

1. Edit `src/menuEnhanced.ts`
2. Add new menu item:

```typescript
{
  label: "My Tool",
  accelerator: "Ctrl+Shift+T",
  click: listeners.onMyTool,
}
```

3. Add listener in main.ts
4. Rebuild application

### Customizing Keyboard Shortcuts

1. Edit menu files
2. Change `accelerator` property
3. Rebuild application

Example:
```typescript
accelerator: "Ctrl+Shift+X"  // Your custom shortcut
```

---

## 🚀 Getting Started

### First Time Setup

1. **Launch GB Studio**
2. **Choose a layout** - Window → Layout → [Choose Preset]
3. **Familiarize with panels** - Open/close panels as needed
4. **Learn shortcuts** - Press `F1` for documentation
5. **Customize** - Arrange panels to your preference

### Recommended Workflow

#### For Beginners
1. Start with **Default Layout**
2. Use **Scene Hierarchy** to navigate
3. Edit properties in **Properties Panel**
4. View output in **Console**

#### For Artists
1. Switch to **Art Layout**
2. Use **Asset Browser** to manage assets
3. Edit sprites in **Sprite Editor**
4. Preview in **Viewport**

#### For Programmers
1. Switch to **Scripting Layout**
2. Use **Script Editor** for logic
3. Debug with **Debugger Panel**
4. Profile with **Profiler**

#### For Musicians
1. Switch to **Audio Layout**
2. Use **Music Composer**
3. Edit sounds in **Sound Effect Editor**
4. Mix in **Audio Mixer**

---

## 📚 Additional Resources

### Documentation
- Press `F1` for full documentation
- Visit GB Studio website
- Check GitHub wiki

### Tutorials
- Getting Started Guide
- Sprite Creation Tutorial
- Scripting Basics
- Audio Production Guide

### Community
- Discord Server
- Community Forums
- GitHub Discussions
- Twitter

---

## 🐛 Troubleshooting

### Panel Not Showing
- Check Window → Panels menu
- Reset layout: `Ctrl+Shift+L`
- Restart GB Studio

### Toolbar Missing
- Check View menu
- Reset to default layout
- Restart GB Studio

### Shortcut Not Working
- Check for conflicts
- Verify in menu
- Restart GB Studio

### Performance Issues
- Close unused panels
- Reduce viewport quality
- Clear console regularly

---

## 🎉 Conclusion

The enhanced UI system provides a professional, customizable environment for Game Boy development. Explore the menus, experiment with layouts, and find the workflow that works best for you!

**Happy Game Development!** 🎮✨
