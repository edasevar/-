# VS Code Theme Editor

> A comprehensive, full-featured VS Code extension for visually creating and editing color themes with 1400+ customizable UI elements, inspired by [themes.vscode.one](https://themes.vscode.one/).

## ✨ Features

- 🎨 **Complete UI Coverage** - Edit all 1400+ VS Code UI colors including:
  - Activity Bar, Sidebar, Editor, Panels
  - Debug Console, Testing Framework, Chat/AI Features  
  - Terminal Colors, Status Bar, Command Center
  - Tabs, Menus, Notifications, Extensions
  - Symbol Icons, Git Decorations, and much more
- ⚡ **Live Preview** - Real-time Monaco Editor preview with syntax highlighting
- 🧩 **Advanced Color Tools** - Professional color picker with HSL sliders, harmony, and variations
- 🔍 **Smart Search** - Find and filter colors by name or category
- 📦 **Theme Export** - Save themes and auto-generate `package.json` for publishing
- 🎯 **Organized Interface** - Colors grouped by functional categories for easy navigation
- 🖥️ **Modern UI** - Responsive, accessible React interface built with TypeScript
- 🚀 **Production Ready** - Clean, maintainable code following VS Code extension best practices

## 🚀 Getting Started

### Prerequisites
- VS Code 1.102.0 or higher
- Node.js 18+ and npm

### Installation & Setup

1. **Clone and install dependencies**
   ```bash
   git clone https://github.com/edasevar/theme-editor
   cd theme-editor
   npm install
   ```

2. **Build the webview bundle**
   ```bash
   npm run build:webview
   ```

3. **Compile the extension**
   ```bash
   npm run compile
   ```

4. **Launch in development mode**
   - Press `F5` in VS Code to open Extension Development Host
   - Open Command Palette (`Ctrl+Shift+P`) and run `Open Theme Editor`

## 📖 Usage Guide

### Basic Usage
1. **Open the Theme Editor** - Use Command Palette: `Open Theme Editor`
2. **Browse Categories** - Navigate through organized color sections
3. **Edit Colors** - Click any color to open the advanced color picker
4. **Live Preview** - See changes instantly in the Monaco Editor preview
5. **Export Theme** - Save your customized theme to workspace

### Advanced Features
- **Color Harmony** - Generate complementary color schemes
- **Color Variations** - Create lighter/darker variations automatically  
- **Search & Filter** - Quickly find specific UI elements
- **Bulk Operations** - Apply changes to multiple related elements
- **Import/Export** - Share themes or backup your work

### UI Categories Available
- **Global Colors** - Base interface colors and focus states
- **Activity Bar** - Left sidebar navigation and badges
- **Sidebar** - File explorer, search, extensions panels
- **Editor** - Code editing area, selections, highlights
- **Debug & Testing** - Debugging interface and test results
- **Chat & AI** - Copilot and AI assistant interface
- **Command Center** - Command palette and quick input
- **Tabs & Groups** - Editor tabs and tab groups
- **Status Bar** - Bottom status information bar
- **Terminal** - Integrated terminal and ANSI colors
- **Panels** - Problems, output, terminal panels
- **Menus & Dropdowns** - Context menus and dropdowns
- **Git & SCM** - Version control decorations
- **Extensions** - Extension marketplace and management
- **Notifications** - Toast messages and notification center
- **Symbol Icons** - File type and symbol icons
- **And many more specialized categories**

## 🏗️ Project Structure

```
theme-editor/
├── src/
│   ├── extension.ts          # Main extension entry point
│   ├── webview/             # React-based UI components
│   │   ├── components/      # Reusable React components
│   │   ├── styles/         # CSS and styling
│   │   └── utils/          # Helper functions
│   └── types/              # TypeScript type definitions
├── media/
│   ├── default-theme.json   # Comprehensive theme with 1400+ elements
│   ├── bundle.js           # Compiled webview bundle
│   └── styles.css          # Webview styles
├── out/                    # Compiled TypeScript output
└── package.json           # Extension manifest
```

## 🛠️ Development

### Available Scripts
- `npm run compile` - Compile TypeScript and build webview
- `npm run watch` - Watch mode for TypeScript compilation
- `npm run build:webview` - Build production webview bundle
- `npm run dev:webview` - Watch mode for webview development
- `npm run lint` - Run code linting (future)
- `npm run format` - Format code (future)

### Technical Stack
- **Backend**: TypeScript, VS Code Extension API
- **Frontend**: React 19.1.1, TypeScript, ESBuild
- **Bundling**: ESBuild for fast compilation
- **Styling**: CSS Modules, CSS Variables

### Key Technologies
- **VS Code Extension API** - For integration with VS Code
- **React with Hooks** - Modern component architecture
- **TypeScript** - Type-safe development
- **ESBuild** - Fast bundling and compilation
- **Webview API** - For custom UI panels

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. **Code Style**
   - Follow existing naming conventions (camelCase, PascalCase)
   - Add explanatory comments for complex logic
   - Use TypeScript strict mode
   - Follow the existing project structure

2. **Development Process**
   - Fork the repository
   - Create a feature branch
   - Make your changes with proper tests
   - Follow conventional commit messages
   - Submit a pull request

3. **Before Submitting**
   - Run `npm run compile` to ensure no build errors
   - Test your changes in Extension Development Host
   - Update documentation if needed

## 📝 Theme File Format

The extension works with standard VS Code theme files:

```json
{
  "$schema": "vscode://schemas/color-theme",
  "name": "Your Theme Name",
  "type": "dark",  // or "light"
  "colors": {
    "editor.background": "#000000",
    "editor.foreground": "#ffffff",
    // ... 1400+ more properties
  },
  "tokenColors": [
    // Syntax highlighting rules
  ]
}
```

## 🐛 Troubleshooting

### Common Issues
- **Extension not loading**: Ensure VS Code version >= 1.102.0
- **Webview not displaying**: Run `npm run build:webview` to rebuild
- **Colors not saving**: Check workspace permissions
- **Performance issues**: Use search/filter for large themes

### Debug Mode
1. Open Extension Development Host (`F5`)
2. Check Developer Console (`Help > Toggle Developer Tools`)
3. Look for extension-specific error messages

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [themes.vscode.one](https://themes.vscode.one/) - Excellent web-based theme editor
- Built with VS Code Extension API and React ecosystem
- Thanks to the VS Code team for comprehensive theming support

## 📈 Roadmap

- [ ] Theme validation and error checking
- [ ] Color accessibility analysis  
- [ ] Theme marketplace integration
- [ ] Undo/redo functionality
- [ ] Theme comparison tools
- [ ] Batch color operations
- [ ] Custom color palette management
- [ ] Export to other editor formats

---

**Made with ❤️ for the VS Code community**

For issues, feature requests, or contributions, visit our [GitHub repository](https://github.com/edasevar/theme-editor).
