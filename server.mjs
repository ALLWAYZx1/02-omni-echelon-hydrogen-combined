import {createServer} from 'node:http';
import {streamStaticAsset} from './app/lib/stream-static-asset.server.mjs';
import {readdir, stat} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {extname, resolve, sep} from 'node:path';
import {createRequestListener} from '@react-router/node';
import {RouterContextProvider} from 'react-router';

const clientRoot = resolve('dist/client');
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

// The Vercel preset (react-router.config.ts) emits the SSR bundle under
// dist/server/<bundle-id>/index.js instead of dist/server/index.js.
// Resolve either layout so this Node server keeps working as the
// Render/Railway rollback for both preset and non-preset builds.
async function resolveServerBuild() {
  if (existsSync(resolve('dist/server/index.js'))) {
    return import('./dist/server/index.js');
  }
  const entries = await readdir(resolve('dist/server'), {withFileTypes: true});
  for (const entry of entries) {
    if (entry.isDirectory() && existsSync(resolve('dist/server', entry.name, 'index.js'))) {
      return import(`./dist/server/${entry.name}/index.js`);
    }
  }
  throw new Error('No React Router server build found under dist/server');
}

const handleRequest = createRequestListener({
  build: resolveServerBuild,
  mode: process.env.NODE_ENV,
  getLoadContext: () => new RouterContextProvider(),
});

async function serveAsset(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
  } catch {
    return false;
  }

  // Browsers request /favicon.ico by default; serve the existing
  // favicon.png bytes instead of falling through to a router 404.
  const assetPath = pathname === '/favicon.ico' ? '/favicon.png' : pathname;
  const filePath = resolve(clientRoot, `.${assetPath}`);
  if (filePath !== clientRoot && !filePath.startsWith(clientRoot + sep)) return false;

  try {
    const info = await stat(filePath);
    if (!info.isFile()) return false;
    response.statusCode = 200;
    response.setHeader('Content-Type', contentTypes[extname(filePath).toLowerCase()] || 'application/octet-stream');
    response.setHeader('Content-Length', info.size);
    response.setHeader(
      'Cache-Control',
      pathname.startsWith('/assets/')
        ? 'public, max-age=31536000, immutable'
        : // Speed pass 2026-11-10: site images were re-downloading hourly.
          // Art swaps ship under new filenames, so a 30-day cache is safe.
          /\.(webp|png|jpe?g|svg|ico)$/i.test(pathname)
          ? 'public, max-age=2592000'
          : 'public, max-age=3600',
    );
    if (request.method === 'HEAD') response.end();
    else await streamStaticAsset(filePath, response);
    return true;
  } catch {
    return false;
  }
}

// Site pass 2026-12-20: HTML shipped CSP only. Add the standard
// hardening headers on every response (static + SSR). No preload /
// includeSubDomains on HSTS until ALLWAYZ rules on subdomains.
function setSecurityHeaders(response) {
  response.setHeader('Strict-Transport-Security', 'max-age=31536000');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()',
  );
}

const port = Number(process.env.PORT || 3000);
const server = createServer(async (request, response) => {
  setSecurityHeaders(response);
  if (await serveAsset(request, response)) return;
  handleRequest(request, response);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Omni Echelon Sounds listening on 0.0.0.0:${port}`);
});