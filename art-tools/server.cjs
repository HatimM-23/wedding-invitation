// Local helper: serves art-tools/source read-only and saves generated images into public/art.
// Run: node art-tools/server.cjs, open http://127.0.0.1:5197/tools.html, then call build() in the console.
const http = require('http'), fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, 'source');
const OUT = path.join(__dirname, '..', 'public', 'art');
fs.mkdirSync(OUT, { recursive: true });
const types = { '.png': 'image/png', '.webp': 'image/webp', '.html': 'text/html', '.js': 'text/javascript' };
const HOST = '127.0.0.1:5197';
http.createServer((q, s) => {
  if (q.headers.host !== HOST) { s.writeHead(403); return s.end(); }
  const u = new URL(q.url, 'http://' + HOST), name = path.basename(u.pathname);
  if (q.method === 'POST' && u.pathname.startsWith('/save/')) {
    if (q.headers.origin !== 'http://' + HOST || !/^[a-z0-9-]+\.webp$/.test(name)) { s.writeHead(403); return s.end(); }
    const parts = []; q.on('data', d => parts.push(d));
    return q.on('end', () => { const b = Buffer.concat(parts); fs.writeFileSync(path.join(OUT, name), b); s.end(String(b.length)); });
  }
  const dir = u.pathname.startsWith('/src/') ? SRC : u.pathname.startsWith('/art/') ? OUT : __dirname;
  const file = path.join(dir, name || 'tools.html');
  if (!types[path.extname(file)] || !fs.existsSync(file)) { s.writeHead(404); return s.end('not found'); }
  s.writeHead(200, { 'content-type': types[path.extname(file)], 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(s);
}).listen(5197, '127.0.0.1', () => console.log('tools server on ' + HOST));
