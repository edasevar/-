// src/types/theme.ts
export interface VSCodeTheme {
	$schema?: string;
	name: string;
	type: 'light' | 'dark';
	colors: Record<string, string>;
	semanticTokenColors?: Record<string, any>;
	tokenColors?: TokenColorRule[];
}

export interface TokenColorRule {
	name?: string;
	scope: string | string[];
	settings: {
		foreground?: string;
		background?: string;
		fontStyle?: 'normal' | 'italic' | 'bold' | 'underline' | 'strikethrough' | '';
	};
}

export interface ColorGroup {
	name: string;
	description: string;
	colors: ColorProperty[];
}

export interface ColorProperty {
	key: string;
	name: string;
	description: string;
	value: string;
	category: string;
}

export interface ThemeEditorState {
	theme: VSCodeTheme;
	selectedCategory: string;
	searchFilter: string;
	previewLanguage: string;
	isDirty: boolean;
}

// Color categories for better organization
export const COLOR_CATEGORIES = {
	GLOBAL: 'Global Colors',
	EDITOR: 'Editor',
	WORKBENCH: 'Workbench',
	SIDEBAR: 'Sidebar',
	PANEL: 'Panel',
	TERMINAL: 'Terminal',
	DEBUG: 'Debug',
	EXTENSIONS: 'Extensions',
	SETTINGS: 'Settings',
	WELCOME: 'Welcome',
	GIT: 'Git & SCM',
	TESTING: 'Testing',
	NOTEBOOK: 'Notebook',
	CHARTS: 'Charts'
} as const;

export type ColorCategory = typeof COLOR_CATEGORIES[keyof typeof COLOR_CATEGORIES];

// Sample code snippets for preview
export const PREVIEW_SAMPLES = {
	javascript: `// Sample JavaScript code
import { Component } from 'react';

/**
 * A sample React component demonstrating syntax highlighting
 */
class ThemePreview extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      items: ['apple', 'banana', 'cherry']
    };
  }

  handleClick = () => {
    const { count } = this.state;
    this.setState({ count: count + 1 });
  };

  render() {
    const { count, items } = this.state;
    const isEven = count % 2 === 0;
    
    return (
      <div className="preview-container">
        <h1>Count: {count}</h1>
        <button onClick={this.handleClick}>
          {isEven ? 'Even' : 'Odd'} Click
        </button>
        {items.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    );
  }
}

export default ThemePreview;`,

	typescript: `// Sample TypeScript code
interface User {
  id: number;
  name: string;
  email?: string;
  roles: Role[];
}

type Role = 'admin' | 'user' | 'guest';

enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending'
}

class UserManager {
  private users: Map<number, User> = new Map();
  
  constructor(private readonly apiUrl: string) {}
  
  async createUser(userData: Omit<User, 'id'>): Promise<User> {
    const response = await fetch(\`\${this.apiUrl}/users\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      throw new Error(\`Failed to create user: \${response.statusText}\`);
    }
    
    const user: User = await response.json();
    this.users.set(user.id, user);
    return user;
  }
  
  getUsersByRole(role: Role): User[] {
    return Array.from(this.users.values())
      .filter(user => user.roles.includes(role));
  }
}

// Generic utility function
function debounce<T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}`,

	python: `# Sample Python code
from typing import List, Dict, Optional, Union
import asyncio
import json
from dataclasses import dataclass
from enum import Enum

class Status(Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    PENDING = "pending"

@dataclass
class User:
    id: int
    name: str
    email: Optional[str] = None
    roles: List[str] = None
    
    def __post_init__(self):
        if self.roles is None:
            self.roles = ['user']
    
    @property
    def is_admin(self) -> bool:
        return 'admin' in self.roles
    
    def to_dict(self) -> Dict[str, Union[int, str, List[str]]]:
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'roles': self.roles
        }

class UserManager:
    """Manages user operations with async support"""
    
    def __init__(self, api_url: str):
        self.api_url = api_url
        self.users: Dict[int, User] = {}
        self._session = None
    
    async def create_user(self, user_data: Dict) -> User:
        """Create a new user asynchronously"""
        try:
            # Simulate API call
            await asyncio.sleep(0.1)
            
            user = User(**user_data)
            self.users[user.id] = user
            
            print(f"Created user: {user.name}")
            return user
            
        except Exception as e:
            raise ValueError(f"Failed to create user: {e}")
    
    def get_users_by_role(self, role: str) -> List[User]:
        """Filter users by role"""
        return [
            user for user in self.users.values()
            if role in user.roles
        ]
    
    def __repr__(self) -> str:
        return f"UserManager(users={len(self.users)})"

# Example usage
async def main():
    manager = UserManager("https://api.example.com")
    
    users_data = [
        {"id": 1, "name": "Alice", "roles": ["admin", "user"]},
        {"id": 2, "name": "Bob", "email": "bob@example.com"},
        {"id": 3, "name": "Charlie", "roles": ["guest"]}
    ]
    
    # Create users concurrently
    tasks = [manager.create_user(data) for data in users_data]
    users = await asyncio.gather(*tasks)
    
    # Query users
    admins = manager.get_users_by_role("admin")
    print(f"Admins: {[user.name for user in admins]}")

if __name__ == "__main__":
    asyncio.run(main())`,

	json: `{
  "name": "vs-code-theme",
  "displayName": "My Custom Theme",
  "description": "A beautiful custom theme for VS Code",
  "version": "1.0.0",
  "publisher": "theme-author",
  "engines": {
    "vscode": "^1.74.0"
  },
  "categories": [
    "Themes"
  ],
  "contributes": {
    "themes": [
      {
        "label": "My Custom Theme",
        "uiTheme": "vs-dark",
        "path": "./themes/my-theme.json"
      }
    ]
  },
  "keywords": [
    "theme",
    "dark",
    "syntax",
    "highlighting"
  ],
  "repository": {
    "type": "git",
    "url": "https://github.com/user/theme-repo.git"
  },
  "bugs": {
    "url": "https://github.com/user/theme-repo/issues"
  },
  "license": "MIT",
  "devDependencies": {
    "@types/vscode": "^1.74.0"
  }
}`,

	css: `/* Sample CSS code */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

:root {
  --primary-color: #007acc;
  --secondary-color: #ff6b6b;
  --background-color: #1e1e1e;
  --text-color: #d4d4d4;
  --border-radius: 8px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: var(--background-color);
  color: var(--text-color);
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.card {
  background: linear-gradient(135deg, #2d2d2d 0%, #3a3a3a 100%);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transition: var(--transition);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 122, 204, 0.2);
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
}

.btn:hover {
  background: #005a9e;
  transform: scale(1.05);
}

.btn--secondary {
  background: var(--secondary-color);
}

.btn--secondary:hover {
  background: #ff5252;
}

/* Responsive grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-in {
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Media queries */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

/* Focus states for accessibility */
.btn:focus,
input:focus,
textarea:focus {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}`
};
