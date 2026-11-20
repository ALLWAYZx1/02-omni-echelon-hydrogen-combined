import type {EntryContext} from 'react-router';
import {ServerRouter} from 'react-router';
import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server.browser';
import {createContentSecurityPolicy} from '@shopify/hydrogen';
import {NonceProvider} from '~/lib/nonce';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  _context: unknown,
) {
  // Hydrogen 2026-10: directive arrays EXTEND the Shopify defaults instead of
  // replacing them (the classic semantics). The OES baseline origins stay
  // restated alongside the embeds + GA4 this site allows.
  const csp = createContentSecurityPolicy({
    directives: {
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
    },
  });
  const nonce = csp.nonce;

  const body = await renderToReadableStream(
    <NonceProvider value={nonce}>
      <ServerRouter context={reactRouterContext} url={request.url} nonce={nonce} />
    </NonceProvider>,
    {
      nonce,
      onError(error: unknown) {
        responseStatusCode = 500;
        console.error(error);
      },
    },
  );

  const userAgent = request.headers.get('user-agent');
  if (userAgent && isbot(userAgent)) await body.allReady;
  responseHeaders.set('Content-Type', 'text/html');
  csp.applyResponseHeaders(responseHeaders);
  return new Response(body, {headers: responseHeaders, status: responseStatusCode});
}
