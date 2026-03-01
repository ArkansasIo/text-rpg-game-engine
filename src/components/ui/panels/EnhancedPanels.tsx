/**
 * Enhanced Panel System
 * Unreal Engine 5-inspired panel layout with dockable windows
 */

import React from "react";
import styled from "styled-components";

// ========================================
// PANEL DEFINITIONS
// ========================================

export interface PanelConfig {
  id: string;
  title: string;
  icon?: string;
  defaultPosition: "left" | "right" | "bottom" | "center";
  defaultSize?: { width?: number; height?: number };
  minSize?: { width?: number; height?: number };
  resizable?: boolean;
  closable?: boolean;
  collapsible?: boolean;
  tabs?: PanelTab[];
}

export interface PanelTab {
  id: string;
  label: string;
  icon?: string;
  content?: React.ReactNode;
}

// ========================================
// PANEL CONFIGURATIONS
// ========================================

export const defaultPanels: PanelConfig[] = [
  // LEFT SIDEBAR PANELS
  {
    id: "scene-hierarchy",
    title: "Scene Hierarchy",
    icon: "list",
    defaultPosition: "left",
    defaultSize: { width: 300 },
    minSize: { width: 200 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "scenes", label: "Scenes", icon: "map" },
      { id: "actors", label: "Actors", icon: "users" },
      { id: "triggers", label: "Triggers", icon: "zap" },
    ],
  },
  {
    id: "asset-browser",
    title: "Asset Browser",
    icon: "folder",
    defaultPosition: "left",
    defaultSize: { width: 300 },
    minSize: { width: 200 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "sprites", label: "Sprites", icon: "image" },
      { id: "backgrounds", label: "Backgrounds", icon: "layout" },
      { id: "music", label: "Music", icon: "music" },
      { id: "sounds", label: "Sounds", icon: "volume-2" },
      { id: "fonts", label: "Fonts", icon: "type" },
    ],
  },

  // RIGHT SIDEBAR PANELS
  {
    id: "properties",
    title: "Properties",
    icon: "sliders",
    defaultPosition: "right",
    defaultSize: { width: 350 },
    minSize: { width: 250 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "details", label: "Details", icon: "info" },
      { id: "transform", label: "Transform", icon: "move" },
      { id: "appearance", label: "Appearance", icon: "eye" },
    ],
  },
  {
    id: "script-editor",
    title: "Script Editor",
    icon: "code",
    defaultPosition: "right",
    defaultSize: { width: 400 },
    minSize: { width: 300 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "events", label: "Events", icon: "zap" },
      { id: "variables", label: "Variables", icon: "database" },
      { id: "custom", label: "Custom", icon: "tool" },
    ],
  },

  // BOTTOM PANELS
  {
    id: "console",
    title: "Console",
    icon: "terminal",
    defaultPosition: "bottom",
    defaultSize: { height: 200 },
    minSize: { height: 100 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "output", label: "Output", icon: "file-text" },
      { id: "errors", label: "Errors", icon: "alert-circle" },
      { id: "warnings", label: "Warnings", icon: "alert-triangle" },
      { id: "log", label: "Log", icon: "list" },
    ],
  },
  {
    id: "timeline",
    title: "Timeline",
    icon: "film",
    defaultPosition: "bottom",
    defaultSize: { height: 250 },
    minSize: { height: 150 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "animation", label: "Animation", icon: "play" },
      { id: "sequencer", label: "Sequencer", icon: "film" },
    ],
  },

  // CENTER PANEL (Main Viewport)
  {
    id: "viewport",
    title: "Viewport",
    icon: "maximize",
    defaultPosition: "center",
    resizable: false,
    closable: false,
    collapsible: false,
    tabs: [
      { id: "scene", label: "Scene", icon: "map" },
      { id: "sprite", label: "Sprite", icon: "image" },
      { id: "background", label: "Background", icon: "layout" },
      { id: "preview", label: "Preview", icon: "eye" },
    ],
  },
];

