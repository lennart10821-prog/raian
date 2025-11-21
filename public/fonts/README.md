# Canela Font Setup

## Option 1: Self-Hosted Font Files (Recommended)

1. **Obtain Canela font files** from [Commercial Type](https://commercialtype.com/catalog/canela) or your font license provider
2. **Place the font files** in this directory (`/public/fonts/`) with these exact names:
   - `Canela-Medium.woff2` (preferred - best compression)
   - `Canela-Medium.woff` (fallback)
   - `Canela-Medium.ttf` (fallback)
   - `Canela-Bold.woff2` (preferred)
   - `Canela-Bold.woff` (fallback)
   - `Canela-Bold.ttf` (fallback)

3. The font will automatically load once files are in place!

## Option 2: Adobe Fonts / Typekit

1. Go to [Adobe Fonts](https://fonts.adobe.com/) and create a project with Canela
2. Get your project ID from Adobe Fonts
3. Open `app/layout.js` and uncomment the Adobe Fonts line:
   ```jsx
   <link rel="stylesheet" href="https://use.typekit.net/YOUR_PROJECT_ID.css" />
   ```
4. Replace `YOUR_PROJECT_ID` with your actual project ID
5. The CSS will automatically use the Adobe Fonts version

## Current Setup

- **Headings** (h1, h2, h3, .display) use **Canela Medium (500)**
- **Brand name** (.brand) uses **Canela Bold (700)**
- **Strong text** in proof items uses **Canela Bold (700)**
- **Fallback**: Playfair Display (already loaded from Google Fonts)

The font is configured and ready - just add the files or set up Adobe Fonts!
