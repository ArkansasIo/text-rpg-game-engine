/**
 * Enhanced Toolbar System
 * Unreal Engine 5-inspired toolbar with comprehensive Game Boy tools
 */

import React from "react";
import styled from "styled-components";

// ========================================
// TOOLBAR DEFINITIONS
// ========================================

export interface ToolbarButton {
  id: string;
  label: string;
  icon?: string;
  tooltip?: string;
  shortcut?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "dropdown" | "toggle" | "separator";
  children?: ToolbarButton[];
}

export interface ToolbarSection {
  id: string;
  label: string;
  buttons: ToolbarButton[];
}

// ========================================
// MAIN TOOLBAR CONFIGURATION
// ========================================

export const mainToolbarSections: ToolbarSection[] = [
  // File Operations
  {
    id: "file",
    label: "File",
    buttons: [
      {
        id: "new",
        label: "New",
        icon: "file-plus",
        tooltip: "New Project (Ctrl+N)",
        shortcut: "Ctrl+N",
      },
      {
        id: "open",
        label: "Open",
        icon: "folder-open",
        tooltip: "Open Project (Ctrl+O)",
        shortcut: "Ctrl+O",
      },
      {
        id: "save",
        label: "Save",
        icon: "save",
        tooltip: "Save Project (Ctrl+S)",
        shortcut: "Ctrl+S",
      },
      { id: "sep1", label: "", type: "separator" },
      {
        id: "import",
        label: "Import",
        icon: "download",
        tooltip: "Import Assets",
        type: "dropdown",
        children: [
          { id: "import-sprite", label: "Import Sprite..." },
          { id: "import-background", label: "Import Background..." },
          { id: "import-music", label: "Import Music..." },
          { id: "import-sound", label: "Import Sound..." },
        ],
      },
    ],
  },

  // Edit Operations
  {
    id: "edit",
    label: "Edit",
    buttons: [
      {
        id: "undo",
        label: "Undo",
        icon: "undo",
        tooltip: "Undo (Ctrl+Z)",
        shortcut: "Ctrl+Z",
      },
      {
        id: "redo",
        label: "Redo",
        icon: "redo",
        tooltip: "Redo (Ctrl+Shift+Z)",
        shortcut: "Ctrl+Shift+Z",
      },
      { id: "sep2", label: "", type: "separator" },
      {
        id: "cut",
        label: "Cut",
        icon: "scissors",
        tooltip: "Cut (Ctrl+X)",
        shortcut: "Ctrl+X",
      },
      {
        id: "copy",
        label: "Copy",
        icon: "copy",
        tooltip: "Copy (Ctrl+C)",
        shortcut: "Ctrl+C",
      },
      {
        id: "paste",
        label: "Paste",
        icon: "clipboard",
        tooltip: "Paste (Ctrl+V)",
        shortcut: "Ctrl+V",
      },
    ],
  },

  // Build & Run
  {
    id: "build",
    label: "Build",
    buttons: [
      {
        id: "play",
        label: "Play",
        icon: "play",
        tooltip: "Run Game (Ctrl+B)",
        shortcut: "Ctrl+B",
      },
      {
        id: "build-rom",
        label: "Build",
        icon: "package",
        tooltip: "Build ROM (F7)",
        shortcut: "F7",
      },
      {
        id: "export",
        label: "Export",
        icon: "upload",
        tooltip: "Export Project",
        type: "dropdown",
        children: [
          { id: "export-rom", label: "Export ROM" },
          { id: "export-web", label: "Export Web" },
          { id: "export-pocket", label: "Export Pocket" },
        ],
      },
    ],
  },

  // View Tools
  {
    id: "view",
    label: "View",
    buttons: [
      {
        id: "grid",
        label: "Grid",
        icon: "grid",
        tooltip: "Toggle Grid",
        type: "toggle",
      },
      {
        id: "collisions",
        label: "Collisions",
        icon: "shield",
        tooltip: "Show Collisions",
        type: "toggle",
      },
      {
        id: "connections",
        label: "Connections",
        icon: "link",
        tooltip: "Show Connections",
        type: "toggle",
      },
      { id: "sep3", label: "", type: "separator" },
      {
        id: "zoom-in",
        label: "Zoom In",
        icon: "zoom-in",
        tooltip: "Zoom In (Ctrl++)",
        shortcut: "Ctrl++",
      },
      {
        id: "zoom-out",
        label: "Zoom Out",
        icon: "zoom-out",
        tooltip: "Zoom Out (Ctrl+-)",
        shortcut: "Ctrl+-",
      },
      {
        id: "zoom-reset",
        label: "Reset",
        icon: "maximize",
        tooltip: "Reset Zoom (Ctrl+0)",
        shortcut: "Ctrl+0",
      },
    ],
  },
];

