import { createReadStream } from 'node:fs';
import { access, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const host = process.env.HOST ?? '0.0.0.0';
const port = Number.parseInt(process.env.PORT ?? '4173', 10);

try {
  await access(join(root, 'index.html'));
} catch {
  console.error('Production files are missing. Run `npm run build` before `npm run start`.');
  process.exit(1);
}

const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.map', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
]);

function safePathname(rawUrl) {
  const pathname = decodeURIComponent(new URL(rawUrl ?? '/', 'http://localhost').pathname);
  const normalized = normalize(pathname).replace(/^([/\\])+/, '');
  const candidate = resolve(root, normalized);
  return candidate === root || candidate.startsWith(`${root}${sep}`) ? candidate : null;
}

async function isFile(pathname) {
  try {
    await access(pathname);
    return (await stat(pathname)).isFile();
  } catch {
    return false;
  }
}

function applyHeaders(response, pathname) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  response.setHeader('Content-Type', contentTypes.get(extname(pathname)) ?? 'application/octet-stream');

  if (pathname.includes(`${sep}assets${sep}`)) {
    response.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    response.setHeader('Cache-Control', 'no-cache');
  }
}

const server = createServer(async (request, response) => {
  try {
    const requestedPath = safePathname(request.url);
    if (!requestedPath) {
      response.writeHead(400).end('Bad request');
      return;
    }

    let pathname = requestedPath;
    if (await isFile(join(pathname, 'index.html'))) pathname = join(pathname, 'index.html');

    const acceptsHtml = request.headers.accept?.includes('text/html') ?? false;
    if (!(await isFile(pathname)) && acceptsHtml) pathname = join(root, 'index.html');

    if (!(await isFile(pathname))) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }

    applyHeaders(response, pathname);
    response.statusCode = 200;

    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    createReadStream(pathname).pipe(response);
  } catch (error) {
    console.error(error);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Server error');
  }
});

server.listen(port, host, () => {
  console.log(`Lattice Drift is running at http://${host}:${port}`);
});
