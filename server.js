// A small web server for the app. No install needed: run "npm start" (or "node server.js"),
// then open http://localhost:8080. "npm run lan" also lets a phone on the same Wi-Fi open it.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');

const ROOT = __dirname;
const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1];
const PORT = +(arg('port') || process.env.PORT || 8080);
const LAN = process.argv.includes('--lan');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};

console.log('Starting the app...');
const server = http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { p = '/'; }
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, p), rel = path.relative(ROOT, file), ext = path.extname(file);
  // only the app's own files: nothing outside this folder, no hidden files, not this server
  const blocked = rel.startsWith('..') || path.isAbsolute(rel) || rel.split(path.sep).some(x => x.startsWith('.')) || rel === 'server.js' || !TYPES[ext];
  if (blocked) { res.writeHead(404, {'Content-Type': 'text/plain'}); return res.end('Not found'); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, {'Content-Type': 'text/plain'}); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type': TYPES[ext], 'Cache-Control': 'no-cache'});
    res.end(buf);
  });
});
server.on('error', e => {
  if (e.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is busy: the app may already be running at http://localhost:${PORT}`);
    console.log(`To use another port: npm start -- --port=${PORT + 1}`);
    process.exit(0);
  }
  throw e;
});
server.listen(PORT, LAN ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`App running at http://localhost:${PORT}`);
  if (LAN) Object.values(os.networkInterfaces()).flat().filter(i => i && i.family === 'IPv4' && !i.internal)
    .forEach(i => console.log(`On a phone on the same Wi-Fi, open: http://${i.address}:${PORT}`));
  console.log('Press Ctrl+C to stop.');
});