// ========================================
// SPRITE EDITOR TOOLBAR
// ========================================

export const spriteToolbarSections: ToolbarSection[] = [
  {
    id: "sprite-tools",
    label: "Tools",
    buttons: [
      { id: "pencil", label: "Pencil", icon: "edit", tooltip: "Pencil Tool (P)" },
      { id: "eraser", label: "Eraser", icon: "eraser", tooltip: "Eraser (E)" },
      { id: "fill", label: "Fill", icon: "droplet", tooltip: "Fill Tool (F)" },
      { id: "picker", label: "Picker", icon: "eye-dropper", tooltip: "Color Picker (I)" },
      { id: "sep1", label: "", type: "separator" },
      { id: "select", label: "Select", icon: "square", tooltip: "Selection Tool (S)" },
      { id: "move", label: "Move", icon: "move", tooltip: "Move Tool (M)" },
    ],
  },
  {
    id: "sprite-edit",
    label: "Edit",
    buttons: [
      { id: "flip-h", label: "Flip H", icon: "arrows-h", tooltip: "Flip Horizontal" },
      { id: "flip-v", label: "Flip V", icon: "arrows-v", tooltip: "Flip Vertical" },
      { id: "rotate", label: "Rotate", icon: "rotate-cw", tooltip: "Rotate 90°" },
      { id: "sep2", label: "", type: "separator" },
      { id: "clear", label: "Clear", icon: "trash", tooltip: "Clear Frame" },
    ],
  },
  {
    id: "sprite-animation",
    label: "Animation",
    buttons: [
      { id: "play-anim", label: "Play", icon: "play", tooltip: "Play Animation" },
      { id: "stop-anim", label: "Stop", icon: "square", tooltip: "Stop Animation" },
      { id: "prev-frame", label: "Prev", icon: "chevron-left", tooltip: "Previous Frame" },
      { id: "next-frame", label: "Next", icon: "chevron-right", tooltip: "Next Frame" },
      { id: "add-frame", label: "Add", icon: "plus", tooltip: "Add Frame" },
    ],
  },
];

// ========================================
// BACKGROUND EDITOR TOOLBAR
// ========================================

export const backgroundToolbarSections: ToolbarSection[] = [
  {
    id: "bg-tools",
    label: "Tools",
    buttons: [
      { id: "tile-brush", label: "Brush", icon: "edit", tooltip: "Tile Brush (B)" },
      { id: "tile-fill", label: "Fill", icon: "droplet", tooltip: "Tile Fill (F)" },
      { id: "tile-picker", label: "Picker", icon: "eye-dropper", tooltip: "Tile Picker (I)" },
      { id: "sep1", label: "", type: "separator" },
      { id: "collision", label: "Collision", icon: "shield", tooltip: "Collision Tool (C)" },
      { id: "trigger", label: "Trigger", icon: "zap", tooltip: "Trigger Tool (T)" },
    ],
  },
  {
    id: "bg-view",
    label: "View",
    buttons: [
      { id: "show-grid", label: "Grid", icon: "grid", tooltip: "Show Grid", type: "toggle" },
      { id: "show-tiles", label: "Tiles", icon: "layout", tooltip: "Show Tiles", type: "toggle" },
      { id: "show-collision", label: "Collision", icon: "shield", tooltip: "Show Collision", type: "toggle" },
    ],
  },
];

// ========================================
// SCENE EDITOR TOOLBAR
// ========================================

export const sceneToolbarSections: ToolbarSection[] = [
  {
    id: "scene-tools",
    label: "Tools",
    buttons: [
      { id: "select", label: "Select", icon: "mouse-pointer", tooltip: "Select Tool (V)" },
      { id: "add-actor", label: "Actor", icon: "user", tooltip: "Add Actor (A)" },
      { id: "add-trigger", label: "Trigger", icon: "zap", tooltip: "Add Trigger (T)" },
      { id: "add-region", label: "Region", icon: "square", tooltip: "Add Region (R)" },
      { id: "sep1", label: "", type: "separator" },
      { id: "camera", label: "Camera", icon: "camera", tooltip: "Camera Tool (C)" },
    ],
  },
  {
    id: "scene-view",
    label: "View",
    buttons: [
      { id: "show-actors", label: "Actors", icon: "users", tooltip: "Show Actors", type: "toggle" },
      { id: "show-triggers", label: "Triggers", icon: "zap", tooltip: "Show Triggers", type: "toggle" },
      { id: "show-paths", label: "Paths", icon: "git-branch", tooltip: "Show Paths", type: "toggle" },
      { id: "show-camera", label: "Camera", icon: "camera", tooltip: "Show Camera Bounds", type: "toggle" },
    ],
  },
];

