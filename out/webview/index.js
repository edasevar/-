"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
// src/webview/index.tsx
const react_1 = __importDefault(require("react"));
const client_1 = require("react-dom/client");
const ThemeEditor_1 = require("./components/ThemeEditor");
require("./styles.css");
const vscode = acquireVsCodeApi();
const App = () => {
    const [theme, setTheme] = react_1.default.useState(null);
    const [isLoading, setIsLoading] = react_1.default.useState(true);
    react_1.default.useEffect(() => {
        // Listen for theme data from extension
        const handleMessage = (event) => {
            const message = event.data;
            switch (message.command) {
                case 'setTheme':
                    setTheme(message.theme);
                    setIsLoading(false);
                    break;
                case 'themeUpdated':
                    // Theme was successfully updated - no action needed
                    break;
                case 'error':
                    console.error('Theme Editor Error:', message.error);
                    setIsLoading(false);
                    break;
            }
        };
        window.addEventListener('message', handleMessage);
        // Request initial theme data
        vscode.postMessage({ command: 'getTheme' });
        return () => {
            window.removeEventListener('message', handleMessage);
        };
    }, []);
    const handleThemeChange = (newTheme) => {
        setTheme(newTheme);
        // Send theme update to extension
        vscode.postMessage({
            command: 'updateTheme',
            theme: newTheme
        });
    };
    const handleSave = (themeToSave) => {
        vscode.postMessage({
            command: 'saveTheme',
            theme: themeToSave
        });
    };
    if (isLoading) {
        return ((0, jsx_runtime_1.jsxs)("div", { className: "loading-container", children: [(0, jsx_runtime_1.jsx)("div", { className: "loading-spinner" }), (0, jsx_runtime_1.jsx)("h2", { children: "Loading Theme Editor..." }), (0, jsx_runtime_1.jsx)("p", { children: "Preparing your theme editing experience" })] }));
    }
    if (!theme) {
        return ((0, jsx_runtime_1.jsxs)("div", { className: "error-container", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Error Loading Theme" }), (0, jsx_runtime_1.jsx)("p", { children: "Could not load the theme data. Please try refreshing the editor." }), (0, jsx_runtime_1.jsx)("button", { className: "btn btn--primary", onClick: () => {
                        setIsLoading(true);
                        vscode.postMessage({ command: 'getTheme' });
                    }, children: "Retry" })] }));
    }
    return ((0, jsx_runtime_1.jsx)(ThemeEditor_1.ThemeEditor, { initialTheme: theme, onThemeChange: handleThemeChange, onSave: handleSave }));
};
// Initialize React app
const container = document.getElementById('root');
if (container) {
    const root = (0, client_1.createRoot)(container);
    root.render((0, jsx_runtime_1.jsx)(App, {}));
}
//# sourceMappingURL=index.js.map