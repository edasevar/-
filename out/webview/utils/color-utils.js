"use strict";
// src/webview/utils/color-utils.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.hexToRgb = hexToRgb;
exports.rgbToHex = rgbToHex;
exports.hexToHsl = hexToHsl;
exports.hslToHex = hslToHex;
exports.isLightColor = isLightColor;
exports.getContrastRatio = getContrastRatio;
exports.generateColorVariations = generateColorVariations;
exports.isValidHex = isValidHex;
exports.normalizeHex = normalizeHex;
exports.getReadableTextColor = getReadableTextColor;
exports.blendColors = blendColors;
exports.generateRandomColor = generateRandomColor;
exports.extractAlpha = extractAlpha;
exports.colorWithAlphaToHex = colorWithAlphaToHex;
/**
 * Convert hex color to RGB values
 */
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}
/**
 * Convert RGB to hex color
 */
function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
/**
 * Convert hex color to HSL
 */
function hexToHsl(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb)
        return null;
    const { r, g, b } = rgb;
    const rNorm = r / 255;
    const gNorm = g / 255;
    const bNorm = b / 255;
    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case rNorm:
                h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0);
                break;
            case gNorm:
                h = (bNorm - rNorm) / d + 2;
                break;
            case bNorm:
                h = (rNorm - gNorm) / d + 4;
                break;
        }
        h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
}
/**
 * Convert HSL to hex color
 */
function hslToHex(h, s, l) {
    h = h / 360;
    s = s / 100;
    l = l / 100;
    const hue2rgb = (p, q, t) => {
        if (t < 0)
            t += 1;
        if (t > 1)
            t -= 1;
        if (t < 1 / 6)
            return p + (q - p) * 6 * t;
        if (t < 1 / 2)
            return q;
        if (t < 2 / 3)
            return p + (q - p) * (2 / 3 - t) * 6;
        return p;
    };
    let r, g, b;
    if (s === 0) {
        r = g = b = l; // achromatic
    }
    else {
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        r = hue2rgb(p, q, h + 1 / 3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1 / 3);
    }
    return rgbToHex(Math.round(r * 255), Math.round(g * 255), Math.round(b * 255));
}
/**
 * Check if a color is light or dark
 */
function isLightColor(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb)
        return false;
    // Calculate relative luminance
    const { r, g, b } = rgb;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5;
}
/**
 * Get contrast ratio between two colors
 */
function getContrastRatio(color1, color2) {
    const getLuminance = (hex) => {
        const rgb = hexToRgb(hex);
        if (!rgb)
            return 0;
        const { r, g, b } = rgb;
        const [rs, gs, bs] = [r, g, b].map(c => {
            c = c / 255;
            return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };
    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
}
/**
 * Generate color variations (lighter/darker)
 */
function generateColorVariations(hex) {
    const hsl = hexToHsl(hex);
    if (!hsl)
        return {
            lighter: [],
            darker: [],
            original: hex,
            complementary: hex,
            analogous: [],
            triadic: []
        };
    const { h, s, l } = hsl;
    // Generate lighter and darker variations
    const lighter = [];
    const darker = [];
    for (let i = 1; i <= 5; i++) {
        const lightness = Math.min(100, l + i * 10);
        lighter.push(hslToHex(h, s, lightness));
        const darkness = Math.max(0, l - i * 10);
        darker.push(hslToHex(h, s, darkness));
    }
    // Complementary color (180 degrees opposite)
    const complementary = hslToHex((h + 180) % 360, s, l);
    // Analogous colors (30 degrees on each side)
    const analogous = [
        hslToHex((h + 30) % 360, s, l),
        hslToHex((h - 30 + 360) % 360, s, l)
    ];
    // Triadic colors (120 degrees apart)
    const triadic = [
        hslToHex((h + 120) % 360, s, l),
        hslToHex((h + 240) % 360, s, l)
    ];
    return {
        lighter,
        darker,
        original: hex,
        complementary,
        analogous,
        triadic
    };
}
/**
 * Validate hex color format
 */
function isValidHex(hex) {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
}
/**
 * Normalize hex color (expand 3-digit to 6-digit)
 */
function normalizeHex(hex) {
    if (!hex.startsWith('#')) {
        hex = '#' + hex;
    }
    if (hex.length === 4) {
        // Expand 3-digit hex to 6-digit
        return '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    return hex.toUpperCase();
}
/**
 * Get readable text color (black or white) for background
 */
function getReadableTextColor(backgroundColor) {
    return isLightColor(backgroundColor) ? '#000000' : '#FFFFFF';
}
/**
 * Blend two colors
 */
function blendColors(color1, color2, ratio = 0.5) {
    const rgb1 = hexToRgb(color1);
    const rgb2 = hexToRgb(color2);
    if (!rgb1 || !rgb2)
        return color1;
    const r = Math.round(rgb1.r * (1 - ratio) + rgb2.r * ratio);
    const g = Math.round(rgb1.g * (1 - ratio) + rgb2.g * ratio);
    const b = Math.round(rgb1.b * (1 - ratio) + rgb2.b * ratio);
    return rgbToHex(r, g, b);
}
/**
 * Generate a random hex color
 */
function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
/**
 * Extract alpha from rgba/hsla color string
 */
function extractAlpha(colorString) {
    const rgbaMatch = colorString.match(/rgba?\(.*?,\s*([\d.]+)\)/);
    const hslaMatch = colorString.match(/hsla?\(.*?,\s*([\d.]+)\)/);
    if (rgbaMatch)
        return parseFloat(rgbaMatch[1]);
    if (hslaMatch)
        return parseFloat(hslaMatch[1]);
    return 1; // Default to opaque
}
/**
 * Convert color with alpha to hex with opacity suffix
 */
function colorWithAlphaToHex(color, alpha = 1) {
    let hex = color;
    // If it's rgb/rgba, convert to hex first
    const rgbMatch = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (rgbMatch) {
        hex = rgbToHex(parseInt(rgbMatch[1]), parseInt(rgbMatch[2]), parseInt(rgbMatch[3]));
    }
    // Add alpha if not fully opaque
    if (alpha < 1 && alpha >= 0) {
        const alphaHex = Math.round(alpha * 255).toString(16).padStart(2, '0');
        hex += alphaHex;
    }
    return hex;
}
//# sourceMappingURL=color-utils.js.map