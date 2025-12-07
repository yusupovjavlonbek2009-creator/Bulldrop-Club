# Bulldrop VIP Frontend - Project Instructions

## Project Overview
This is a React frontend application built with Vite, HTML, CSS, and JavaScript. The project is optimized for fast development and production builds.

## Technology Stack
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling
- **HTML5** - Markup

## Project Structure
```
src/
├── App.jsx          # Main App component
├── App.css          # App component styles
├── main.jsx         # Application entry point
├── index.css        # Global styles
└── assets/          # Static assets
public/              # Public static files
index.html           # Main HTML file
vite.config.js       # Vite configuration
package.json         # Project dependencies and scripts
```

## Available Scripts
- `npm run dev` - Start development server (runs on http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Getting Started
1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Open browser to http://localhost:5173

## Development Guidelines
- Components should be in `.jsx` files
- Use functional components with hooks
- Keep styles modular using CSS files or CSS Modules
- Follow React best practices for component structure

## Building for Production
Run `npm run build` to create an optimized production build in the `dist/` directory.
