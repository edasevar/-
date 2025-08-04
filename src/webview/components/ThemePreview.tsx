// src/webview/components/ThemePreview.tsx
import React, { useEffect, useRef, useState } from 'react';
import { VSCodeTheme, PREVIEW_SAMPLES } from '../../types/theme';

interface ThemePreviewProps {
  theme: VSCodeTheme;
  language: string;
  onLanguageChange: (language: string) => void;
}

declare global {
  interface Window {
    monaco: any;
    require: any;
  }
}

export const ThemePreview: React.FC<ThemePreviewProps> = ({ 
  theme, 
  language, 
  onLanguageChange 
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [editor, setEditor] = useState<any>(null);
  const [isMonacoLoaded, setIsMonacoLoaded] = useState(false);

  // Load Monaco Editor
  useEffect(() => {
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
  useEffect(() => {
    if (!isMonacoLoaded || !editorRef.current || editor) return;

    const newEditor = window.monaco.editor.create(editorRef.current, {
      value: PREVIEW_SAMPLES[language as keyof typeof PREVIEW_SAMPLES] || PREVIEW_SAMPLES.javascript,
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
  useEffect(() => {
    if (!editor || !window.monaco) return;

    try {
      const monacoTheme = convertVSCodeThemeToMonaco(theme);
      window.monaco.editor.defineTheme('customTheme', monacoTheme);
      window.monaco.editor.setTheme('customTheme');
    } catch (error) {
      console.error('Error applying theme:', error);
    }
  }, [editor, theme]);

  // Update language when it changes
  useEffect(() => {
    if (!editor) return;

    const model = editor.getModel();
    if (model) {
      const sampleCode = PREVIEW_SAMPLES[language as keyof typeof PREVIEW_SAMPLES];
      if (sampleCode) {
        model.setValue(sampleCode);
        window.monaco.editor.setModelLanguage(model, language);
      }
    }
  }, [editor, language]);

  const availableLanguages = Object.keys(PREVIEW_SAMPLES);

  return (
    <div className="theme-preview">
      <div className="theme-preview__header">
        <h3>Live Preview</h3>
        <div className="theme-preview__controls">
          <label htmlFor="language-select">Language:</label>
          <select
            id="language-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="theme-preview__language-select"
          >
            {availableLanguages.map(lang => (
              <option key={lang} value={lang}>
                {lang.charAt(0).toUpperCase() + lang.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="theme-preview__editor-container">
        <div 
          ref={editorRef} 
          className="theme-preview__editor"
          style={{ height: '400px', border: '1px solid var(--vscode-panel-border)' }}
        />
        {!isMonacoLoaded && (
          <div className="theme-preview__loading">
            <div className="loading-spinner"></div>
            <span>Loading Monaco Editor...</span>
          </div>
        )}
      </div>

      <div className="theme-preview__info">
        <div className="theme-preview__theme-info">
          <span className="theme-info-item">
            <strong>Theme:</strong> {theme.name}
          </span>
          <span className="theme-info-item">
            <strong>Type:</strong> {theme.type}
          </span>
          <span className="theme-info-item">
            <strong>Colors:</strong> {Object.keys(theme.colors).length}
          </span>
          <span className="theme-info-item">
            <strong>Token Rules:</strong> {theme.tokenColors?.length || 0}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Convert VS Code theme to Monaco Editor theme format
 */
function convertVSCodeThemeToMonaco(theme: VSCodeTheme): any {
  const rules: any[] = [];
  const colors: any = {};

  // Convert tokenColors to Monaco rules
  if (theme.tokenColors) {
    theme.tokenColors.forEach((rule, index) => {
      if (!rule.scope || !rule.settings) return;

      const scopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
      
      scopes.forEach(scope => {
        const monacoRule: any = {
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
      } else if (settings && typeof settings === 'object') {
        const rule: any = { token: token };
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
  const colorMappings: Record<string, string> = {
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
