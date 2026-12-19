import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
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
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const handleRequest = createRequestListener({
  build: () => import('./dist/server/index.js'),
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
    response.setHeader('Content-Type', contentTypes[extname(filePath)] || 'application/octet-stream');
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
    else createReadStream(filePath).pipe(response);
    return true;
  } catch {
    return false;
  }
}

const port = Number(process.env.PORT || 3000);
const server = createServer(async (request, response) => {
  if (await serveAsset(request, response)) return;
  handleRequest(request, response);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Omni Echelon Sounds listening on 0.0.0.0:${port}`);
});