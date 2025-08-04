// src/webview/components/ColorPicker.tsx
import React, { useState, useRef, useEffect } from 'react';
import { hexToHsl, hslToHex, isValidHex, normalizeHex, generateColorVariations } from '../utils/color-utils';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  label: string;
  description?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ 
  color, 
  onChange, 
  label, 
  description 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(color);
  const [showVariations, setShowVariations] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(color);
  }, [color]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowVariations(false);
      }
    };

    if (isOpen || showVariations) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, showVariations]);

  const handleInputChange = (value: string) => {
    setInputValue(value);
    if (isValidHex(value)) {
      onChange(normalizeHex(value));
    }
  };

  const handleInputBlur = () => {
    if (!isValidHex(inputValue)) {
      setInputValue(color); // Reset to last valid color
    }
  };

  const variations = generateColorVariations(color);

  return (
    <div className="color-picker" ref={pickerRef}>
      <div className="color-picker__main">
        <div 
          className="color-picker__swatch"
          style={{ backgroundColor: color }}
          onClick={() => setIsOpen(!isOpen)}
          title={`Click to open color picker for ${label}`}
        />
        
        <div className="color-picker__info">
          <label className="color-picker__label" title={description}>
            {label}
          </label>
          {description && (
            <div className="color-picker__description">
              {description}
            </div>
          )}
        </div>
        
        <div className="color-picker__input-group">
          <input
            type="text"
            className="color-picker__input"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            onBlur={handleInputBlur}
            placeholder="#000000"
          />
          <input
            type="color"
            className="color-picker__native"
            value={color}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>

        <button
          className="color-picker__variations-btn"
          onClick={() => setShowVariations(!showVariations)}
          title="Show color variations"
        >
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 8a6 6 0 1 1 12 0A6 6 0 0 1 2 8z"/>
            <path d="M8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
          </svg>
        </button>
      </div>

      {(isOpen || showVariations) && (
        <div className="color-picker__panel">
          {showVariations && (
            <div className="color-variations">
              <div className="color-variations__section">
                <h4>Lighter</h4>
                <div className="color-variations__swatches">
                  {variations.lighter.map((varColor, index) => (
                    <div
                      key={`lighter-${index}`}
                      className="color-variations__swatch"
                      style={{ backgroundColor: varColor }}
                      onClick={() => onChange(varColor)}
                      title={varColor}
                    />
                  ))}
                </div>
              </div>
              
              <div className="color-variations__section">
                <h4>Darker</h4>
                <div className="color-variations__swatches">
                  {variations.darker.map((varColor, index) => (
                    <div
                      key={`darker-${index}`}
                      className="color-variations__swatch"
                      style={{ backgroundColor: varColor }}
                      onClick={() => onChange(varColor)}
                      title={varColor}
                    />
                  ))}
                </div>
              </div>

              <div className="color-variations__section">
                <h4>Color Harmony</h4>
                <div className="color-variations__swatches">
                  <div
                    className="color-variations__swatch"
                    style={{ backgroundColor: variations.complementary }}
                    onClick={() => onChange(variations.complementary)}
                    title={`Complementary: ${variations.complementary}`}
                  />
                  {variations.analogous.map((varColor, index) => (
                    <div
                      key={`analogous-${index}`}
                      className="color-variations__swatch"
                      style={{ backgroundColor: varColor }}
                      onClick={() => onChange(varColor)}
                      title={`Analogous: ${varColor}`}
                    />
                  ))}
                  {variations.triadic.map((varColor, index) => (
                    <div
                      key={`triadic-${index}`}
                      className="color-variations__swatch"
                      style={{ backgroundColor: varColor }}
                      onClick={() => onChange(varColor)}
                      title={`Triadic: ${varColor}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="color-picker__advanced">
            <HSLSliders color={color} onChange={onChange} />
          </div>
        </div>
      )}
    </div>
  );
};

interface HSLSlidersProps {
  color: string;
  onChange: (color: string) => void;
}

const HSLSliders: React.FC<HSLSlidersProps> = ({ color, onChange }) => {
  const hsl = hexToHsl(color);
  if (!hsl) return null;

  const { h, s, l } = hsl;

  const handleHueChange = (value: number) => {
    onChange(hslToHex(value, s, l));
  };

  const handleSaturationChange = (value: number) => {
    onChange(hslToHex(h, value, l));
  };

  const handleLightnessChange = (value: number) => {
    onChange(hslToHex(h, s, value));
  };

  return (
    <div className="hsl-sliders">
      <div className="hsl-slider">
        <label>Hue: {Math.round(h)}°</label>
        <input
          type="range"
          min="0"
          max="360"
          value={h}
          onChange={(e) => handleHueChange(parseInt(e.target.value))}
          className="hsl-slider__input hsl-slider__hue"
        />
      </div>
      
      <div className="hsl-slider">
        <label>Saturation: {Math.round(s)}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={s}
          onChange={(e) => handleSaturationChange(parseInt(e.target.value))}
          className="hsl-slider__input hsl-slider__saturation"
        />
      </div>
      
      <div className="hsl-slider">
        <label>Lightness: {Math.round(l)}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={l}
          onChange={(e) => handleLightnessChange(parseInt(e.target.value))}
          className="hsl-slider__input hsl-slider__lightness"
        />
      </div>
    </div>
  );
};
