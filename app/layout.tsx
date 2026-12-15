import type { ReactNode } from 'react';
import { Footer } from '../components/chrome/Footer';
import { Nav } from '../components/chrome/Nav';
import { Cursor } from '../components/chrome/Cursor';
import { Entrance } from '../components/chrome/Entrance';
import { SmoothScroll } from '../components/chrome/SmoothScroll';
import { baseMetadata } from '../lib/site';
import '../styles/theme.css';

export const metadata = baseMetadata;

const FONTS =
  'https://api.fontshare.com/v2/css?f[]=tanker@400&f[]=switzer@400,500,600,700&display=swap';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
        {/* Skip the entrance before first paint if it already played this session. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('varse:entrance'))document.documentElement.dataset.entrancePlayed=''}catch(e){}",
          }}
        />
      </head>
      <body>
        <Entrance />
        <Cursor />
        <SmoothScroll />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
