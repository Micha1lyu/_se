import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const publicDirectory = new URL('./public/', import.meta.url);
const html = 'text/html; charset=utf-8';
const javascript = 'text/javascript; charset=utf-8';

/** Create a local HTTP server for the packaged Studyflow website. */
export function createStudyflowServer() {
  const securityHeaders = Object.fromEntries(
    readFileSync(new URL('_headers', publicDirectory), 'utf8')
      .split(/\r?\n/)
      .filter((line) => /^\s+[^:]+:/.test(line))
      .map((line) => {
        const separator = line.indexOf(':');
        return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
      }),
  );

  const readAsset = (filename, type) => ({
    type,
    body: readFileSync(new URL(filename, publicDirectory)),
  });
  const homepage = readAsset('index.html', html);
  const notFound = readAsset('404.html', html);
  const routes = new Map([
    ['/', homepage],
    ['/index.html', homepage],
    ['/404.html', notFound],
    ['/style.css', readAsset('style.css', 'text/css; charset=utf-8')],
    ['/app.js', readAsset('app.js', javascript)],
    ['/model.js', readAsset('model.js', javascript)],
  ]);

  return createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { ...securityHeaders, Allow: 'GET, HEAD' });
      response.end();
      return;
    }

    const pathname = request.url?.split('?', 1)[0];
    const asset = routes.get(pathname) ?? notFound;
    response.writeHead(asset === notFound ? 404 : 200, {
      ...securityHeaders,
      'Content-Type': asset.type,
      'Content-Length': asset.body.length,
    });
    response.end(request.method === 'HEAD' ? undefined : asset.body);
  });
}
