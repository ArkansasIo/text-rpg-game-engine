# Unreal Engine 5 Theme for GB Studio

This custom theme brings the professional, modern look of Unreal Engine 5 to GB Studio.

## Features

### Color Palette
- **Primary Background**: `#1e1e1e` - Deep charcoal, matching UE5's main interface
- **Secondary Background**: `#252526` - Slightly lighter panels
- **Accent Color**: `#0091ff` - UE5's signature blue for highlights and selections
- **Text**: `#d4d4d4` - High contrast, easy-to-read text

### Design Elements
- **Sharp Corners**: 2px border radius for a more technical, professional look
- **Subtle Gradients**: Mimics UE5's toolbar and button styling
- **Blueprint-Inspired Colors**: Script nodes use colors similar to UE5 Blueprints
  - Blue for primary logic
  - Teal for secondary operations
  - Green for success/comments
  - Purple for advanced features

### UI Components Styled

1. **Toolbar**: Dark gradient with subtle depth
2. **Sidebar**: Clean, organized panels with UE5-style headers
3. **Script Editor**: Blueprint-inspired node colors
4. **Buttons**: Flat design with hover states
5. **Input Fields**: Minimal borders, focus on content
6. **Tabs**: Clean separation with active state highlighting
7. **Context Menus**: Smooth shadows and hover effects

## How to Use

1. **Rebuild the application** (if you made changes):
   ```bash
   npm run make:win
   ```

2. **Launch GB Studio**

3. **Enable the theme**:
   - Go to `View` → `Theme` → `Unreal Engine 5`

4. **Restart** the application to see all changes applied

## Customization

To customize the theme further, edit `src/components/ui/theme/unrealTheme.ts`:

```typescript
// Example: Change the accent color
highlight: "#ff6b00", // Orange instead of blue

// Example: Adjust background darkness
background: "#141414", // Even darker
```

## Color Reference

### Main Colors
- **Highlight Blue**: `#0091ff`
- **Background Dark**: `#1e1e1e`
- **Panel Background**: `#252526`
- **Border**: `#0d0d0d`
- **Divider**: `#3f3f46`

### Syntax Colors (Blueprint-style)
- **Variables**: `#4fc3f7` (Light Blue)
- **Functions**: `#ffd54f` (Yellow)
- **Constants**: `#ff8a65` (Orange)
- **Operators**: `#81c784` (Green)
- **Characters**: `#ce93d8` (Purple)

### Script Node Colors
- **Nest 1**: `#1565c0` (Blue)
- **Nest 2**: `#00695c` (Teal)
- **Nest 3**: `#558b2f` (Green)
- **Nest 4**: `#6a1b9a` (Purple)

## Screenshots

The theme provides:
- Professional dark interface
- High contrast for better readability
- Consistent color coding across all panels
- Modern, flat design aesthetic
- Reduced eye strain during long development sessions

## Compatibility

- Works on Windows, macOS, and Linux
- Compatible with all GB Studio features
- No performance impact
- Can be switched on-the-fly without restart

## Credits

Inspired by Epic Games' Unreal Engine 5 interface design.
Created for GB Studio by the community.
