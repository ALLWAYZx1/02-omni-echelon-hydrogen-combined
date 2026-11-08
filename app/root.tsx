import {useEffect} from 'react';
import {SpeedInsights} from '@vercel/speed-insights/react';
import {Links, Meta, Outlet, Scripts, ScrollRestoration} from 'react-router';
import {useNonce} from '@shopify/hydrogen';
import resetStyles from '~/styles/reset.css?url';
import oesStyles from '~/styles/oes.css?url';

const identity = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://omniechelonsounds.com/#organization',
    name: 'Omni Echelon Sounds',
    url: 'https://omniechelonsounds.com/',
    logo: 'https://omniechelonsounds.com/logo.png',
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
    const analyticsWindow = window as Window & {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
    analyticsWindow.gtag = (...args: unknown[]) => {
      analyticsWindow.dataLayer?.push(args);
    };
    analyticsWindow.gtag('js', new Date());
    analyticsWindow.gtag('config', 'G-P5TQMTZZTV');

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-P5TQMTZZTV';
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
  return null;
}

export function links() {
  return [
    {rel: 'preconnect', href: 'https://cdn.shopify.com'},
    {rel: 'preconnect', href: 'https://open.spotify.com'},
    {rel: 'preconnect', href: 'https://embed.music.apple.com'},
    {rel: 'preconnect', href: 'https://w.soundcloud.com'},
    {rel: 'icon', type: 'image/png', href: '/logo.png'},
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
        <SpeedInsights />
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