// ========================================
// ADDITIONAL PANELS (Can be opened)
// ========================================

export const additionalPanels: PanelConfig[] = [
  {
    id: "debugger",
    title: "Debugger",
    icon: "bug",
    defaultPosition: "bottom",
    defaultSize: { height: 300 },
    minSize: { height: 200 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "breakpoints", label: "Breakpoints", icon: "circle" },
      { id: "watch", label: "Watch", icon: "eye" },
      { id: "callstack", label: "Call Stack", icon: "layers" },
      { id: "memory", label: "Memory", icon: "cpu" },
    ],
  },
  {
    id: "profiler",
    title: "Profiler",
    icon: "activity",
    defaultPosition: "bottom",
    defaultSize: { height: 300 },
    minSize: { height: 200 },
    resizable: true,
    closable: true,
    collapsible: true,
    tabs: [
      { id: "performance", label: "Performance", icon: "trending-up" },
      { id: "memory-usage", label: "Memory", icon: "cpu" },
      { id: "frame-time", label: "Frame Time", icon: "clock" },
    ],
  },
  {
    id: "tile-viewer",
    title: "Tile Viewer",
    icon: "grid",
    defaultPosition: "right",
    defaultSize: { width: 300 },
    minSize: { width: 250 },
    resizable: true,
    closable: true,
    collapsible: true,
  },
  {
    id: "sprite-viewer",
    title: "Sprite Viewer",
    icon: "image",
    defaultPosition: "right",
    defaultSize: { width: 300 },
    minSize: { width: 250 },
    resizable: true,
    closable: true,
    collapsible: true,
  },
  {
    id: "palette-editor",
    title: "Palette Editor",
    icon: "droplet",
    defaultPosition: "right",
    defaultSize: { width: 300 },
    minSize: { width: 250 },
    resizable: true,
    closable: true,
    collapsible: true,
  },
  {
    id: "animation-editor",
    title: "Animation Editor",
    icon: "play-circle",
    defaultPosition: "bottom",
    defaultSize: { height: 300 },
    minSize: { height: 200 },
    resizable: true,
    closable: true,
    collapsible: true,
  },
  {
    id: "music-composer",
    title: "Music Composer",
    icon: "music",
    defaultPosition: "center",
    resizable: true,
    closable: true,
    collapsible: false,
  },
  {
    id: "dialogue-editor",
    title: "Dialogue Editor",
    icon: "message-square",
    defaultPosition: "center",
    resizable: true,
    closable: true,
    collapsible: false,
  },
];

// ========================================
// STYLED COMPONENTS
// ========================================

const PanelContainer = styled.div<{ position: string }>`
  display: flex;
  flex-direction: column;
  background: ${(props) => props.theme.colors.panel.background};
  border: 1px solid ${(props) => props.theme.colors.panel.border};
  border-radius: ${(props) => props.theme.borderRadius}px;
  overflow: hidden;
  height: 100%;
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: ${(props) => props.theme.colors.sidebar.header.background};
  border-bottom: 1px solid ${(props) => props.theme.colors.panel.border};
  color: ${(props) => props.theme.colors.panel.text};
  font-size: ${(props) => props.theme.typography.fontSize};
  font-weight: 600;
  user-select: none;
  cursor: move;
`;

const PanelTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PanelActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const PanelButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  border-radius: ${(props) => props.theme.borderRadius}px;
  color: ${(props) => props.theme.colors.panel.icon};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: ${(props) => props.theme.colors.panel.hoverBackground};
    color: ${(props) => props.theme.colors.panel.selectedIcon};
  }
`;

const PanelTabs = styled.div`
  display: flex;
  align-items: center;
  background: ${(props) => props.theme.colors.tabs.background};
  border-bottom: 1px solid ${(props) => props.theme.colors.panel.border};
  overflow-x: auto;
  overflow-y: hidden;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.panel.border};
    border-radius: 2px;
  }
