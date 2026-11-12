import {useEffect} from 'react';
import type {Route} from './+types/root';
import {Links, Meta, Outlet, Scripts, ScrollRestoration} from 'react-router';
import {useNonce} from '@shopify/hydrogen';
import resetStyles from '~/styles/reset.css?url';
import oesStyles from '~/styles/oes.css?url';

export const meta: Route.MetaFunction = () => [
  {title: 'Omni Echelon Sounds | The Signal'},
  {name: 'description', content: 'Cinematic pressure. Sound with presence. Music, artist development, and sound identity from Omni Echelon Sounds.'},
  {tagName: 'link', rel: 'canonical', href: 'https://omniechelonsounds.com/'},
  {property: 'og:type', content: 'website'},
  {property: 'og:site_name', content: 'Omni Echelon Sounds'},
  {property: 'og:title', content: 'Omni Echelon Sounds | The Signal'},
  {property: 'og:description', content: 'Cinematic pressure. Sound with presence. The labelverse of ALLWAYZ.'},
  {property: 'og:url', content: 'https://omniechelonsounds.com/'},
  {name: 'twitter:card', content: 'summary_large_image'},
  {name: 'twitter:title', content: 'Omni Echelon Sounds | The Signal'},
  {name: 'twitter:description', content: 'Cinematic pressure. Sound with presence. The labelverse of ALLWAYZ.'},
];

const identity = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://omniechelonsounds.com/#organization',
    name: 'Omni Echelon Sounds',
    url: 'https://omniechelonsounds.com/',
    logo: 'https://omniechelonsounds.com/OES%20LOGO%20CHAINZ.PNG',
    email: 'label@omniechelonsounds.com',
    sameAs: [
      'https://www.instagram.com/allwayzinthemixx',
      'https://soundcloud.com/allwayzinthemixx',
      'https://www.youtube.com/@ALLWAYZWORLD',
      'https://open.spotify.com/artist/7lu8CK1gQztFv3rlB0hqsb',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    '@id': 'https://omniechelonsounds.com/#musicgroup',
    name: 'Omni Echelon Sounds',
    url: 'https://omniechelonsounds.com/',
    genre: 'Music production and artist development',
    sameAs: [
      'https://www.instagram.com/allwayzinthemixx',
      'https://soundcloud.com/allwayzinthemixx',
      'https://www.youtube.com/@ALLWAYZWORLD',
      'https://open.spotify.com/artist/7lu8CK1gQztFv3rlB0hqsb',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://omniechelonsounds.com/#website',
    name: 'Omni Echelon Sounds',
    url: 'https://omniechelonsounds.com/',
    publisher: {'@id': 'https://omniechelonsounds.com/#organization'},
    inLanguage: 'en-US',
  },
];

function Analytics() {
  useEffect(() => {
    let loaded = false;
    const loadAnalytics = () => {
      if (loaded) return;
      loaded = true;
      const analyticsWindow = window as Window & {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
      };
      analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
      analyticsWindow.gtag = (...args: unknown[]) => {
        analyticsWindow.dataLayer?.push(args);
      };
      analyticsWindow.gtag('js', new Date());
      analyticsWindow.gtag('config', 'G-MFZK7TNJ2B');

      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=G-MFZK7TNJ2B';
      document.head.appendChild(script);
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const idleHandle = idleWindow.requestIdleCallback
      ? idleWindow.requestIdleCallback(loadAnalytics, {timeout: 5000})
      : undefined;
    const fallbackTimer = idleHandle === undefined
      ? window.setTimeout(loadAnalytics, 2000)
      : undefined;

    return () => {
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, []);
  return null;
}

export function links() {
  return [
    // Speed pass 2026-11-10: hero is the LCP surface - fetch it first.
    {rel: 'preload', as: 'image', href: '/OESHERO.webp', fetchPriority: 'high'},
    {rel: 'preconnect', href: 'https://cdn.shopify.com'},
    // Player origins are intentionally NOT preconnected: every player is a
    // tap-to-play facade now, so these connections happen on demand only.
    {rel: 'icon', type: 'image/png', href: '/favicon.png'},
    {rel: 'apple-touch-icon', href: '/apple-touch-icon.png'},
  ];
}

export function Layout({children}: {children?: React.ReactNode}) {
  const nonce = useNonce();
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050505" />
        <link rel="stylesheet" href={resetStyles} />
        <link rel="stylesheet" href={oesStyles} />
        <Meta />
        <Links />
        <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{__html: JSON.stringify(identity)}} />
      </head>
      <body>
        {children}
        <Analytics />
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