// ========================================
// SCRIPT EDITOR TOOLBAR
// ========================================

export const scriptToolbarSections: ToolbarSection[] = [
  {
    id: "script-edit",
    label: "Edit",
    buttons: [
      { id: "add-event", label: "Add Event", icon: "plus", tooltip: "Add Event (Ctrl+E)" },
      { id: "delete-event", label: "Delete", icon: "trash", tooltip: "Delete Event (Del)" },
      { id: "sep1", label: "", type: "separator" },
      { id: "copy-event", label: "Copy", icon: "copy", tooltip: "Copy Event" },
      { id: "paste-event", label: "Paste", icon: "clipboard", tooltip: "Paste Event" },
    ],
  },
  {
    id: "script-debug",
    label: "Debug",
    buttons: [
      { id: "breakpoint", label: "Breakpoint", icon: "circle", tooltip: "Toggle Breakpoint (F9)" },
      { id: "step-over", label: "Step", icon: "arrow-right", tooltip: "Step Over (F10)" },
      { id: "continue", label: "Continue", icon: "play", tooltip: "Continue (F5)" },
    ],
  },
  {
    id: "script-view",
    label: "View",
    buttons: [
      { id: "collapse-all", label: "Collapse", icon: "minimize-2", tooltip: "Collapse All" },
      { id: "expand-all", label: "Expand", icon: "maximize-2", tooltip: "Expand All" },
      { id: "sep2", label: "", type: "separator" },
      { id: "find", label: "Find", icon: "search", tooltip: "Find in Scripts (Ctrl+F)" },
    ],
  },
];

// ========================================
// STYLED COMPONENTS
// ========================================

const ToolbarContainer = styled.div`
  display: flex;
  align-items: center;
  background: ${(props) => props.theme.colors.toolbar.background};
  border-bottom: 1px solid ${(props) => props.theme.colors.toolbar.border};
  padding: 4px 8px;
  gap: 8px;
  height: 40px;
  user-select: none;
`;

const ToolbarSectionWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  border-right: 1px solid ${(props) => props.theme.colors.toolbar.border};

  &:last-child {
    border-right: none;
  }
`;

const ToolbarButtonWrapper = styled.button<{ active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  background: ${(props) =>
    props.active ? props.theme.colors.button.activeBackground : "transparent"};
  border: 1px solid
    ${(props) =>
      props.active
        ? props.theme.colors.button.border
        : "transparent"};
  border-radius: ${(props) => props.theme.borderRadius}px;
  color: ${(props) => props.theme.colors.button.text};
  font-size: ${(props) => props.theme.typography.toolbarFontSize};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover:not(:disabled) {
    background: ${(props) => props.theme.colors.button.activeBackground};
    border-color: ${(props) => props.theme.colors.button.border};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
  }
`;

const ToolbarSeparator = styled.div`
  width: 1px;
  height: 24px;
  background: ${(props) => props.theme.colors.toolbar.border};
  margin: 0 4px;
`;

const ToolbarLabel = styled.span`
  margin-left: 6px;
  font-size: ${(props) => props.theme.typography.toolbarFontSize};
`;

// ========================================
// TOOLBAR COMPONENTS
// ========================================

interface ToolbarProps {
  sections: ToolbarSection[];
  onButtonClick?: (buttonId: string) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ sections, onButtonClick }) => {
  return (
    <ToolbarContainer>
      {sections.map((section) => (
        <ToolbarSectionWrapper key={section.id}>
          {section.buttons.map((button) => {
            if (button.type === "separator") {
              return <ToolbarSeparator key={button.id} />;
            }

            return (
              <ToolbarButtonWrapper
                key={button.id}
                onClick={() => onButtonClick?.(button.id)}
                disabled={button.disabled}
                title={button.tooltip}
              >
                {button.icon && <span className={`icon-${button.icon}`} />}
                {button.label && <ToolbarLabel>{button.label}</ToolbarLabel>}
              </ToolbarButtonWrapper>
            );
          })}
        </ToolbarSectionWrapper>
      ))}
    </ToolbarContainer>
  );
};

export default Toolbar;