`;

const PanelTab = styled.button<{ active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: ${(props) =>
    props.active
      ? props.theme.colors.tabs.selectedBackground
      : "transparent"};
  border: none;
  border-bottom: 2px solid
    ${(props) =>
      props.active ? props.theme.colors.highlight : "transparent"};
  color: ${(props) =>
    props.active
      ? props.theme.colors.text
      : props.theme.colors.secondaryText};
  font-size: ${(props) => props.theme.typography.fontSize};
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  &:hover {
    background: ${(props) => props.theme.colors.panel.hoverBackground};
    color: ${(props) => props.theme.colors.text};
  }
`;

const PanelContent = styled.div`
  flex: 1;
  overflow: auto;
  padding: 12px;

  &::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.panel.border};
    border-radius: 4px;
  }

  &::-webkit-scrollbar-track {
    background: ${(props) => props.theme.colors.panel.background};
  }
`;

// ========================================
// PANEL COMPONENT
// ========================================

interface PanelProps {
  config: PanelConfig;
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  onClose?: () => void;
  onCollapse?: () => void;
  children?: React.ReactNode;
}

export const Panel: React.FC<PanelProps> = ({
  config,
  activeTab,
  onTabChange,
  onClose,
  onCollapse,
  children,
}) => {
  const [currentTab, setCurrentTab] = React.useState(
    activeTab || config.tabs?.[0]?.id || ""
  );

  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    onTabChange?.(tabId);
  };

  return (
    <PanelContainer position={config.defaultPosition}>
      <PanelHeader>
        <PanelTitle>
          {config.icon && <span className={`icon-${config.icon}`} />}
          <span>{config.title}</span>
        </PanelTitle>
        <PanelActions>
          {config.collapsible && (
            <PanelButton onClick={onCollapse} title="Collapse">
              <span className="icon-minimize-2" />
            </PanelButton>
          )}
          {config.closable && (
            <PanelButton onClick={onClose} title="Close">
              <span className="icon-x" />
            </PanelButton>
          )}
        </PanelActions>
      </PanelHeader>

      {config.tabs && config.tabs.length > 0 && (
        <PanelTabs>
          {config.tabs.map((tab) => (
            <PanelTab
              key={tab.id}
              active={currentTab === tab.id}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.icon && <span className={`icon-${tab.icon}`} />}
              <span>{tab.label}</span>
            </PanelTab>
          ))}
        </PanelTabs>
      )}

      <PanelContent>{children}</PanelContent>
    </PanelContainer>
  );
};

// ========================================
// LAYOUT PRESETS
// ========================================

export interface LayoutPreset {
  id: string;
  name: string;
  description: string;
  panels: string[]; // Panel IDs to show
}

export const layoutPresets: LayoutPreset[] = [
  {
    id: "default",
    name: "Default Layout",
    description: "Standard layout for general development",
    panels: [
      "scene-hierarchy",
      "asset-browser",
      "properties",
      "script-editor",
      "console",
      "viewport",
    ],
  },
  {
    id: "scripting",
    name: "Scripting Layout",
    description: "Optimized for script editing and debugging",
    panels: [
      "scene-hierarchy",
      "script-editor",
      "properties",
      "debugger",
      "console",
      "viewport",
    ],
  },
  {
    id: "art",
    name: "Art Layout",
    description: "Focused on sprite and background editing",
    panels: [
      "asset-browser",
      "palette-editor",
      "tile-viewer",
      "sprite-viewer",
      "properties",
      "viewport",
    ],
  },
  {
    id: "audio",
    name: "Audio Layout",
    description: "Music composition and sound design",
    panels: [
      "asset-browser",
      "music-composer",
      "properties",
      "timeline",
      "console",
    ],
  },
  {
    id: "debug",
    name: "Debug Layout",
    description: "Full debugging and profiling tools",
    panels: [
      "scene-hierarchy",
      "debugger",
      "profiler",
      "console",
      "memory-viewer",
      "viewport",
    ],
  },
];

export default Panel;
