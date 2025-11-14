# Storage Editor - Chrome Extension

A Chrome extension that allows you to easily set key-value pairs in localStorage or sessionStorage on any webpage with a single click.

## Features

- Add multiple key-value pairs
- Choose between localStorage and sessionStorage
- Save settings within the extension
- Apply settings to any tab with one click
- Simple and intuitive UI
- Settings persist across browser sessions

## Installation

### From Source

1. Clone or download this repository
2. Generate icons (see Icons section below)
3. Open Chrome and navigate to `chrome://extensions/`
4. Enable "Developer mode" in the top right
5. Click "Load unpacked"
6. Select the `chrome-storage-edit` directory

## Usage

1. **Click the extension icon** in your browser toolbar
2. **Select storage type**: Choose between `localStorage` or `sessionStorage`
3. **Add entries**: Click "+ Add Entry" to add key-value pairs
4. **Save settings**: Click "Save Settings" to store your configuration in the extension
5. **Apply to current tab**: Click "Apply to Current Tab" to set the values on the active webpage

## Icons

The extension requires icons in PNG format. You need to create three icon sizes:

- 16x16 pixels (icon16.png)
- 48x48 pixels (icon48.png)
- 128x128 pixels (icon128.png)

### Generating Icons

You can generate PNG icons from the included `icons/icon.svg` file using any of these methods:

#### Option 1: Online converter
1. Go to https://cloudconvert.com/svg-to-png
2. Upload `icons/icon.svg`
3. Convert to PNG at 128x128, 48x48, and 16x16
4. Save them as `icon128.png`, `icon48.png`, and `icon16.png` in the `icons/` directory

#### Option 2: Using ImageMagick (if installed)
```bash
convert icons/icon.svg -resize 16x16 icons/icon16.png
convert icons/icon.svg -resize 48x48 icons/icon48.png
convert icons/icon.svg -resize 128x128 icons/icon128.png
```

#### Option 3: Using Inkscape (if installed)
```bash
inkscape icons/icon.svg --export-png=icons/icon16.png -w 16 -h 16
inkscape icons/icon.svg --export-png=icons/icon48.png -w 48 -h 48
inkscape icons/icon.svg --export-png=icons/icon128.png -w 128 -h 128
```

#### Option 4: Use any graphics editor
Open `icons/icon.svg` in your favorite graphics editor (GIMP, Photoshop, Figma, etc.) and export to PNG at the required sizes.

## Files Structure

```
chrome-storage-edit/
├── manifest.json       # Extension configuration
├── popup.html         # Extension popup UI
├── popup.js           # Popup logic and interactions
├── content.js         # Content script for injecting storage
├── styles.css         # Popup styling
├── icons/
│   ├── icon.svg       # Source SVG icon
│   ├── icon16.png     # 16x16 icon (you need to generate)
│   ├── icon48.png     # 48x48 icon (you need to generate)
│   └── icon128.png    # 128x128 icon (you need to generate)
└── README.md          # This file
```

## How It Works

1. **Popup Interface**: The extension popup provides a user interface to manage key-value pairs
2. **Chrome Storage**: Settings are saved using Chrome's storage API
3. **Content Script**: When you click "Apply", a message is sent to the content script
4. **Injection**: The content script sets the values in the webpage's localStorage or sessionStorage

## Permissions

- `activeTab`: Access to the currently active tab
- `storage`: Store extension settings
- `scripting`: Inject content scripts

## Development

To modify the extension:

1. Make your changes to the source files
2. Go to `chrome://extensions/`
3. Click the reload icon on the extension card
4. Test your changes

## Troubleshooting

**Extension icon doesn't show**: Make sure you've generated the PNG icons (see Icons section)

**Settings not applying**: Check the browser console for errors. Make sure the webpage allows storage modifications.

**Settings not saving**: Ensure Chrome has permission to use local storage for extensions.

## License

MIT License - feel free to use and modify as needed.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.
