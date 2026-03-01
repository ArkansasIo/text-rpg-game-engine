import { ThemeInterface } from "./ThemeInterface";

/**
 * Unreal Engine 5 Inspired Theme
 * Based on UE5's dark, professional interface with blue accents
 */
const unrealTheme: ThemeInterface = {
  name: "Unreal Engine 5",
  type: "dark",
  typography: {
    fontSize: "11px",
    menuFontSize: "12px",
    toolbarFontSize: "13px",
  },
  colors: {
    // Primary UE5 colors
    highlight: "#0091ff", // UE5 signature blue
    highlightText: "#ffffff",
    text: "#d4d4d4", // Slightly brighter text
    background: "#1e1e1e", // Main dark background
    secondaryText: "#969696",
    
    // Syntax highlighting (UE5 Blueprint style)
    token: {
      variable: "#4fc3f7", // Light blue for variables
      character: "#ce93d8", // Purple for characters
      operator: "#81c784", // Green for operators
      code: "#ffffff",
      function: "#ffd54f", // Yellow for functions
      constant: "#ff8a65", // Orange for constants
    },
    
    // Toolbar (top bar)
    toolbar: {
      background: "linear-gradient(to bottom, #2d2d30 0%, #1e1e1e 100%)",
      border: "#0d0d0d",
      inactiveBackground: "#252526",
      inactiveBorder: "#0d0d0d",
      textShadow: "0 1px 0 rgba(0, 0, 0, 0.5)",
      button: {
        border: "#3f3f46",
      },
    },
    
    // Buttons (UE5 style)
    button: {
      background: "linear-gradient(to bottom, #3f3f46 0%, #2d2d30 100%)",
      border: "#0d0d0d",
      activeBackground: "#0091ff",
      text: "#d4d4d4",
      nestedBackground: "#252526",
      nestedActiveBackground: "#2d2d30",
    },
    
    // Context menus
    menu: {
      background: "#252526",
      hoverBackground: "#2d2d30",
      activeBackground: "#0091ff",
      divider: "#3f3f46",
      boxShadow: "0 4px 16px rgba(0, 0, 0, 0.8)",
    },
    
    // Input fields
    input: {
      background: "#1e1e1e",
      hoverBackground: "#252526",
      activeBackground: "#1e1e1e",
      text: "#d4d4d4",
      border: "#3f3f46",
    },
    
    // Brackets
    brackets: {
      color: "#0d0d0d",
      hoverBackground: "#2d2d30",
    },
    
    // Cards
    card: {
      background: "#252526",
      text: "#d4d4d4",
      border: "#0d0d0d",
      divider: "#3f3f46",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.6)",
    },
    
    // Sidebar (left panel)
    sidebar: {
      background: "#1e1e1e",
      border: "#0d0d0d",
      well: {
        background: "#252526",
        boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.5)",
        hoverBackground: "#2d2d30",
      },
      header: {
        background: "#2d2d30",
        activeBackground: "#0091ff",
        border: "#3f3f46",
        text: "#d4d4d4",
      },
    },
    
    // Panels (general)
    panel: {
      background: "#1e1e1e",
      border: "#0d0d0d",
      divider: "#3f3f46",
      text: "#d4d4d4",
      icon: "#969696",
      selectedIcon: "#0091ff",
      selectedBackground: "#2d2d30",
      activeBackground: "#252526",
      hoverBackground: "#2d2d30",
    },
    
    // Document/viewport area
    document: {
      background: "#252526",
    },
    
    // Lists
    list: {
      text: "#d4d4d4",
      icon: "#969696",
      selectedBackground: "#2d2d30",
      activeBackground: "#0091ff",
    },
    
    // Tabs (UE5 style tabs)
    tabs: {
      background: "linear-gradient(0deg, #1e1e1e 0%, #252526 100%)",
      selectedBackground: "#2d2d30",
      secondaryBackground: "#1e1e1e",
      border: "#0d0d0d",
    },
    
    // Scripting/Blueprint area
    scripting: {
      tabs: {
        background: "#1e1e1e",
      },
      header: {
        text: "#ffffff",
        background: "linear-gradient(0deg, #2d2d30, #3f3f46)",
        nest1Background: "linear-gradient(0deg, #1565c0, #1976d2)", // Blue
        nest2Background: "linear-gradient(0deg, #00695c, #00897b)", // Teal
        nest3Background: "linear-gradient(0deg, #558b2f, #689f38)", // Green
        nest4Background: "linear-gradient(0deg, #6a1b9a, #7b1fa2)", // Purple
        commentBackground: "linear-gradient(0deg, #558b2f, #689f38)",
        disabledBackground: "linear-gradient(0deg, #c62828, #d32f2f)",
      },
      branch: {
        nest1Background: "#1565c0",
        nest2Background: "#00695c",
        nest3Background: "#558b2f",
        nest4Background: "#6a1b9a",
      },
      form: {
        background: "#252526",
      },
      children: {
        nest1Border: "#42a5f5",
        nest1Text: "#42a5f5",
        nest2Border: "#26a69a",
        nest2Text: "#26a69a",
        nest3Border: "#9ccc65",
        nest3Text: "#9ccc65",
        nest4Border: "#ab47bc",
        nest4Text: "#ab47bc",
      },
      placeholder: {
        background: "#1e1e1e",
      },
    },
    
    // Tracker/sequencer (like UE5 sequencer)
    tracker: {
      background: "#1e1e1e",
      activeBackground: "#2d2d30",
      border: "#0d0d0d",
      text: "#d4d4d4",
      note: "#0091ff",
      instrument: "#ab47bc",
      effectCode: "#ff6e40",
      effectParam: "#ffd740",
      rollCell: {
        border: "#3f3f4644",
      },
    },
    
    // Prefabs
    prefab: {
      background: "#0277bd",
      text: "#ffffff",
      button: {
        background: "#0288d1",
        hoverBackground: "#039be5",
        text: "#ffffff",
      },
    },
  },
  borderRadius: 2, // UE5 uses sharper corners
};

export default unrealTheme;
