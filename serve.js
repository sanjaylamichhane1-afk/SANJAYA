const http = require('http');
const fs = require('fs');
const path = require('path');

const root = process.cwd();
const mime = { '.html':'text/html', '.css':'text/css', '.js':'application/javascript', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.mp4':'video/mp4', '.ico':'image/x-icon', '.json':'application/json' };

http.createServer((req, res) => {
  let f = path.join(root, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  fs.readFile(f, (e, d) => {
    if (e) { res.statusCode = 404; res.end('Not found'); return; }
    res.setHeader('Content-Type', mime[path.extname(f)] || 'application/octet-stream');
    res.end(d);
  });
}).listen(5500, () => console.log('SANGAN Café running at http://localhost:5500'));
