"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemePreview = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
// src/webview/components/ThemePreview.tsx
const react_1 = require("react");
const theme_1 = require("../../types/theme");
const ThemePreview = ({ theme, language, onLanguageChange }) => {
    const editorRef = (0, react_1.useRef)(null);
    const [editor, setEditor] = (0, react_1.useState)(null);
    const [isMonacoLoaded, setIsMonacoLoaded] = (0, react_1.useState)(false);
    // Load Monaco Editor
    (0, react_1.useEffect)(() => {
        if (window.monaco) {
            setIsMonacoLoaded(true);
            return;
        }
        // Configure Monaco loader
        if (!window.require) {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/monaco-editor@0.45.0/min/vs/loader.js';
            script.onload = () => {
                window.require.config({
                    paths: { vs: 'https://unpkg.com/monaco-editor@0.45.0/min/vs' }
                });
                window.require(['vs/editor/editor.main'], () => {
                    setIsMonacoLoaded(true);
                });
            };
            document.head.appendChild(script);
        }
    }, []);
    // Initialize editor when Monaco is loaded
    (0, react_1.useEffect)(() => {
        if (!isMonacoLoaded || !editorRef.current || editor)
            return;
        const newEditor = window.monaco.editor.create(editorRef.current, {
            value: theme_1.PREVIEW_SAMPLES[language] || theme_1.PREVIEW_SAMPLES.javascript,
            language: language,
            theme: 'vs-dark', // Will be replaced with custom theme
            automaticLayout: true,
            minimap: { enabled: true },
            fontSize: 14,
            lineHeight: 20,
            fontFamily: "'Cascadia Code', 'Fira Code', 'SF Mono', Monaco, Menlo, Consolas, monospace",
        });
        setEditor(newEditor);
        return () => {
            if (newEditor) {
                newEditor.dispose();
            }
        };
    }, [isMonacoLoaded]);
    // Update theme when it changes
    (0, react_1.useEffect)(() => {
        if (!editor || !window.monaco)
            return;
        try {
            const monacoTheme = convertVSCodeThemeToMonaco(theme);
            window.monaco.editor.defineTheme('customTheme', monacoTheme);
            window.monaco.editor.setTheme('customTheme');
        }
        catch (error) {
            console.error('Error applying theme:', error);
        }
    }, [editor, theme]);
    // Update language when it changes
    (0, react_1.useEffect)(() => {
        if (!editor)
            return;
        const model = editor.getModel();
        if (model) {
            const sampleCode = theme_1.PREVIEW_SAMPLES[language];
            if (sampleCode) {
                model.setValue(sampleCode);
                window.monaco.editor.setModelLanguage(model, language);
            }
        }
    }, [editor, language]);
    const availableLanguages = Object.keys(theme_1.PREVIEW_SAMPLES);
    return ((0, jsx_runtime_1.jsxs)("div", { className: "theme-preview", children: [(0, jsx_runtime_1.jsxs)("div", { className: "theme-preview__header", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Live Preview" }), (0, jsx_runtime_1.jsxs)("div", { className: "theme-preview__controls", children: [(0, jsx_runtime_1.jsx)("label", { htmlFor: "language-select", children: "Language:" }), (0, jsx_runtime_1.jsx)("select", { id: "language-select", value: language, onChange: (e) => onLanguageChange(e.target.value), className: "theme-preview__language-select", children: availableLanguages.map(lang => ((0, jsx_runtime_1.jsx)("option", { value: lang, children: lang.charAt(0).toUpperCase() + lang.slice(1) }, lang))) })] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "theme-preview__editor-container", children: [(0, jsx_runtime_1.jsx)("div", { ref: editorRef, className: "theme-preview__editor", style: { height: '400px', border: '1px solid var(--vscode-panel-border)' } }), !isMonacoLoaded && ((0, jsx_runtime_1.jsxs)("div", { className: "theme-preview__loading", children: [(0, jsx_runtime_1.jsx)("div", { className: "loading-spinner" }), (0, jsx_runtime_1.jsx)("span", { children: "Loading Monaco Editor..." })] }))] }), (0, jsx_runtime_1.jsx)("div", { className: "theme-preview__info", children: (0, jsx_runtime_1.jsxs)("div", { className: "theme-preview__theme-info", children: [(0, jsx_runtime_1.jsxs)("span", { className: "theme-info-item", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Theme:" }), " ", theme.name] }), (0, jsx_runtime_1.jsxs)("span", { className: "theme-info-item", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Type:" }), " ", theme.type] }), (0, jsx_runtime_1.jsxs)("span", { className: "theme-info-item", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Colors:" }), " ", Object.keys(theme.colors).length] }), (0, jsx_runtime_1.jsxs)("span", { className: "theme-info-item", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Token Rules:" }), " ", theme.tokenColors?.length || 0] })] }) })] }));
};
exports.ThemePreview = ThemePreview;
/**
 * Convert VS Code theme to Monaco Editor theme format
 */
function convertVSCodeThemeToMonaco(theme) {
    const rules = [];
    const colors = {};
    // Convert tokenColors to Monaco rules
    if (theme.tokenColors) {
        theme.tokenColors.forEach((rule, index) => {
            if (!rule.scope || !rule.settings)
                return;
            const scopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
            scopes.forEach(scope => {
                const monacoRule = {
                    token: scope.replace(/\./g, '.'),
                };
                if (rule.settings.foreground) {
                    monacoRule.foreground = rule.settings.foreground.replace('#', '');
                }
                if (rule.settings.background) {
                    monacoRule.background = rule.settings.background.replace('#', '');
                }
                if (rule.settings.fontStyle) {
                    if (rule.settings.fontStyle.includes('italic')) {
                        monacoRule.fontStyle = 'italic';
                    }
                    if (rule.settings.fontStyle.includes('bold')) {
                        monacoRule.fontStyle = (monacoRule.fontStyle || '') + ' bold';
                    }
                    if (rule.settings.fontStyle.includes('underline')) {
                        monacoRule.fontStyle = (monacoRule.fontStyle || '') + ' underline';
                    }
                }
                rules.push(monacoRule);
            });
        });
    }
    // Convert semantic token colors
    if (theme.semanticTokenColors) {
        Object.entries(theme.semanticTokenColors).forEach(([token, settings]) => {
            if (typeof settings === 'string') {
                rules.push({
                    token: token,
                    foreground: settings.replace('#', '')
                });
            }
            else if (settings && typeof settings === 'object') {
                const rule = { token: token };
                if (settings.foreground) {
                    rule.foreground = settings.foreground.replace('#', '');
                }
                if (settings.fontStyle) {
                    rule.fontStyle = settings.fontStyle;
                }
                rules.push(rule);
            }
        });
    }
    // Map VS Code colors to Monaco colors
    const colorMappings = {
        'editor.background': 'editor.background',
        'editor.foreground': 'editor.foreground',
        'editor.selectionBackground': 'editor.selectionBackground',
        'editor.lineHighlightBackground': 'editor.lineHighlightBackground',
        'editor.findMatchBackground': 'editor.findMatchBackground',
        'editor.findMatchHighlightBackground': 'editor.findMatchHighlightBackground',
        'editorCursor.foreground': 'editorCursor.foreground',
        'editorWhitespace.foreground': 'editorWhitespace.foreground',
        'editorLineNumber.foreground': 'editorLineNumber.foreground',
        'editorLineNumber.activeForeground': 'editorLineNumber.activeForeground',
        'editorIndentGuide.background': 'editorIndentGuide.background',
        'editorIndentGuide.activeBackground': 'editorIndentGuide.activeBackground',
        'editor.wordHighlightBackground': 'editor.wordHighlightBackground',
        'editor.wordHighlightStrongBackground': 'editor.wordHighlightStrongBackground',
        'editorBracketMatch.background': 'editorBracketMatch.background',
        'editorBracketMatch.border': 'editorBracketMatch.border',
        'editorOverviewRuler.border': 'editorOverviewRuler.border',
        'editorGutter.background': 'editorGutter.background',
        'editorError.foreground': 'editorError.foreground',
        'editorWarning.foreground': 'editorWarning.foreground',
        'editorInfo.foreground': 'editorInfo.foreground',
        'editorHint.foreground': 'editorHint.foreground'
    };
    // Apply color mappings
    Object.entries(colorMappings).forEach(([vscodeColor, monacoColor]) => {
        if (theme.colors[vscodeColor]) {
            colors[monacoColor] = theme.colors[vscodeColor];
        }
    });
    return {
        base: theme.type === 'light' ? 'vs' : 'vs-dark',
        inherit: true,
        rules: rules,
        colors: colors
    };
}
//# sourceMappingURL=ThemePreview.js.map