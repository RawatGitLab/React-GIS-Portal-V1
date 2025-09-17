# Visual Studio Code Setup Guide

## Prerequisites

### 1. Install Node.js
- Download and install [Node.js 18+](https://nodejs.org/en/download/)
- Verify installation:
```bash
node --version
npm --version
```

### 2. Install Visual Studio Code
- Download from [https://code.visualstudio.com/](https://code.visualstudio.com/)
- Install the application

### 3. Required VS Code Extensions
Install these extensions for the best development experience:

```
1. ES7+ React/Redux/React-Native snippets (dsznajder.es7-react-js-snippets)
2. TypeScript Importer (pmneo.tsimporter)
3. Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)
4. Auto Rename Tag (formulahendry.auto-rename-tag)
5. Bracket Pair Colorizer 2 (coenraads.bracket-pair-colorizer-2)
6. GitLens (eamodio.gitlens)
7. Prettier - Code formatter (esbenp.prettier-vscode)
8. ESLint (dbaeumer.vscode-eslint)
```

**Install extensions via VS Code:**
- Press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (Mac)
- Search for each extension name and click "Install"

## Project Setup

### 1. Download/Clone the Project
```bash
# If using Git
git clone <repository-url>
cd gis-portal

# Or download ZIP and extract to desired folder
```

### 2. Open in VS Code
```bash
# From terminal in project directory
code .

# Or open VS Code manually:
# File > Open Folder > Select project directory
```

### 3. Install Dependencies
Open VS Code integrated terminal (`Ctrl+` ` or View > Terminal`) and run:

```bash
# Install all dependencies
npm install

# Verify installation completed without errors
npm list
```

### 4. Configure VS Code Settings
Create `.vscode/settings.json` in your project root:

```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ],
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "editor.quickSuggestions": {
    "strings": true
  },
  "css.validate": false
}
```

### 5. Create Prettier Configuration
Create `.prettierrc` in project root:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

## Running the Application

### 1. Start Development Server
```bash
npm run dev
```

### 2. Open in Browser
- The application will automatically open at `http://localhost:8080`
- If not, manually navigate to the URL shown in terminal

### 3. Verify Everything Works
- Check that the map loads with satellite basemap
- Test sidebar collapsing/expanding
- Try drawing tools functionality
- Verify no console errors (F12 > Console tab)

## Troubleshooting Common Issues

### Dependencies Installation Errors
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors in VS Code
```bash
# Reload VS Code TypeScript service
Ctrl+Shift+P > "TypeScript: Restart TS Server"
```

### Tailwind CSS Not Working
```bash
# Ensure Tailwind extension is installed and enabled
# Check that tailwind.config.ts exists in project root
```

### ArcGIS API Loading Issues
- Ensure internet connection (ArcGIS API loads from CDN)
- Check browser console for network errors
- Verify `https://js.arcgis.com/3.32/` is accessible

### Port Already in Use
```bash
# Kill process using port 8080
# Windows:
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:8080 | xargs kill -9

# Or use different port:
npm run dev -- --port 3000
```

## VS Code Keyboard Shortcuts

Essential shortcuts for React development:

```
Ctrl+Shift+P - Command Palette
Ctrl+` - Toggle Terminal
Ctrl+Shift+E - Explorer Panel
Ctrl+Shift+F - Global Search
Ctrl+D - Select Word (multi-cursor)
Alt+Click - Multiple Cursors
Ctrl+/ - Toggle Comment
Ctrl+Shift+[ - Fold Code Block
Ctrl+Shift+] - Unfold Code Block
F2 - Rename Symbol
Ctrl+Click - Go to Definition
```

## Project Structure Overview

```
gis-portal/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── MapView.tsx     # Main map component
│   │   ├── Sidebar.tsx     # Layer management
│   │   └── ...
│   ├── pages/              # Page components
│   ├── lib/                # Utilities
│   ├── hooks/              # Custom hooks
│   └── index.css           # Global styles & design tokens
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── vite.config.ts          # Vite build configuration
└── package.json            # Dependencies & scripts
```

## Development Workflow

1. **Start development server**: `npm run dev`
2. **Make changes**: Edit files in VS Code
3. **Hot reload**: Changes appear instantly in browser
4. **Debug**: Use browser dev tools + VS Code debugger
5. **Build for production**: `npm run build`
6. **Preview production build**: `npm run preview`

## Support

If you encounter issues:
1. Check this guide first
2. Verify all prerequisites are installed
3. Check browser console for errors
4. Search error messages online
5. Ensure internet connection for ArcGIS API

---

**Happy coding! 🚀**