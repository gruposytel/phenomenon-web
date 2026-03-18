import './globals.css';
import Script from 'next/script';

export const metadata = {
  title: 'Agencia de Diseño y Desarrollo de Producto - Phenomenon',
  description: 'Impulsamos productos para lanzar, escalar y triunfar más rápido. De la estrategia de producto al liderazgo del mercado.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        {/* Local CSS assets */}
        <link href="/css/main.css" rel="stylesheet" />
        <link href="/css/plyr.css" rel="stylesheet" />
        <link href="/css/swiper-bundle.min.css" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{ __html: `
          @font-face {
            font-family: 'Albert Sans';
            src: url('/fonts/AlbertSans-VariableFont_wght.woff2') format('woff2');
            font-weight: 100 900;
            font-display: swap;
          }
          @font-face {
            font-family: 'Bricolage Grotesque';
            src: url('/fonts/BricolageGrotesque-VariableFont_opsz.woff2') format('woff2');
            font-weight: 100 900;
            font-display: swap;
          }
        `}} />
      </head>
      <body>
        {children}

        {/* Local JS assets */}
        <Script src="/js/swiper-bundle.min.js" strategy="beforeInteractive" />
        <Script src="/js/plyr.polyfilled.js" strategy="afterInteractive" />
        <Script src="/js/lottie-player.js" strategy="afterInteractive" />
        <Script src="/js/fine-min.js" strategy="afterInteractive" />
        <Script src="/js/common-min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
