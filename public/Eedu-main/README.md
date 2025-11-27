# EEDU Apartments Website

A modern, responsive website for EEDU Apartments built with React, TypeScript, and Tailwind CSS.

## Features

- 🏠 Beautiful home page with hero section, amenities, and featured apartments
- 🏢 Apartment listings with filtering capabilities
- 📱 Responsive design for all devices
- 🌍 Multi-language support (English/Estonian)
- 🎨 Modern UI with Tailwind CSS and custom components
- 🗺️ Interactive map integration
- 📧 Contact form

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── layout/      # Header and Footer
│   └── ui/          # Button, Card, etc.
├── data/            # Data files (apartments)
├── locales/         # Translation files
├── pages/           # Page components
├── lib/             # Utility functions
└── App.tsx          # Main app component with routing
```

## Technologies Used

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- i18next (internationalization)
- Lucide React (icons)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint


