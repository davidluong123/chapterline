// Runs the site on your laptop: npm run dev, then open http://localhost:3000
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, normalize, extname } from 'node:path';
import { Readable } from 'node:stream';
import { GET, POST } from './api/map.js';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.md': 'text/plain', '.txt': 'text/plain' };
const port = process.env.PORT || 3000;
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/map') {
      if (req.method === 'GET') { const g = GET(); return res.writeHead(200, Object.fromEntries(g.headers)).end(await g.text()); }
      if (req.method !== 'POST') return res.writeHead(405).end();
      const r = await POST(new Request('http://' + req.headers.host + '/api/map', { method: 'POST', headers: req.headers, body: Readable.toWeb(req), duplex: 'half' }));
      res.writeHead(r.status, Object.fromEntries(r.headers));
      const out = Readable.fromWeb(r.body);
      out.on('error', () => res.end());
      res.on('close', () => out.destroy());
      return out.pipe(res);
    }
    const path = normalize(url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname));
    const file = await readFile(join(import.meta.dirname, 'public', path));
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' }).end(file);
  } catch (e) { if (!res.headersSent) res.writeHead(e.code === 'ENOENT' ? 404 : 500); res.end(); }
}).listen(port, () => console.log('Open http://localhost:' + port));
