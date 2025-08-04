"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categorizeColors = categorizeColors;
exports.getCategoryOrder = getCategoryOrder;
exports.searchColors = searchColors;
// src/webview/utils/color-categories.ts
const theme_1 = require("../../types/theme");
/**
 * Categorizes VS Code theme colors for better organization in the UI
 */
function categorizeColors(colors) {
    const categories = new Map();
    // Initialize all categories
    Object.values(theme_1.COLOR_CATEGORIES).forEach(category => {
        categories.set(category, []);
    });
    // Color definitions with descriptions and categories
    const colorDefinitions = getColorDefinitions();
    Object.entries(colors).forEach(([key, value]) => {
        const definition = colorDefinitions[key];
        if (definition) {
            const colorProperty = {
                key,
                name: definition.name,
                description: definition.description,
                value,
                category: definition.category
            };
            const categoryColors = categories.get(definition.category) || [];
            categoryColors.push(colorProperty);
            categories.set(definition.category, categoryColors);
        }
        else {
            // Fallback for unknown colors
            const colorProperty = {
                key,
                name: formatColorName(key),
                description: `Color for ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`,
                value,
                category: theme_1.COLOR_CATEGORIES.GLOBAL
            };
            const categoryColors = categories.get(theme_1.COLOR_CATEGORIES.GLOBAL) || [];
            categoryColors.push(colorProperty);
            categories.set(theme_1.COLOR_CATEGORIES.GLOBAL, categoryColors);
        }
    });
    // Sort colors within each category alphabetically
    categories.forEach((colors, category) => {
        colors.sort((a, b) => a.name.localeCompare(b.name));
    });
    return categories;
}
/**
 * Format color key to human-readable name
 */
function formatColorName(key) {
    return key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .replace(/\s+/g, ' ')
        .trim();
}
/**
 * Get color definitions with descriptions and categories
 * This maps each VS Code color to its human-readable name, description, and category
 */
