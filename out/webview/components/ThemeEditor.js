"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeEditor = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
// src/webview/components/ThemeEditor.tsx
const react_1 = require("react");
const color_categories_1 = require("../utils/color-categories");
const ColorPicker_1 = require("./ColorPicker");
const ThemePreview_1 = require("./ThemePreview");
const ThemeEditor = ({ initialTheme, onThemeChange, onSave }) => {
    const [state, setState] = (0, react_1.useState)({
        theme: initialTheme,
        selectedCategory: 'Global Colors',
        searchFilter: '',
        previewLanguage: 'javascript',
        isDirty: false
    });
    const [showPreview, setShowPreview] = (0, react_1.useState)(true);
    const [showJsonView, setShowJsonView] = (0, react_1.useState)(false);
    // Categorize colors
    const categorizedColors = (0, react_1.useMemo)(() => {
        const categories = (0, color_categories_1.categorizeColors)(state.theme.colors);
        return state.searchFilter
            ? (0, color_categories_1.searchColors)(categories, state.searchFilter)
            : categories;
    }, [state.theme.colors, state.searchFilter]);
    const categoryOrder = (0, color_categories_1.getCategoryOrder)();
    const availableCategories = categoryOrder.filter(category => categorizedColors.has(category) && categorizedColors.get(category).length > 0);
    // Update theme
    const updateTheme = (newTheme) => {
        setState(prev => ({ ...prev, theme: newTheme, isDirty: true }));
        onThemeChange(newTheme);
    };
    // Update color
    const updateColor = (key, color) => {
        const newTheme = {
            ...state.theme,
            colors: {
                ...state.theme.colors,
                [key]: color
            }
        };
        updateTheme(newTheme);
    };
    // Handle save
    const handleSave = () => {
        onSave(state.theme);
        setState(prev => ({ ...prev, isDirty: false }));
    };
    // Handle export
    const handleExport = () => {
        const dataStr = JSON.stringify(state.theme, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${state.theme.name.toLowerCase().replace(/\s+/g, '-')}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };
    // Handle theme metadata changes
    const updateThemeName = (name) => {
        updateTheme({ ...state.theme, name });
    };
    const updateThemeType = (type) => {
        updateTheme({ ...state.theme, type });
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "theme-editor", children: [(0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__header", children: [(0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__title", children: [(0, jsx_runtime_1.jsx)("h1", { children: "Theme Editor" }), state.isDirty && (0, jsx_runtime_1.jsx)("span", { className: "theme-editor__dirty-indicator", children: "\u25CF" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__controls", children: [(0, jsx_runtime_1.jsxs)("button", { className: "btn btn--secondary", onClick: () => setShowPreview(!showPreview), children: [showPreview ? 'Hide' : 'Show', " Preview"] }), (0, jsx_runtime_1.jsxs)("button", { className: "btn btn--secondary", onClick: () => setShowJsonView(!showJsonView), children: [showJsonView ? 'Hide' : 'Show', " JSON"] }), (0, jsx_runtime_1.jsx)("button", { className: "btn", onClick: handleExport, children: "Export Theme" }), (0, jsx_runtime_1.jsx)("button", { className: "btn btn--primary", onClick: handleSave, children: "Save Theme" })] })] }), (0, jsx_runtime_1.jsx)("div", { className: "theme-editor__metadata", children: (0, jsx_runtime_1.jsxs)("div", { className: "theme-metadata", children: [(0, jsx_runtime_1.jsxs)("div", { className: "theme-metadata__field", children: [(0, jsx_runtime_1.jsx)("label", { htmlFor: "theme-name", children: "Theme Name" }), (0, jsx_runtime_1.jsx)("input", { id: "theme-name", type: "text", value: state.theme.name, onChange: (e) => updateThemeName(e.target.value), className: "theme-metadata__input" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "theme-metadata__field", children: [(0, jsx_runtime_1.jsx)("label", { htmlFor: "theme-type", children: "Theme Type" }), (0, jsx_runtime_1.jsxs)("select", { id: "theme-type", value: state.theme.type, onChange: (e) => updateThemeType(e.target.value), className: "theme-metadata__select", children: [(0, jsx_runtime_1.jsx)("option", { value: "dark", children: "Dark" }), (0, jsx_runtime_1.jsx)("option", { value: "light", children: "Light" })] })] })] }) }), (0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__content", children: [(0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__sidebar", children: [(0, jsx_runtime_1.jsx)("div", { className: "theme-editor__search", children: (0, jsx_runtime_1.jsx)("input", { type: "text", placeholder: "Search colors...", value: state.searchFilter, onChange: (e) => setState(prev => ({ ...prev, searchFilter: e.target.value })), className: "theme-editor__search-input" }) }), (0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__categories", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Categories" }), (0, jsx_runtime_1.jsx)("ul", { className: "category-list", children: availableCategories.map(category => {
                                            const colors = categorizedColors.get(category) || [];
                                            return ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsxs)("button", { className: `category-item ${state.selectedCategory === category ? 'category-item--active' : ''}`, onClick: () => setState(prev => ({ ...prev, selectedCategory: category })), children: [(0, jsx_runtime_1.jsx)("span", { className: "category-item__name", children: category }), (0, jsx_runtime_1.jsx)("span", { className: "category-item__count", children: colors.length })] }) }, category));
                                        }) })] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__main", children: [(0, jsx_runtime_1.jsx)("div", { className: "theme-editor__colors", children: (0, jsx_runtime_1.jsxs)("div", { className: "colors-section", children: [(0, jsx_runtime_1.jsx)("h2", { children: state.selectedCategory }), (0, jsx_runtime_1.jsx)("div", { className: "colors-grid", children: (categorizedColors.get(state.selectedCategory) || []).map(color => ((0, jsx_runtime_1.jsx)(ColorPicker_1.ColorPicker, { color: color.value, onChange: (newColor) => updateColor(color.key, newColor), label: color.name, description: color.description }, color.key))) })] }) }), showJsonView && ((0, jsx_runtime_1.jsxs)("div", { className: "theme-editor__json", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Theme JSON" }), (0, jsx_runtime_1.jsx)("pre", { className: "json-viewer", children: JSON.stringify(state.theme, null, 2) })] }))] }), showPreview && ((0, jsx_runtime_1.jsx)("div", { className: "theme-editor__preview", children: (0, jsx_runtime_1.jsx)(ThemePreview_1.ThemePreview, { theme: state.theme, language: state.previewLanguage, onLanguageChange: (language) => setState(prev => ({ ...prev, previewLanguage: language })) }) }))] })] }));
};
exports.ThemeEditor = ThemeEditor;
//# sourceMappingURL=ThemeEditor.js.map