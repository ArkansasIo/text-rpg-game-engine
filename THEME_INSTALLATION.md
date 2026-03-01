# How to Use the Unreal Engine 5 Theme

## Quick Start

Your GB Studio build now includes the new Unreal Engine 5 theme!

### Activating the Theme

1. **Launch GB Studio**
   - Run the executable from: `out/GB Studio-win32-x64/gb-studio.exe`

2. **Open the Theme Menu**
   - Click on `View` in the top menu bar
   - Hover over `Theme`
   - Select `Unreal Engine 5`

3. **Enjoy!**
   - The interface will immediately update with the new UE5-inspired styling

### Theme Options Available

- **Default** - Follows your system theme (Light/Dark)
- **Light** - Traditional light theme
- **Dark** - Original GB Studio dark theme
- **Unreal Engine 5** - NEW! Professional UE5-inspired theme

## What's Different?

### Visual Changes
- **Darker backgrounds** for reduced eye strain
- **Blue accent color** (#0091ff) matching UE5's signature look
- **Sharper corners** (2px radius) for a more technical feel
- **Blueprint-style colors** in the script editor
- **Professional gradients** in toolbars and buttons

### Color-Coded Script Nodes
The script editor now uses UE5 Blueprint-inspired colors:
- 🔵 **Blue** - Primary logic nodes
- 🟢 **Green** - Success/comment nodes
- 🟣 **Purple** - Advanced features
- 🔶 **Teal** - Secondary operations

## Switching Themes

You can switch between themes at any time:
1. Go to `View` → `Theme`
2. Select your preferred theme
3. Changes apply instantly!

## Creating Custom Themes

Want to create your own theme? Check out:
- `src/components/ui/theme/unrealTheme.ts` - The Unreal theme source
- `src/components/ui/theme/ThemeInterface.ts` - Theme structure definition

Copy `unrealTheme.ts`, modify the colors, and register it in `themeManager.ts`!

## Troubleshooting

**Theme not appearing?**
- Make sure you rebuilt the app after adding the theme
- Check that `unrealTheme.ts` exists in `src/components/ui/theme/`

**Colors look wrong?**
- Try restarting GB Studio
- Check your system display settings (color calibration)

**Want to reset?**
- Select `View` → `Theme` → `Default`

## Technical Details

The theme system uses:
- **Styled Components** for dynamic theming
- **TypeScript** for type-safe color definitions
- **Electron Settings** to persist your choice
- **Hot reloading** for instant theme switching

## Feedback

Love the theme? Have suggestions? 
- The theme is fully customizable
- Edit the color values in `unrealTheme.ts`
- Rebuild with `npm run package`

Enjoy your new professional-looking GB Studio interface! 🎮✨