function getColorDefinitions() {
    return {
        // Global Colors
        'foreground': {
            name: 'Foreground',
            description: 'Overall foreground color for the workbench',
            category: theme_1.COLOR_CATEGORIES.GLOBAL
        },
        'errorForeground': {
            name: 'Error Foreground',
            description: 'Overall foreground color for error messages',
            category: theme_1.COLOR_CATEGORIES.GLOBAL
        },
        'descriptionForeground': {
            name: 'Description Foreground',
            description: 'Foreground color for description text',
            category: theme_1.COLOR_CATEGORIES.GLOBAL
        },
        'focusBorder': {
            name: 'Focus Border',
            description: 'Overall border color for focused elements',
            category: theme_1.COLOR_CATEGORIES.GLOBAL
        },
        'selection.background': {
            name: 'Selection Background',
            description: 'Background color of text selections',
            category: theme_1.COLOR_CATEGORIES.GLOBAL
        },
        // Editor Colors
        'editor.background': {
            name: 'Editor Background',
            description: 'Editor background color',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.foreground': {
            name: 'Editor Foreground',
            description: 'Editor default foreground color',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.lineHighlightBackground': {
            name: 'Current Line Background',
            description: 'Background color for the highlight of line at the cursor position',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.selectionBackground': {
            name: 'Selection Background',
            description: 'Color of the editor selection',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.selectionHighlightBackground': {
            name: 'Selection Highlight Background',
            description: 'Color for regions with the same content as the selection',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.findMatchBackground': {
            name: 'Find Match Background',
            description: 'Color of the current search match',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.findMatchHighlightBackground': {
            name: 'Find Match Highlight Background',
            description: 'Color of the other search matches',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.wordHighlightBackground': {
            name: 'Word Highlight Background',
            description: 'Background color of a symbol during read-access',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        'editor.wordHighlightStrongBackground': {
            name: 'Word Highlight Strong Background',
            description: 'Background color of a symbol during write-access',
            category: theme_1.COLOR_CATEGORIES.EDITOR
        },
        // Workbench Colors
        'workbench.colorTheme': {
            name: 'Workbench Color Theme',
            description: 'Overall workbench color theme',
            category: theme_1.COLOR_CATEGORIES.WORKBENCH
        },
        'titleBar.activeBackground': {
            name: 'Title Bar Background',
            description: 'Title bar background when the window is active',
            category: theme_1.COLOR_CATEGORIES.WORKBENCH
        },
        'titleBar.activeForeground': {
            name: 'Title Bar Foreground',
            description: 'Title bar foreground when the window is active',
            category: theme_1.COLOR_CATEGORIES.WORKBENCH
        },
        'titleBar.inactiveBackground': {
            name: 'Title Bar Inactive Background',
            description: 'Title bar background when the window is inactive',
            category: theme_1.COLOR_CATEGORIES.WORKBENCH
        },
        'titleBar.inactiveForeground': {
            name: 'Title Bar Inactive Foreground',
            description: 'Title bar foreground when the window is inactive',
            category: theme_1.COLOR_CATEGORIES.WORKBENCH
        },
        'menubar.selectionBackground': {
            name: 'Menu Bar Selection Background',
            description: 'Background color of the selected menu item in the menubar',
            category: theme_1.COLOR_CATEGORIES.WORKBENCH
        },
        'menubar.selectionForeground': {
            name: 'Menu Bar Selection Foreground',
            description: 'Foreground color of the selected menu item in the menubar',
            category: theme_1.COLOR_CATEGORIES.WORKBENCH
        },
        // Sidebar Colors
        'sideBar.background': {
            name: 'Sidebar Background',
            description: 'Sidebar background color',
            category: theme_1.COLOR_CATEGORIES.SIDEBAR
        },
        'sideBar.foreground': {
            name: 'Sidebar Foreground',
            description: 'Sidebar foreground color',
            category: theme_1.COLOR_CATEGORIES.SIDEBAR
        },
        'sideBar.border': {
            name: 'Sidebar Border',
            description: 'Sidebar border color on the side separating the editor',
            category: theme_1.COLOR_CATEGORIES.SIDEBAR
        },
        'sideBarTitle.foreground': {
            name: 'Sidebar Title Foreground',
            description: 'Sidebar title foreground color',
            category: theme_1.COLOR_CATEGORIES.SIDEBAR
        },
        'sideBarSectionHeader.background': {
            name: 'Sidebar Section Background',
            description: 'Sidebar section header background color',
            category: theme_1.COLOR_CATEGORIES.SIDEBAR
        },
        'sideBarSectionHeader.foreground': {
            name: 'Sidebar Section Foreground',
            description: 'Sidebar section header foreground color',
            category: theme_1.COLOR_CATEGORIES.SIDEBAR
        },
        // Panel Colors
        'panel.background': {
            name: 'Panel Background',
            description: 'Panel background color',
            category: theme_1.COLOR_CATEGORIES.PANEL
        },
        'panel.border': {
            name: 'Panel Border',
            description: 'Panel border color on the top separating to the editor',
            category: theme_1.COLOR_CATEGORIES.PANEL
        },
        'panelTitle.activeBorder': {
            name: 'Panel Active Title Border',
            description: 'Border color for the active panel title',
            category: theme_1.COLOR_CATEGORIES.PANEL
        },
        'panelTitle.activeForeground': {
            name: 'Panel Active Title Foreground',
            description: 'Title color for the active panel',
            category: theme_1.COLOR_CATEGORIES.PANEL
        },
        'panelTitle.inactiveForeground': {
            name: 'Panel Inactive Title Foreground',
            description: 'Title color for the inactive panel',
            category: theme_1.COLOR_CATEGORIES.PANEL
        },
        // Terminal Colors
        'terminal.background': {
            name: 'Terminal Background',
            description: 'Background color of the terminal',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.foreground': {
            name: 'Terminal Foreground',
            description: 'Foreground color of the terminal',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiBlack': {
            name: 'Terminal ANSI Black',
            description: 'Terminal ANSI black color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiRed': {
            name: 'Terminal ANSI Red',
            description: 'Terminal ANSI red color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiGreen': {
            name: 'Terminal ANSI Green',
            description: 'Terminal ANSI green color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiYellow': {
            name: 'Terminal ANSI Yellow',
            description: 'Terminal ANSI yellow color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiBlue': {
            name: 'Terminal ANSI Blue',
            description: 'Terminal ANSI blue color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiMagenta': {
            name: 'Terminal ANSI Magenta',
            description: 'Terminal ANSI magenta color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiCyan': {
            name: 'Terminal ANSI Cyan',
            description: 'Terminal ANSI cyan color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        'terminal.ansiWhite': {
            name: 'Terminal ANSI White',
            description: 'Terminal ANSI white color',
            category: theme_1.COLOR_CATEGORIES.TERMINAL
        },
        // Debug Colors
        'debugToolBar.background': {
            name: 'Debug Toolbar Background',
            description: 'Debug toolbar background color',
            category: theme_1.COLOR_CATEGORIES.DEBUG
        },
        'debugConsole.infoForeground': {
            name: 'Debug Console Info',
            description: 'Foreground color for info messages in debug console',
            category: theme_1.COLOR_CATEGORIES.DEBUG
        },
        'debugConsole.warningForeground': {
            name: 'Debug Console Warning',
            description: 'Foreground color for warning messages in debug console',
            category: theme_1.COLOR_CATEGORIES.DEBUG
        },
        'debugConsole.errorForeground': {
            name: 'Debug Console Error',
            description: 'Foreground color for error messages in debug console',
            category: theme_1.COLOR_CATEGORIES.DEBUG
        },
        // Git Colors
        'gitDecoration.addedResourceForeground': {
            name: 'Git Added Resource',
            description: 'Color for added resources in git decorations',
            category: theme_1.COLOR_CATEGORIES.GIT
        },
        'gitDecoration.modifiedResourceForeground': {
            name: 'Git Modified Resource',
            description: 'Color for modified resources in git decorations',
            category: theme_1.COLOR_CATEGORIES.GIT
        },
        'gitDecoration.deletedResourceForeground': {
            name: 'Git Deleted Resource',
            description: 'Color for deleted resources in git decorations',
            category: theme_1.COLOR_CATEGORIES.GIT
        },
        'gitDecoration.untrackedResourceForeground': {
            name: 'Git Untracked Resource',
            description: 'Color for untracked resources in git decorations',
            category: theme_1.COLOR_CATEGORIES.GIT
        },
        'gitDecoration.ignoredResourceForeground': {
            name: 'Git Ignored Resource',
            description: 'Color for ignored resources in git decorations',
            category: theme_1.COLOR_CATEGORIES.GIT
        },
        // Testing Colors
        'testing.iconFailed': {
            name: 'Test Failed Icon',
            description: 'Color for failed test icons',
            category: theme_1.COLOR_CATEGORIES.TESTING
        },
        'testing.iconPassed': {
            name: 'Test Passed Icon',
            description: 'Color for passed test icons',
            category: theme_1.COLOR_CATEGORIES.TESTING
        },
        'testing.iconQueued': {
            name: 'Test Queued Icon',
            description: 'Color for queued test icons',
            category: theme_1.COLOR_CATEGORIES.TESTING
        },
        'testing.iconUnset': {
            name: 'Test Unset Icon',
            description: 'Color for unset test icons',
            category: theme_1.COLOR_CATEGORIES.TESTING
        },
        // Settings Colors
        'settings.headerForeground': {
            name: 'Settings Header',
            description: 'Foreground color for settings headers',
            category: theme_1.COLOR_CATEGORIES.SETTINGS
        },
        'settings.modifiedItemIndicator': {
            name: 'Settings Modified Indicator',
            description: 'Indicator for modified settings',
            category: theme_1.COLOR_CATEGORIES.SETTINGS
        },
        'settings.dropdownBackground': {
            name: 'Settings Dropdown Background',
            description: 'Background color for settings dropdowns',
            category: theme_1.COLOR_CATEGORIES.SETTINGS
        },
        // Welcome Colors
        'welcomePage.background': {
            name: 'Welcome Page Background',
            description: 'Background color for the welcome page',
            category: theme_1.COLOR_CATEGORIES.WELCOME
        },
        'welcomePage.tileBackground': {
            name: 'Welcome Tile Background',
            description: 'Background color for welcome page tiles',
            category: theme_1.COLOR_CATEGORIES.WELCOME
        },
        // Notebook Colors
        'notebook.editorBackground': {
            name: 'Notebook Editor Background',
            description: 'Background color for notebook editors',
            category: theme_1.COLOR_CATEGORIES.NOTEBOOK
        },
        'notebook.cellBorderColor': {
            name: 'Notebook Cell Border',
            description: 'Border color for notebook cells',
            category: theme_1.COLOR_CATEGORIES.NOTEBOOK
        },
        // Chart Colors
        'charts.foreground': {
            name: 'Charts Foreground',
            description: 'Default foreground color for charts',
            category: theme_1.COLOR_CATEGORIES.CHARTS
        },
        'charts.lines': {
            name: 'Charts Lines',
            description: 'Color for chart lines',
            category: theme_1.COLOR_CATEGORIES.CHARTS
        },
        'charts.red': {
            name: 'Charts Red',
            description: 'Red color for chart data',
            category: theme_1.COLOR_CATEGORIES.CHARTS
        },
        'charts.blue': {
            name: 'Charts Blue',
            description: 'Blue color for chart data',
            category: theme_1.COLOR_CATEGORIES.CHARTS
        },
        'charts.green': {
            name: 'Charts Green',
            description: 'Green color for chart data',
            category: theme_1.COLOR_CATEGORIES.CHARTS
        }
    };
}
/**
 * Get category display order
 */
function getCategoryOrder() {
    return [
        theme_1.COLOR_CATEGORIES.GLOBAL,
        theme_1.COLOR_CATEGORIES.WORKBENCH,
        theme_1.COLOR_CATEGORIES.EDITOR,
        theme_1.COLOR_CATEGORIES.SIDEBAR,
        theme_1.COLOR_CATEGORIES.PANEL,
        theme_1.COLOR_CATEGORIES.TERMINAL,
        theme_1.COLOR_CATEGORIES.DEBUG,
        theme_1.COLOR_CATEGORIES.GIT,
        theme_1.COLOR_CATEGORIES.TESTING,
        theme_1.COLOR_CATEGORIES.SETTINGS,
        theme_1.COLOR_CATEGORIES.WELCOME,
        theme_1.COLOR_CATEGORIES.NOTEBOOK,
        theme_1.COLOR_CATEGORIES.CHARTS,
        theme_1.COLOR_CATEGORIES.EXTENSIONS
    ];
}
/**
 * Search colors by name or description
 */
function searchColors(categories, query) {
    const filteredCategories = new Map();
    const lowerQuery = query.toLowerCase();
    categories.forEach((colors, category) => {
        const filteredColors = colors.filter(color => color.name.toLowerCase().includes(lowerQuery) ||
            color.description.toLowerCase().includes(lowerQuery) ||
            color.key.toLowerCase().includes(lowerQuery));
        if (filteredColors.length > 0) {
            filteredCategories.set(category, filteredColors);
        }
    });
    return filteredCategories;
}
//# sourceMappingURL=color-categories.js.map