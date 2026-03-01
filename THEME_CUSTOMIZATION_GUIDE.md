# Theme Customization Guide

## Understanding the Theme Structure

The Unreal Engine 5 theme is built using a comprehensive color system. Here's how to customize it to your preferences.

## Color Palette Presets

### Option 1: Darker Unreal (More Contrast)
```typescript
// In unrealTheme.ts, change:
background: "#141414",  // Even darker
panel: {
  background: "#0d0d0d",
}
```

### Option 2: Warmer Unreal (Less Blue)
```typescript
// Change the accent color:
highlight: "#ff8c00",  // Orange accent
highlightText: "#ffffff",
```

### Option 3: Purple Accent (Alternative)
```typescript
// For a purple-themed variant:
highlight: "#9c27b0",  // Purple accent
```

### Option 4: Green Accent (Matrix Style)
```typescript
// For a green-themed variant:
highlight: "#00e676",  // Bright green
```

## Component-Specific Customization

### Toolbar Styling
```typescript
toolbar: {
  background: "linear-gradient(to bottom, #2d2d30 0%, #1e1e1e 100%)",
  // Make it flatter:
  background: "#2d2d30",
  // Or add more depth:
  background: "linear-gradient(to bottom, #3a3a3d 0%, #1e1e1e 100%)",
}
```

### Button Styles
```typescript
button: {
  // Flat buttons:
  background: "#3f3f46",
  // Or glossy buttons:
  background: "linear-gradient(to bottom, #4a4a4f 0%, #2d2d30 100%)",
  // Rounded corners:
  borderRadius: 4,  // Change in main theme object
}
```

### Script Node Colors
```typescript
scripting: {
  header: {
    // Change node header colors:
    nest1Background: "linear-gradient(0deg, #YOUR_COLOR_1, #YOUR_COLOR_2)",
    nest2Background: "linear-gradient(0deg, #YOUR_COLOR_1, #YOUR_COLOR_2)",
    // etc...
  }
}
```

## Popular Color Schemes

### 1. Cyberpunk Theme
```typescript
colors: {
  highlight: "#ff00ff",        // Magenta
  background: "#0a0a0a",       // Almost black
  text: "#00ffff",             // Cyan
  secondaryText: "#ff00ff",    // Magenta
}
```

### 2. Retro Terminal
```typescript
colors: {
  highlight: "#00ff00",        // Green
  background: "#000000",       // Pure black
  text: "#00ff00",             // Green
  secondaryText: "#008800",    // Dark green
}
```

### 3. Soft Dark (Easy on Eyes)
```typescript
colors: {
  highlight: "#64b5f6",        // Soft blue
  background: "#263238",       // Blue-grey
  text: "#eceff1",             // Off-white
  secondaryText: "#90a4ae",    // Grey-blue
}
```

### 4. High Contrast
```typescript
colors: {
  highlight: "#ffeb3b",        // Yellow
  background: "#000000",       // Black
  text: "#ffffff",             // White
  secondaryText: "#bdbdbd",    // Light grey
}
```

## Advanced Customization

### Adding Transparency
```typescript
// Use rgba for transparent elements:
card: {
  background: "rgba(37, 37, 38, 0.95)",  // 95% opacity
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.8)",
}
```

### Custom Gradients
```typescript
// Create depth with gradients:
toolbar: {
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
}
```

### Syntax Highlighting
```typescript
token: {
  variable: "#4fc3f7",   // Variables
  character: "#ce93d8",  // Strings
  operator: "#81c784",   // Operators
  code: "#ffffff",       // Code
  function: "#ffd54f",   // Functions
  constant: "#ff8a65",   // Constants
}
```

## Creating a New Theme from Scratch

1. **Copy the base theme**:
   ```bash
   cp src/components/ui/theme/unrealTheme.ts src/components/ui/theme/myTheme.ts
   ```

2. **Edit your theme**:
   - Change the `name` property
   - Modify colors to your preference
   - Adjust typography if needed

3. **Register in themeManager.ts**:
   ```typescript
   import myTheme from "ui/theme/myTheme";
   
   const themeIds = ["dark", "light", "unreal", "mytheme"] as const;
   
   const themes: Record<ThemeId, ThemeInterface> = {
     light: lightTheme,
     dark: darkTheme,
     unreal: unrealTheme,
     mytheme: myTheme,
   };
   ```

4. **Add menu item in menu.ts**:
   ```typescript
   {
     id: "themeMyTheme",
     label: "My Custom Theme",
     type: "checkbox",
     checked: settings.get(THEME_SETTING_KEY) === "mytheme",
     click() {
       notifyListeners("updateTheme", "mytheme");
     },
   },
   ```

5. **Update main.ts**:
   ```typescript
   setMenuItemChecked("themeMyTheme", value === "mytheme");
   ```

6. **Rebuild**:
   ```bash
   npm run package
   ```

## Tips for Good Themes

### Contrast Ratios
- **Text on background**: Minimum 4.5:1 ratio
- **Important elements**: 7:1 ratio for accessibility
- Use tools like [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Color Psychology
- **Blue**: Professional, trustworthy (Unreal default)
- **Green**: Success, growth
- **Purple**: Creative, luxurious
- **Orange**: Energetic, friendly
- **Red**: Urgent, important (use sparingly)

### Consistency
- Use 2-3 main colors maximum
- Keep similar elements the same color
- Use gradients sparingly
- Maintain consistent spacing

### Testing
Test your theme with:
- Different lighting conditions
- Various screen types
- Long coding sessions
- Different project types

## Color Tools

### Recommended Tools
- **Coolors.co** - Generate color palettes
- **Adobe Color** - Color wheel and harmony rules
- **Paletton** - Advanced color scheme designer
- **Material Design Colors** - Pre-made palettes

### Color Extraction
Extract colors from screenshots:
- **ImageColorPicker.com**
- **ColorZilla** (Browser extension)
- **Sip** (macOS color picker)

## Example: Creating a "Midnight Blue" Theme

```typescript
const midnightBlueTheme: ThemeInterface = {
  name: "Midnight Blue",
  type: "dark",
  typography: {
    fontSize: "11px",
    menuFontSize: "12px",
    toolbarFontSize: "13px",
  },
  colors: {
    highlight: "#2196f3",
    highlightText: "#ffffff",
    text: "#e3f2fd",
    background: "#0d1b2a",
    secondaryText: "#90caf9",
    // ... rest of colors
  },
  borderRadius: 3,
};
```

## Troubleshooting

**Colors not updating?**
- Clear Electron cache
- Restart the application
- Check for TypeScript errors

**Theme looks broken?**
- Verify all required color properties are defined
- Check ThemeInterface.ts for required fields
- Ensure proper TypeScript types

**Performance issues?**
- Avoid complex gradients on large areas
- Use solid colors for frequently updated elements
- Test with large projects

## Share Your Theme!

Created an awesome theme? Share it:
1. Export your theme file
2. Create a pull request
3. Share on GB Studio Discord
4. Post on the forums

Happy theming! 🎨
