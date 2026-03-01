# 🎨 Unreal Engine 5 Theme - Quick Reference Card

## Color Palette at a Glance

### Primary Colors
```
Background:     #1e1e1e  ██████    (Deep Charcoal)
Panel:          #252526  ████████  (Dark Grey)
Accent:         #0091ff  ████      (UE5 Blue)
Text:           #d4d4d4  ██████████ (Light Grey)
Secondary Text: #969696  ████████  (Medium Grey)
Border:         #0d0d0d  ████      (Almost Black)
Divider:        #3f3f46  ██████    (Grey)
```

### Syntax Colors
```
Variables:   #4fc3f7  ████  (Cyan)
Functions:   #ffd54f  ████  (Yellow)
Constants:   #ff8a65  ████  (Orange)
Operators:   #81c784  ████  (Green)
Strings:     #ce93d8  ████  (Purple)
Code:        #ffffff  ████  (White)
```

### Script Node Colors
```
Nest 1:  #1565c0  ████  (Blue)
Nest 2:  #00695c  ████  (Teal)
Nest 3:  #558b2f  ████  (Green)
Nest 4:  #6a1b9a  ████  (Purple)
Comment: #558b2f  ████  (Green)
Disabled:#c62828  ████  (Red)
```

## Quick Actions

### Activate Theme
```
View → Theme → Unreal Engine 5
```

### Switch Back
```
View → Theme → Dark (original)
```

### Reset to System
```
View → Theme → Default
```

## Component Colors

### Toolbar
- Background: `#2d2d30` → `#1e1e1e` (gradient)
- Border: `#0d0d0d`
- Button: `#3f3f46`

### Sidebar
- Background: `#1e1e1e`
- Header: `#2d2d30`
- Active: `#0091ff`

### Buttons
- Normal: `#3f3f46` → `#2d2d30`
- Hover: `#2d2d30`
- Active: `#0091ff`

### Input Fields
- Background: `#1e1e1e`
- Border: `#3f3f46`
- Focus: `#0091ff`

### Cards
- Background: `#252526`
- Border: `#0d0d0d`
- Shadow: `rgba(0,0,0,0.6)`

## Typography

### Font Sizes
- Regular: `11px`
- Menu: `12px`
- Toolbar: `13px`

### Border Radius
- All elements: `2px` (sharp, technical)

## Accessibility

### Contrast Ratios
- Text on Background: `7.8:1` ✅ (WCAG AAA)
- Button Text: `8.2:1` ✅
- Menu Text: `8.5:1` ✅

## Customization Quick Tips

### Change Accent Color
```typescript
// In unrealTheme.ts
highlight: "#YOUR_COLOR"
```

### Adjust Darkness
```typescript
background: "#141414"  // Darker
background: "#2a2a2a"  // Lighter
```

### Modify Border Radius
```typescript
borderRadius: 4  // More rounded
borderRadius: 0  // Sharp corners
```

## File Locations

### Theme File
```
src/components/ui/theme/unrealTheme.ts
```

### Theme Manager
```
src/lib/themes/themeManager.ts
```

### Menu Configuration
```
src/menu.ts
```

## Build Commands

### Package Application
```bash
npm run package
```

### Create Installer
```bash
npm run make:win
```

### Development Mode
```bash
npm start
```

## Troubleshooting

### Theme Not Showing?
1. Rebuild: `npm run package`
2. Restart GB Studio
3. Check console for errors

### Colors Look Wrong?
1. Check display calibration
2. Try different theme
3. Restart application

### Want to Reset?
1. View → Theme → Default
2. Or delete settings file

## Documentation Files

### Essential Reading
- `UNREAL_THEME_README.md` - Overview
- `THEME_INSTALLATION.md` - Setup guide

### Advanced
- `THEME_CUSTOMIZATION_GUIDE.md` - Create themes
- `UNREAL_THEME_COMPARISON.md` - Compare themes
- `UNREAL_THEME.md` - Technical details

## Keyboard Shortcuts

### No Default Shortcuts
Add your own in menu.ts:
```typescript
accelerator: "CmdOrCtrl+Shift+T"
```

## Popular Customizations

### Cyberpunk
```typescript
highlight: "#ff00ff"  // Magenta
background: "#0a0a0a" // Almost black
```

### Matrix
```typescript
highlight: "#00ff00"  // Green
background: "#000000" // Black
```

### Soft Blue
```typescript
highlight: "#64b5f6"  // Soft blue
background: "#263238" // Blue-grey
```

## Performance Tips

- ✅ Use solid colors for large areas
- ✅ Limit gradient complexity
- ✅ Avoid transparency on frequently updated elements
- ✅ Test with large projects

## Best Practices

### For Readability
- Keep contrast ratio above 4.5:1
- Use consistent colors
- Limit color palette to 2-3 main colors

### For Aesthetics
- Match related elements
- Use gradients sparingly
- Maintain visual hierarchy

### For Performance
- Prefer solid colors
- Simple gradients only
- No complex shadows

## Quick Comparison

| Feature | Original | Unreal |
|---------|----------|--------|
| Background | #444444 | #1e1e1e |
| Accent | Pink | Blue |
| Contrast | 4.2:1 | 7.8:1 |
| Corners | 4px | 2px |

## Support

### Get Help
- Check documentation
- GB Studio Discord
- Community forums
- GitHub issues

### Share Feedback
- What you love
- What could improve
- Custom theme ideas
- Feature requests

---

**Print this page for quick reference while developing!**

**Version**: 4.2.2 | **Theme**: Unreal Engine 5 | **Updated**: Feb 2026
