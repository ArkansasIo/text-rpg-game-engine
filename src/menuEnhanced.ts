/**
 * Enhanced Menu System for GB Studio
 * Unreal Engine 5-inspired layout with comprehensive Game Boy editor tools
 */

import { MenuItemConstructorOptions } from "electron";
import l10n from "shared/lib/lang/l10n";

export interface EnhancedMenuListeners {
  // Asset Management
  onImportSprite?: () => void;
  onImportBackground?: () => void;
  onImportMusic?: () => void;
  onImportSound?: () => void;
  onImportTileset?: () => void;
  onBatchImport?: () => void;
  onAssetBrowser?: () => void;
  onAssetOptimizer?: () => void;
  
  // Sprite Tools
  onSpriteEditor?: () => void;
  onAnimationEditor?: () => void;
  onSpriteSheetGenerator?: () => void;
  onMetaspriteEditor?: () => void;
  onSpriteCollisionEditor?: () => void;
  
  // Background Tools
  onBackgroundEditor?: () => void;
  onTilesetEditor?: () => void;
  onCollisionMapEditor?: () => void;
  onColorPaletteEditor?: () => void;
  onTileAnimator?: () => void;
  
  // Scene Tools
  onSceneManager?: () => void;
  onWorldMap?: () => void;
  onSceneTransitions?: () => void;
  onCameraEditor?: () => void;
  onLightingEditor?: () => void;
  
  // Actor Tools
  onActorManager?: () => void;
  onActorBehaviorEditor?: () => void;
  onPathfindingEditor?: () => void;
  onAIEditor?: () => void;
  
  // Script Tools
  onVisualScriptEditor?: () => void;
  onScriptDebugger?: () => void;
  onScriptProfiler?: () => void;
  onCustomEventEditor?: () => void;
  onScriptLibrary?: () => void;
  
  // Audio Tools
  onMusicComposer?: () => void;
  onSoundEffectEditor?: () => void;
  onAudioMixer?: () => void;
  onWaveformEditor?: () => void;
  
  // UI Tools
  onDialogueEditor?: () => void;
  onMenuDesigner?: () => void;
  onHUDEditor?: () => void;
  onFontEditor?: () => void;
  
  // Build & Deploy
  onQuickBuild?: () => void;
  onBuildSettings?: () => void;
  onROMOptimizer?: () => void;
  onEmulatorSettings?: () => void;
  
  // Debug Tools
  onMemoryViewer?: () => void;
  onPerformanceProfiler?: () => void;
  onTileViewer?: () => void;
  onSpriteViewer?: () => void;
  onVRAMViewer?: () => void;
  onBreakpointManager?: () => void;
  
  // Project Tools
  onProjectSettings?: () => void;
  onVariableManager?: () => void;
  onConstantManager?: () => void;
  onPrefabManager?: () => void;
  onTemplateManager?: () => void;
  
  // Window Management
  onLayoutSave?: () => void;
  onLayoutLoad?: () => void;
  onLayoutReset?: () => void;
  onFullscreen?: () => void;
  
  // Help & Documentation
  onDocumentation?: () => void;
  onTutorials?: () => void;
  onAPIReference?: () => void;
  onCommunity?: () => void;
  onReportBug?: () => void;
}

