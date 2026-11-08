import type {EntryContext} from 'react-router';
import {ServerRouter} from 'react-router';
import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server.browser';
import {createContentSecurityPolicy} from '@shopify/hydrogen';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  _context: unknown,
) {
  // Keep the Hydrogen baseline sources and explicitly allow the OES embeds + GA4.
  // Custom directive arrays replace defaults; required baseline origins are restated.
  const {nonce, header, NonceProvider} = createContentSecurityPolicy({
    scriptSrc: ["'self'", 'https://cdn.shopify.com', 'https://www.googletagmanager.com'],
    connectSrc: [
      "'self'",
      'https://cdn.shopify.com',
      'https://monorail-edge.shopifysvc.com',
      'https://www.google-analytics.com',
      'https://region1.google-analytics.com',
      'https://analytics.google.com',
      'https://stats.g.doubleclick.net',
      'https://www.google.com',
      'https://www.googleadservices.com',
      'https://ad.doubleclick.net',
    ],
    imgSrc: [
      "'self'", 'data:', 'blob:', 'https://cdn.shopify.com',
      'https://i.scdn.co', 'https://*.scdn.co', 'https://*.sndcdn.com',
      'https://*.ytimg.com', 'https://www.googletagmanager.com', 'https://www.google.com',
      'https://www.googleadservices.com', 'https://ad.doubleclick.net',
    ],
    frameSrc: [
      "'self'",
      'https://embed.music.apple.com',
      'https://open.spotify.com',
      'https://w.soundcloud.com',
      'https://www.youtube.com',
      'https://www.youtube-nocookie.com',
    ],
  });

  const body = await renderToReadableStream(
    <NonceProvider>
      <ServerRouter context={reactRouterContext} url={request.url} nonce={nonce} />
    </NonceProvider>,
    {
      nonce,
      signal: request.signal,
      onError(error: unknown) {
        responseStatusCode = 500;
        console.error(error);
      },
    },
  );

  const userAgent = request.headers.get('user-agent');
  if (userAgent && isbot(userAgent)) await body.allReady;
  responseHeaders.set('Content-Type', 'text/html');
  responseHeaders.set('Content-Security-Policy', header);
  return new Response(body, {headers: responseHeaders, status: responseStatusCode});
}
