import localFont from 'next/font/local';

// Canela Medium (500)
export const canelaMedium = localFont({
  src: [
    {
      path: '../public/fonts/Canela-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/Canela-Medium.woff',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/Canela-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-canela',
  fallback: ['Playfair Display', 'Georgia', 'serif'],
  display: 'swap',
  preload: true,
});

// Canela Bold (700)
export const canelaBold = localFont({
  src: [
    {
      path: '../public/fonts/Canela-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/Canela-Bold.woff',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/Canela-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-canela-bold',
  fallback: ['Playfair Display', 'Georgia', 'serif'],
  display: 'swap',
  preload: true,
});

