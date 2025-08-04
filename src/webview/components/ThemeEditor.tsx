// src/webview/components/ThemeEditor.tsx
import React, { useState, useEffect, useMemo } from 'react';
import { VSCodeTheme, ThemeEditorState, ColorCategory } from '../../types/theme';
import { categorizeColors, searchColors, getCategoryOrder } from '../utils/color-categories';
import { ColorPicker } from './ColorPicker';
import { ThemePreview } from './ThemePreview';

interface ThemeEditorProps {
  initialTheme: VSCodeTheme;
  onThemeChange: (theme: VSCodeTheme) => void;
  onSave: (theme: VSCodeTheme) => void;
}

export const ThemeEditor: React.FC<ThemeEditorProps> = ({ 
  initialTheme, 
  onThemeChange,
  onSave 
}) => {
  const [state, setState] = useState<ThemeEditorState>({
    theme: initialTheme,
    selectedCategory: 'Global Colors',
    searchFilter: '',
    previewLanguage: 'javascript',
    isDirty: false
  });

  const [showPreview, setShowPreview] = useState(true);
  const [showJsonView, setShowJsonView] = useState(false);

  // Categorize colors
  const categorizedColors = useMemo(() => {
    const categories = categorizeColors(state.theme.colors);
    return state.searchFilter 
      ? searchColors(categories, state.searchFilter)
      : categories;
  }, [state.theme.colors, state.searchFilter]);

  const categoryOrder = getCategoryOrder();
  const availableCategories = categoryOrder.filter(category => 
    categorizedColors.has(category) && categorizedColors.get(category)!.length > 0
  );

  // Update theme
  const updateTheme = (newTheme: VSCodeTheme) => {
    setState(prev => ({ ...prev, theme: newTheme, isDirty: true }));
    onThemeChange(newTheme);
  };

  // Update color
  const updateColor = (key: string, color: string) => {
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
  const updateThemeName = (name: string) => {
    updateTheme({ ...state.theme, name });
  };

  const updateThemeType = (type: 'light' | 'dark') => {
    updateTheme({ ...state.theme, type });
  };

  return (
    <div className="theme-editor">
      {/* Header */}
      <div className="theme-editor__header">
        <div className="theme-editor__title">
          <h1>Theme Editor</h1>
          {state.isDirty && <span className="theme-editor__dirty-indicator">●</span>}
        </div>
        
        <div className="theme-editor__controls">
          <button
            className="btn btn--secondary"
            onClick={() => setShowPreview(!showPreview)}
          >
            {showPreview ? 'Hide' : 'Show'} Preview
          </button>
          <button
            className="btn btn--secondary"
            onClick={() => setShowJsonView(!showJsonView)}
          >
            {showJsonView ? 'Hide' : 'Show'} JSON
          </button>
          <button className="btn" onClick={handleExport}>
            Export Theme
          </button>
          <button className="btn btn--primary" onClick={handleSave}>
            Save Theme
          </button>
        </div>
      </div>

      {/* Theme Metadata */}
      <div className="theme-editor__metadata">
        <div className="theme-metadata">
          <div className="theme-metadata__field">
            <label htmlFor="theme-name">Theme Name</label>
            <input
              id="theme-name"
              type="text"
              value={state.theme.name}
              onChange={(e) => updateThemeName(e.target.value)}
              className="theme-metadata__input"
            />
          </div>
          
          <div className="theme-metadata__field">
            <label htmlFor="theme-type">Theme Type</label>
            <select
              id="theme-type"
              value={state.theme.type}
              onChange={(e) => updateThemeType(e.target.value as 'light' | 'dark')}
              className="theme-metadata__select"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>
        </div>
      </div>

      <div className="theme-editor__content">
        {/* Sidebar */}
        <div className="theme-editor__sidebar">
          {/* Search */}
          <div className="theme-editor__search">
            <input
              type="text"
              placeholder="Search colors..."
              value={state.searchFilter}
              onChange={(e) => setState(prev => ({ ...prev, searchFilter: e.target.value }))}
              className="theme-editor__search-input"
            />
          </div>

          {/* Category Navigation */}
          <div className="theme-editor__categories">
            <h3>Categories</h3>
            <ul className="category-list">
              {availableCategories.map(category => {
                const colors = categorizedColors.get(category) || [];
                return (
                  <li key={category}>
                    <button
                      className={`category-item ${
                        state.selectedCategory === category ? 'category-item--active' : ''
                      }`}
                      onClick={() => setState(prev => ({ ...prev, selectedCategory: category }))}
                    >
                      <span className="category-item__name">{category}</span>
                      <span className="category-item__count">{colors.length}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="theme-editor__main">
          {/* Color List */}
          <div className="theme-editor__colors">
            <div className="colors-section">
              <h2>{state.selectedCategory}</h2>
              <div className="colors-grid">
                {(categorizedColors.get(state.selectedCategory as ColorCategory) || []).map(color => (
                  <ColorPicker
                    key={color.key}
                    color={color.value}
                    onChange={(newColor) => updateColor(color.key, newColor)}
                    label={color.name}
                    description={color.description}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* JSON View */}
          {showJsonView && (
            <div className="theme-editor__json">
              <h3>Theme JSON</h3>
              <pre className="json-viewer">
                {JSON.stringify(state.theme, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Preview Panel */}
        {showPreview && (
          <div className="theme-editor__preview">
            <ThemePreview
              theme={state.theme}
              language={state.previewLanguage}
              onLanguageChange={(language) => 
                setState(prev => ({ ...prev, previewLanguage: language }))
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};
