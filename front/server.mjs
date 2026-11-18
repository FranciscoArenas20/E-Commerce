import http from 'node:http';
import { readFile } from 'node:fs/promises';
const files = { '/panel.js': ['panel.js', 'text/javascript'], '/': ['index.html', 'text/html'], '/index.html': ['index.html', 'text/html'], '/styles.css': ['styles.css', 'text/css'], '/app.js': ['app.js', 'text/javascript'], '/config.js': ['config.js', 'text/javascript'] };
http.createServer(async (req, res) => {
  const file = files[new URL(req.url, 'http://localhost').pathname];
  if (!file) { res.writeHead(404); return res.end('Not found'); }
  try { const body = await readFile(new URL(file[0], import.meta.url)); res.writeHead(200, {'Content-Type': `${file[1]}; charset=utf-8`}); res.end(body); }
  catch { res.writeHead(500); res.end('Unable to serve file'); }
}).listen(Number(process.env.PORT || 5173), '127.0.0.1', () => console.log('Orbita: http://localhost:5173'));