export const createEnhancedMenus = (
  listeners: EnhancedMenuListeners
): MenuItemConstructorOptions[] => {
  return [
    // ========================================
    // ASSETS MENU
    // ========================================
    {
      label: "Assets",
      submenu: [
        {
          label: "Import",
          submenu: [
            {
              label: "Import Sprite...",
              accelerator: "CommandOrControl+Shift+I",
              click: listeners.onImportSprite,
            },
            {
              label: "Import Background...",
              accelerator: "CommandOrControl+Shift+G",
              click: listeners.onImportBackground,
            },
            {
              label: "Import Music...",
              click: listeners.onImportMusic,
            },
            {
              label: "Import Sound Effect...",
              click: listeners.onImportSound,
            },
            {
              label: "Import Tileset...",
              click: listeners.onImportTileset,
            },
            { type: "separator" },
            {
              label: "Batch Import...",
              accelerator: "CommandOrControl+Alt+I",
              click: listeners.onBatchImport,
            },
          ],
        },
        { type: "separator" },
        {
          label: "Asset Browser",
          accelerator: "CommandOrControl+Shift+A",
          click: listeners.onAssetBrowser,
        },
        {
          label: "Asset Optimizer",
          click: listeners.onAssetOptimizer,
        },
        { type: "separator" },
        {
          label: "Refresh All Assets",
          accelerator: "F5",
        },
        {
          label: "Validate Assets",
        },
      ],
    },

    // ========================================
    // SPRITES MENU
    // ========================================
    {
      label: "Sprites",
      submenu: [
        {
          label: "Sprite Editor",
          accelerator: "CommandOrControl+E",
          click: listeners.onSpriteEditor,
        },
        {
          label: "Animation Editor",
          accelerator: "CommandOrControl+Shift+E",
          click: listeners.onAnimationEditor,
        },
        { type: "separator" },
        {
          label: "Metasprite Editor",
          click: listeners.onMetaspriteEditor,
        },
        {
          label: "Sprite Sheet Generator",
          click: listeners.onSpriteSheetGenerator,
        },
        {
          label: "Collision Editor",
          click: listeners.onSpriteCollisionEditor,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Auto-detect Frames" },
            { label: "Optimize Sprite" },
            { label: "Convert to 8x8" },
            { label: "Convert to 16x16" },
            { label: "Mirror Sprite" },
            { label: "Rotate Sprite" },
          ],
        },
      ],
    },

    // ========================================
    // BACKGROUNDS MENU
    // ========================================
    {
      label: "Backgrounds",
      submenu: [
        {
          label: "Background Editor",
          accelerator: "CommandOrControl+G",
          click: listeners.onBackgroundEditor,
        },
        {
          label: "Tileset Editor",
          accelerator: "CommandOrControl+T",
          click: listeners.onTilesetEditor,
        },
        { type: "separator" },
        {
          label: "Collision Map Editor",
          accelerator: "CommandOrControl+Shift+C",
          click: listeners.onCollisionMapEditor,
        },
        {
          label: "Color Palette Editor",
          accelerator: "CommandOrControl+Shift+P",
          click: listeners.onColorPaletteEditor,
        },
        {
          label: "Tile Animator",
          click: listeners.onTileAnimator,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Auto-generate Collisions" },
            { label: "Optimize Tileset" },
            { label: "Reduce Colors" },
            { label: "Generate Variants" },
            { label: "Export Tileset" },
          ],
        },
      ],
    },

    // ========================================
    // SCENES MENU
    // ========================================
    {
      label: "Scenes",
      submenu: [
        {
          label: "Scene Manager",
          accelerator: "CommandOrControl+M",
          click: listeners.onSceneManager,
        },
        {
          label: "World Map",
          accelerator: "CommandOrControl+W",
          click: listeners.onWorldMap,
        },
        { type: "separator" },
        {
          label: "Scene Transitions",
          click: listeners.onSceneTransitions,
        },
        {
          label: "Camera Editor",
          click: listeners.onCameraEditor,
        },
        {
          label: "Lighting Editor",
          click: listeners.onLightingEditor,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Duplicate Scene" },
            { label: "Merge Scenes" },
            { label: "Scene Templates" },
            { label: "Batch Edit Scenes" },
            { label: "Scene Statistics" },
          ],
        },
      ],
    },

    // ========================================
    // ACTORS MENU
    // ========================================
    {
      label: "Actors",
      submenu: [
        {
          label: "Actor Manager",
          accelerator: "CommandOrControl+Shift+M",
          click: listeners.onActorManager,
        },
        {
          label: "Behavior Editor",
          click: listeners.onActorBehaviorEditor,
        },
        { type: "separator" },
        {
          label: "Pathfinding Editor",
          click: listeners.onPathfindingEditor,
        },
        {
          label: "AI Editor",
          click: listeners.onAIEditor,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Create Actor Template" },
            { label: "Batch Edit Actors" },
            { label: "Actor Statistics" },
            { label: "Find Unused Actors" },
            { label: "Actor Dependencies" },
          ],
        },
      ],
    },

    // ========================================
    // SCRIPTING MENU
    // ========================================
    {
      label: "Scripting",
      submenu: [
        {
          label: "Visual Script Editor",
          accelerator: "CommandOrControl+K",
          click: listeners.onVisualScriptEditor,
        },
        {
          label: "Custom Event Editor",
          accelerator: "CommandOrControl+Shift+K",
          click: listeners.onCustomEventEditor,
        },
        { type: "separator" },
        {
          label: "Script Library",
          click: listeners.onScriptLibrary,
        },
        {
          label: "Script Debugger",
          accelerator: "F9",
          click: listeners.onScriptDebugger,
        },
        {
          label: "Script Profiler",
          accelerator: "F10",
          click: listeners.onScriptProfiler,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Find Script References" },
            { label: "Optimize Scripts" },
            { label: "Script Templates" },
            { label: "Export Scripts" },
            { label: "Import Scripts" },
          ],
        },
      ],
    },

    // ========================================
    // AUDIO MENU
    // ========================================
    {
      label: "Audio",
      submenu: [
        {
          label: "Music Composer",
          accelerator: "CommandOrControl+U",
          click: listeners.onMusicComposer,
        },
        {
          label: "Sound Effect Editor",
          accelerator: "CommandOrControl+Shift+U",
          click: listeners.onSoundEffectEditor,
        },
        { type: "separator" },
        {
          label: "Audio Mixer",
          click: listeners.onAudioMixer,
        },
        {
          label: "Waveform Editor",
          click: listeners.onWaveformEditor,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Convert to GB Format" },
            { label: "Optimize Audio" },
            { label: "Batch Convert" },
            { label: "Audio Statistics" },
            { label: "Test Audio" },
          ],
        },
      ],
    },

    // ========================================
    // UI MENU
    // ========================================
    {
      label: "UI",
      submenu: [
        {
          label: "Dialogue Editor",
          accelerator: "CommandOrControl+D",
          click: listeners.onDialogueEditor,
        },
        {
          label: "Menu Designer",
          click: listeners.onMenuDesigner,
        },
        {
          label: "HUD Editor",
          click: listeners.onHUDEditor,
        },
        {
          label: "Font Editor",
          click: listeners.onFontEditor,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "UI Templates" },
            { label: "Text Localization" },
            { label: "UI Preview" },
            { label: "Export UI" },
          ],
        },
      ],
    },

    // ========================================
    // BUILD MENU
    // ========================================
    {
      label: "Build",
      submenu: [
        {
          label: "Quick Build",
          accelerator: "F7",
          click: listeners.onQuickBuild,
        },
        {
          label: "Build and Run",
          accelerator: "CommandOrControl+F7",
        },
        {
          label: "Build Settings",
          click: listeners.onBuildSettings,
        },
        { type: "separator" },
        {
          label: "ROM Optimizer",
          click: listeners.onROMOptimizer,
        },
        {
          label: "Emulator Settings",
          click: listeners.onEmulatorSettings,
        },
        { type: "separator" },
        {
          label: "Export",
          submenu: [
            { label: "Export ROM" },
            { label: "Export Web Build" },
            { label: "Export Pocket" },
            { label: "Export Source Code" },
            { label: "Export Assets" },
          ],
        },
      ],
    },

    // ========================================
    // DEBUG MENU
    // ========================================
    {
      label: "Debug",
      submenu: [
        {
          label: "Memory Viewer",
          accelerator: "F11",
          click: listeners.onMemoryViewer,
        },
        {
          label: "Performance Profiler",
          accelerator: "F12",
          click: listeners.onPerformanceProfiler,
        },
        { type: "separator" },
        {
          label: "Tile Viewer",
          click: listeners.onTileViewer,
        },
        {
          label: "Sprite Viewer",
          click: listeners.onSpriteViewer,
        },
        {
          label: "VRAM Viewer",
          click: listeners.onVRAMViewer,
        },
        { type: "separator" },
        {
          label: "Breakpoint Manager",
          click: listeners.onBreakpointManager,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Watch Variables" },
            { label: "Call Stack" },
            { label: "CPU Registers" },
            { label: "Disassembler" },
            { label: "Log Console" },
          ],
        },
      ],
    },

    // ========================================
    // PROJECT MENU
    // ========================================
    {
      label: "Project",
      submenu: [
        {
          label: "Project Settings",
          accelerator: "CommandOrControl+,",
          click: listeners.onProjectSettings,
        },
        { type: "separator" },
        {
          label: "Variable Manager",
          accelerator: "CommandOrControl+Shift+V",
          click: listeners.onVariableManager,
        },
        {
          label: "Constant Manager",
          click: listeners.onConstantManager,
        },
        {
          label: "Prefab Manager",
          click: listeners.onPrefabManager,
        },
        {
          label: "Template Manager",
          click: listeners.onTemplateManager,
        },
        { type: "separator" },
        {
          label: "Tools",
          submenu: [
            { label: "Project Statistics" },
            { label: "Dependency Graph" },
            { label: "Find Unused Assets" },
            { label: "Validate Project" },
            { label: "Clean Project" },
          ],
        },
      ],
    },

    // ========================================
    // WINDOW MENU
    // ========================================
    {
      label: "Window",
      submenu: [
        {
          label: "Layout",
          submenu: [
            {
              label: "Save Layout...",
              click: listeners.onLayoutSave,
            },
            {
              label: "Load Layout...",
              click: listeners.onLayoutLoad,
            },
            {
              label: "Reset Layout",
              accelerator: "CommandOrControl+Shift+L",
              click: listeners.onLayoutReset,
            },
            { type: "separator" },
            { label: "Default Layout" },
            { label: "Scripting Layout" },
            { label: "Art Layout" },
            { label: "Audio Layout" },
            { label: "Debug Layout" },
          ],
        },
        { type: "separator" },
        {
          label: "Panels",
          submenu: [
            { label: "Scene Hierarchy", type: "checkbox", checked: true },
            { label: "Properties", type: "checkbox", checked: true },
            { label: "Asset Browser", type: "checkbox", checked: true },
            { label: "Console", type: "checkbox", checked: true },
            { label: "Timeline", type: "checkbox", checked: false },
            { label: "Debugger", type: "checkbox", checked: false },
            { label: "Profiler", type: "checkbox", checked: false },
          ],
        },
        { type: "separator" },
        {
          label: "Fullscreen",
          accelerator: "F11",
          click: listeners.onFullscreen,
        },
        { type: "separator" },
        { role: "minimize" },
        { role: "zoom" },
      ],
    },

    // ========================================
    // HELP MENU
    // ========================================
    {
      label: "Help",
      submenu: [
        {
          label: "Documentation",
          accelerator: "F1",
          click: listeners.onDocumentation,
        },
        {
          label: "Tutorials",
          click: listeners.onTutorials,
        },
        {
          label: "API Reference",
          click: listeners.onAPIReference,
        },
        { type: "separator" },
        {
          label: "Community",
          submenu: [
            {
              label: "Discord",
              click: listeners.onCommunity,
            },
            { label: "Forums" },
            { label: "GitHub" },
            { label: "Twitter" },
          ],
        },
        { type: "separator" },
        {
          label: "Report Bug",
          click: listeners.onReportBug,
        },
        {
          label: "Check for Updates",
        },
        { type: "separator" },
        { label: "About GB Studio" },
      ],
    },
  ];
};

export default createEnhancedMenus;
