"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ColorPicker = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
// src/webview/components/ColorPicker.tsx
const react_1 = require("react");
const color_utils_1 = require("../utils/color-utils");
const ColorPicker = ({ color, onChange, label, description }) => {
    const [isOpen, setIsOpen] = (0, react_1.useState)(false);
    const [inputValue, setInputValue] = (0, react_1.useState)(color);
    const [showVariations, setShowVariations] = (0, react_1.useState)(false);
    const pickerRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        setInputValue(color);
    }, [color]);
    (0, react_1.useEffect)(() => {
        const handleClickOutside = (event) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target)) {
                setIsOpen(false);
                setShowVariations(false);
            }
        };
        if (isOpen || showVariations) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [isOpen, showVariations]);
    const handleInputChange = (value) => {
        setInputValue(value);
        if ((0, color_utils_1.isValidHex)(value)) {
            onChange((0, color_utils_1.normalizeHex)(value));
        }
    };
    const handleInputBlur = () => {
        if (!(0, color_utils_1.isValidHex)(inputValue)) {
            setInputValue(color); // Reset to last valid color
        }
    };
    const variations = (0, color_utils_1.generateColorVariations)(color);
    return ((0, jsx_runtime_1.jsxs)("div", { className: "color-picker", ref: pickerRef, children: [(0, jsx_runtime_1.jsxs)("div", { className: "color-picker__main", children: [(0, jsx_runtime_1.jsx)("div", { className: "color-picker__swatch", style: { backgroundColor: color }, onClick: () => setIsOpen(!isOpen), title: `Click to open color picker for ${label}` }), (0, jsx_runtime_1.jsxs)("div", { className: "color-picker__info", children: [(0, jsx_runtime_1.jsx)("label", { className: "color-picker__label", title: description, children: label }), description && ((0, jsx_runtime_1.jsx)("div", { className: "color-picker__description", children: description }))] }), (0, jsx_runtime_1.jsxs)("div", { className: "color-picker__input-group", children: [(0, jsx_runtime_1.jsx)("input", { type: "text", className: "color-picker__input", value: inputValue, onChange: (e) => handleInputChange(e.target.value), onBlur: handleInputBlur, placeholder: "#000000" }), (0, jsx_runtime_1.jsx)("input", { type: "color", className: "color-picker__native", value: color, onChange: (e) => onChange(e.target.value) })] }), (0, jsx_runtime_1.jsx)("button", { className: "color-picker__variations-btn", onClick: () => setShowVariations(!showVariations), title: "Show color variations", children: (0, jsx_runtime_1.jsxs)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", children: [(0, jsx_runtime_1.jsx)("path", { d: "M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 8a6 6 0 1 1 12 0A6 6 0 0 1 2 8z" }), (0, jsx_runtime_1.jsx)("path", { d: "M8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" })] }) })] }), (isOpen || showVariations) && ((0, jsx_runtime_1.jsxs)("div", { className: "color-picker__panel", children: [showVariations && ((0, jsx_runtime_1.jsxs)("div", { className: "color-variations", children: [(0, jsx_runtime_1.jsxs)("div", { className: "color-variations__section", children: [(0, jsx_runtime_1.jsx)("h4", { children: "Lighter" }), (0, jsx_runtime_1.jsx)("div", { className: "color-variations__swatches", children: variations.lighter.map((varColor, index) => ((0, jsx_runtime_1.jsx)("div", { className: "color-variations__swatch", style: { backgroundColor: varColor }, onClick: () => onChange(varColor), title: varColor }, `lighter-${index}`))) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "color-variations__section", children: [(0, jsx_runtime_1.jsx)("h4", { children: "Darker" }), (0, jsx_runtime_1.jsx)("div", { className: "color-variations__swatches", children: variations.darker.map((varColor, index) => ((0, jsx_runtime_1.jsx)("div", { className: "color-variations__swatch", style: { backgroundColor: varColor }, onClick: () => onChange(varColor), title: varColor }, `darker-${index}`))) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "color-variations__section", children: [(0, jsx_runtime_1.jsx)("h4", { children: "Color Harmony" }), (0, jsx_runtime_1.jsxs)("div", { className: "color-variations__swatches", children: [(0, jsx_runtime_1.jsx)("div", { className: "color-variations__swatch", style: { backgroundColor: variations.complementary }, onClick: () => onChange(variations.complementary), title: `Complementary: ${variations.complementary}` }), variations.analogous.map((varColor, index) => ((0, jsx_runtime_1.jsx)("div", { className: "color-variations__swatch", style: { backgroundColor: varColor }, onClick: () => onChange(varColor), title: `Analogous: ${varColor}` }, `analogous-${index}`))), variations.triadic.map((varColor, index) => ((0, jsx_runtime_1.jsx)("div", { className: "color-variations__swatch", style: { backgroundColor: varColor }, onClick: () => onChange(varColor), title: `Triadic: ${varColor}` }, `triadic-${index}`)))] })] })] })), (0, jsx_runtime_1.jsx)("div", { className: "color-picker__advanced", children: (0, jsx_runtime_1.jsx)(HSLSliders, { color: color, onChange: onChange }) })] }))] }));
};
exports.ColorPicker = ColorPicker;
const HSLSliders = ({ color, onChange }) => {
    const hsl = (0, color_utils_1.hexToHsl)(color);
    if (!hsl)
        return null;
    const { h, s, l } = hsl;
    const handleHueChange = (value) => {
        onChange((0, color_utils_1.hslToHex)(value, s, l));
    };
    const handleSaturationChange = (value) => {
        onChange((0, color_utils_1.hslToHex)(h, value, l));
    };
    const handleLightnessChange = (value) => {
        onChange((0, color_utils_1.hslToHex)(h, s, value));
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "hsl-sliders", children: [(0, jsx_runtime_1.jsxs)("div", { className: "hsl-slider", children: [(0, jsx_runtime_1.jsxs)("label", { children: ["Hue: ", Math.round(h), "\u00B0"] }), (0, jsx_runtime_1.jsx)("input", { type: "range", min: "0", max: "360", value: h, onChange: (e) => handleHueChange(parseInt(e.target.value)), className: "hsl-slider__input hsl-slider__hue" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "hsl-slider", children: [(0, jsx_runtime_1.jsxs)("label", { children: ["Saturation: ", Math.round(s), "%"] }), (0, jsx_runtime_1.jsx)("input", { type: "range", min: "0", max: "100", value: s, onChange: (e) => handleSaturationChange(parseInt(e.target.value)), className: "hsl-slider__input hsl-slider__saturation" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "hsl-slider", children: [(0, jsx_runtime_1.jsxs)("label", { children: ["Lightness: ", Math.round(l), "%"] }), (0, jsx_runtime_1.jsx)("input", { type: "range", min: "0", max: "100", value: l, onChange: (e) => handleLightnessChange(parseInt(e.target.value)), className: "hsl-slider__input hsl-slider__lightness" })] })] }));
};
//# sourceMappingURL=ColorPicker.js.map