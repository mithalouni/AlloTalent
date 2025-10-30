# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + Vite project that renders a landing page for AlloTalent (AI-powered recruitment interviewer). The project appears to have been generated from a design tool (likely Figma) and uses Tailwind CSS for styling.

## Build and Development Commands

```bash
# Install dependencies
npm install

# Start development server (builds Tailwind CSS first, then starts Vite)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Build Tailwind CSS only (usually not needed directly)
npm run build:style
```

## Tech Stack

- **React 18** with JSX
- **Vite** as the build tool
- **Tailwind CSS** for styling
- **TypeScript** configuration (though source files use .jsx)
- **PostCSS** with autoprefixer

## Project Structure

```
src/
├── index.jsx              # Application entry point, renders root App component
├── App.jsx                # Main App component, imports and renders One440WDefault
├── One440WDefault/        # Main landing page component directory
│   └── One440WDefault.jsx # Single large component with entire landing page layout
├── styles.css             # Tailwind base/components/utilities imports
├── vars.css               # CSS custom properties placeholder (currently empty)
└── tailwind.css           # Generated Tailwind output (gitignored, built automatically)
```

## Architecture Notes

### Component Structure
- The entire landing page is currently implemented as a single monolithic component (`One440WDefault.jsx`)
- This component is ~925 lines of JSX with deeply nested divs and inline Tailwind classes
- The component accepts a `className` prop that can be concatenated for additional styling

### Styling Approach
- Heavy use of Tailwind utility classes with exact pixel values
- Inline styles used for CSS properties not available in Tailwind (transforms, box-shadows, backgrounds)
- Many hard-coded dimensions suggest this was auto-generated from a design tool
- Custom fonts referenced but not configured in tailwind.config.js (Inter, InstrumentSans)

### Image/Asset References
The component references multiple assets in the public directory:
- SVG files: group0.svg, _10-x-svg0.svg, clip-path-group[0-3].svg, save-20-money-svg0.svg
- PNG/AVIF images: background0.png, background1.png, background7.png, air-welcome0.png, and several feature card images
- These should be placed in the public directory for proper loading

### Build Process
- The build process runs `build:style` first to compile Tailwind CSS
- Tailwind scans all .jsx/.tsx/.js/.ts files in src/ for utility classes
- Output CSS is written to src/tailwind.css (this should be in .gitignore)

## Development Workflow

1. When adding new components, create them in src/ and import into App.jsx
2. For styling, use Tailwind utilities; the build process automatically includes used classes
3. Place static assets in the public/ directory (referenced without /public prefix in code)
4. The dev server auto-rebuilds Tailwind on file changes via Vite

## Refactoring Considerations

The monolithic One440WDefault component could benefit from being split into smaller components:
- Header/Navigation
- Hero section
- Features grid
- How it works section
- Industry features showcase
- FAQ section

This would improve maintainability and reusability of component logic.
