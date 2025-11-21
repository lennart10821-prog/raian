import './globals.css';

export const metadata = {
  title: 'Eedu Residences — Live above the city',
  description:
    'High-rise residences with panoramic views in Tallinn’s business district—next to Stockmann.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="et">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@500;700&family=Cormorant:wght@500;700&display=swap"
          rel="stylesheet"
        />
        {/* Adobe Fonts / Typekit - Replace YOUR_PROJECT_ID with your actual Adobe Fonts project ID */}
        {/* <link rel="stylesheet" href="https://use.typekit.net/YOUR_PROJECT_ID.css" /> */}
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
      </head>
      <body>{children}</body>
    </html>
  );
}

