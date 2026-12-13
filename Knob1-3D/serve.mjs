import http from 'node:http';
import path from 'node:path';
import { readFile, realpath } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
const dist = fileURLToPath(new URL('./dist/', import.meta.url));
const types = {
  '.gz': 'application/octet-stream',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.bttpreset': 'application/octet-stream',
};

export async function serve(port = 0) {
  const root = await realpath(dist);
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://127.0.0.1');
      const name = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
      const filename = await realpath(path.resolve(root, name));
      const type = types[path.extname(filename)];
      if (!filename.startsWith(root + path.sep) || !type || !['HEAD', 'GET'].includes(req.method))
        throw Error();
      const data = await readFile(filename);
      res.writeHead(200, {
        'Content-Type': type,
        'Content-Length': data.length,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
    }
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const server = await serve(Number(process.argv[2] || process.env.PORT || 4173));
  console.log('Serving dist/ on loopback port ' + server.address().port);
}
