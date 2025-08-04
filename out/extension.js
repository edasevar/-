"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
// src/extension.ts
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
// Main extension activation entry point
// Registers the 'themeEditor.open' command to open the theme editor webview
function activate(ctx) {
    console.log('Theme Editor extension is now activating...');
    // Register the main theme editor command
    ctx.subscriptions.push(vscode.commands.registerCommand('themeEditor.open', () => {
        console.log('Theme Editor command executed!');
        ThemeEditorPanel.createOrShow(ctx.extensionUri);
    }));
    // Register a test command to verify extension is working
    ctx.subscriptions.push(vscode.commands.registerCommand('themeEditor.test', () => {
        vscode.window.showInformationMessage('Theme Editor extension is working!');
    }));
    console.log('Theme Editor extension activated successfully!');
}
// Manages the lifecycle and communication of the theme editor webview panel
class ThemeEditorPanel {
    /**
     * Create or show the theme editor panel
     * Only one panel is allowed at a time (singleton)
     */
    static createOrShow(extensionUri) {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;
        // If a panel already exists, reveal it
        if (ThemeEditorPanel.currentPanel) {
            ThemeEditorPanel.currentPanel._panel.reveal(column);
            return;
        }
        // Otherwise, create a new panel
        const panel = vscode.window.createWebviewPanel(ThemeEditorPanel.viewType, 'Theme Editor', column || vscode.ViewColumn.One, {
            enableScripts: true,
            localResourceRoots: [
                vscode.Uri.file(path.join(extensionUri.fsPath, 'media')),
                vscode.Uri.file(path.join(extensionUri.fsPath, 'out', 'webview'))
            ],
            retainContextWhenHidden: true
        });
        ThemeEditorPanel.currentPanel = new ThemeEditorPanel(panel, extensionUri);
    }
    constructor(panel, extensionUri) {
        this._disposables = [];
        this._panel = panel;
        this._extensionUri = extensionUri;
        // Set the webview's initial HTML content
        this._update();
        // Dispose resources when panel is closed
        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
        // Handle messages from the webview
        this._panel.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'getTheme':
                    await this._sendInitialTheme();
                    break;
                case 'updateTheme':
                    await this._handleThemeUpdate(message.theme);
                    break;
                case 'saveTheme':
                    await this._saveTheme(message.theme);
                    break;
                default:
                    // Unknown command: ignore or log
                    break;
            }
        }, null, this._disposables);
    }
    /**
     * Dispose of the panel and all disposables
     */
    dispose() {
        ThemeEditorPanel.currentPanel = undefined;
        // Clean up resources
        this._panel.dispose();
        while (this._disposables.length) {
            const x = this._disposables.pop();
            if (x) {
                x.dispose();
            }
        }
    }
    /**
     * Set the HTML content for the webview
     */
    async _update() {
        const webview = this._panel.webview;
        this._panel.webview.html = this._getHtmlForWebview(webview);
    }
    /**
     * Send the initial theme to the webview (loads default-theme.json with all your elements)
     */
    async _sendInitialTheme() {
        try {
            // Load your comprehensive theme from media folder
            const defaultThemeUri = vscode.Uri.file(path.join(this._extensionUri.fsPath, 'media', 'default-theme.json'));
            const themeContent = await vscode.workspace.fs.readFile(defaultThemeUri);
            const themeText = Buffer.from(themeContent).toString('utf8');
            // Parse the clean JSON directly (no comment removal needed)
            const theme = JSON.parse(themeText);
            this._panel.webview.postMessage({
                command: 'setTheme',
                theme: theme
            });
            console.log('Theme Editor: Loaded comprehensive theme with', Object.keys(theme.colors || {}).length, 'color properties');
        }
        catch (error) {
            // Log and notify webview of error
            console.error('Theme Editor: Error loading theme:', error);
            this._panel.webview.postMessage({
                command: 'error',
                error: 'Failed to load theme data'
            });
        }
    }
    /**
     * Handle theme updates from the webview (future: real-time preview)
     */
    async _handleThemeUpdate(theme) {
        // For now, just acknowledge the update
        this._panel.webview.postMessage({
            command: 'themeUpdated'
        });
    }
    /**
     * Save the theme to the workspace and generate a package.json if needed
     */
    async _saveTheme(theme) {
        try {
            const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
            if (!workspaceFolder) {
                vscode.window.showErrorMessage('Please open a workspace folder to save the theme.');
                return;
            }
            // Generate filename from theme name
            const filename = `${theme.name.toLowerCase().replace(/\s+/g, '-')}-theme.json`;
            const themeUri = vscode.Uri.file(path.join(workspaceFolder.uri.fsPath, filename));
            // Create theme content with proper formatting
            const themeContent = JSON.stringify(theme, null, 2);
            const themeBuffer = Buffer.from(themeContent, 'utf8');
            await vscode.workspace.fs.writeFile(themeUri, themeBuffer);
            vscode.window.showInformationMessage(`Theme "${theme.name}" saved as ${filename}`, 'Open File').then(action => {
                if (action === 'Open File') {
                    vscode.window.showTextDocument(themeUri);
                }
            });
            // Also save a package.json for theme extension if it doesn't exist
            await this._createThemePackageJson(workspaceFolder.uri, theme);
        }
        catch (error) {
            // Log and show error to user
            console.error('Theme Editor: Error saving theme:', error);
            vscode.window.showErrorMessage(`Failed to save theme: ${error}`);
        }
    }
    /**
     * Create a package.json for the theme if one does not exist
     */
    async _createThemePackageJson(workspaceUri, theme) {
        const packageJsonUri = vscode.Uri.file(path.join(workspaceUri.fsPath, 'package.json'));
        try {
            // Check if package.json already exists
            await vscode.workspace.fs.stat(packageJsonUri);
            return; // Already exists, don't overwrite
        }
        catch {
            // File doesn't exist, create it
        }
        const packageJson = {
            name: theme.name.toLowerCase().replace(/\s+/g, '-'),
            displayName: theme.name,
            description: `${theme.name} theme for Visual Studio Code`,
            version: '1.0.0',
            publisher: 'theme-editor',
            engines: {
                vscode: '^1.74.0'
            },
            categories: ['Themes'],
            contributes: {
                themes: [
                    {
                        label: theme.name,
                        uiTheme: theme.type === 'light' ? 'vs' : 'vs-dark',
                        path: `./${theme.name.toLowerCase().replace(/\s+/g, '-')}-theme.json`
                    }
                ]
            },
            keywords: ['theme', theme.type, 'color-theme'],
            repository: {
                type: 'git',
                url: 'https://github.com/your-username/your-theme-repo.git'
            }
        };
        const packageContent = JSON.stringify(packageJson, null, 2);
        const packageBuffer = Buffer.from(packageContent, 'utf8');
        await vscode.workspace.fs.writeFile(packageJsonUri, packageBuffer);
    }
    /**
     * Remove single-line and multi-line comments from JSONC
     * Also removes trailing commas and normalizes whitespace for valid JSON
     */
    _removeJsonComments(jsonString) {
        // Normalize line endings and remove control characters
        let cleaned = jsonString.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
        // Remove single-line comments
        cleaned = cleaned.replace(/\/\/.*$/gm, '');
        // Remove multi-line comments
        cleaned = cleaned.replace(/\/\*[\s\S]*?\*\//g, '');
        // Remove trailing commas
        cleaned = cleaned.replace(/,(\s*[}\]])/g, '$1');
        // Remove empty lines and normalize spacing
        cleaned = cleaned.replace(/^\s*\n/gm, '');
        return cleaned;
    }
    /**
     * Generate the HTML for the webview, including CSP and resource URIs
     */
    _getHtmlForWebview(webview) {
        // Get the local path to main script run in the webview
        const scriptPathOnDisk = vscode.Uri.file(path.join(this._extensionUri.fsPath, 'media', 'bundle.js'));
        const scriptUri = webview.asWebviewUri(scriptPathOnDisk);
        // Get the local path to the CSS file
        const stylePathOnDisk = vscode.Uri.file(path.join(this._extensionUri.fsPath, 'src/webview', 'styles.css'));
        const styleUri = webview.asWebviewUri(stylePathOnDisk);
        // Use a nonce to whitelist scripts
        const nonce = getNonce();
        return `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; 
          script-src ${webview.cspSource} 'nonce-${nonce}' https://unpkg.com; 
          style-src ${webview.cspSource} 'unsafe-inline' https://unpkg.com;
          img-src ${webview.cspSource} https:;
          font-src ${webview.cspSource} https:;">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link href="${styleUri}" rel="stylesheet">
        <title>Theme Editor</title>
      </head>
      <body>
        <div id="root"></div>
        <script nonce="${nonce}" src="${scriptUri}"></script>
      </body>
      </html>`;
    }
}
ThemeEditorPanel.viewType = 'themeEditor';
/**
 * Generate a random nonce for CSP
 */
function getNonce() {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}
// No-op deactivate (required by VS Code extension API)
function deactivate() { }
//# sourceMappingURL=extension.js.map