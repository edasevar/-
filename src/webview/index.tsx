// src/webview/index.tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeEditor } from './components/ThemeEditor';
import { VSCodeTheme } from '../types/theme';
import './styles.css';

// VS Code API
interface VSCodeApi {
  postMessage: (message: any) => void;
  setState: (state: any) => void;
  getState: () => any;
}

declare global {
  function acquireVsCodeApi(): VSCodeApi;
}

const vscode = acquireVsCodeApi();

const App: React.FC = () => {
  const [theme, setTheme] = React.useState<VSCodeTheme | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Listen for theme data from extension
    const handleMessage = (event: MessageEvent) => {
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

  const handleThemeChange = (newTheme: VSCodeTheme) => {
    setTheme(newTheme);
    // Send theme update to extension
    vscode.postMessage({
      command: 'updateTheme',
      theme: newTheme
    });
  };

  const handleSave = (themeToSave: VSCodeTheme) => {
    vscode.postMessage({
      command: 'saveTheme',
      theme: themeToSave
    });
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <h2>Loading Theme Editor...</h2>
        <p>Preparing your theme editing experience</p>
      </div>
    );
  }

  if (!theme) {
    return (
      <div className="error-container">
        <h2>Error Loading Theme</h2>
        <p>Could not load the theme data. Please try refreshing the editor.</p>
        <button 
          className="btn btn--primary"
          onClick={() => {
            setIsLoading(true);
            vscode.postMessage({ command: 'getTheme' });
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <ThemeEditor
      initialTheme={theme}
      onThemeChange={handleThemeChange}
      onSave={handleSave}
    />
  );
};

// Initialize React app
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
