'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
const port = Number(process.env.PORT || 4321);
const host = process.env.HOST || '127.0.0.1';
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.ttf':'font/ttf','.woff2':'font/woff2'};
const server = http.createServer((req,res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return; }
  let pathname;
  try { pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname); }
  catch { res.writeHead(400);res.end('Bad request');return; }
  if(pathname.includes('\0')) {res.writeHead(400);res.end('Bad request');return;}
  let file = path.resolve(root, '.' + pathname);
  const inside = value => value===root || value.startsWith(root+path.sep);
  if(!inside(file)){res.writeHead(403);res.end('Forbidden');return;}
  try {
    if(fs.statSync(file).isDirectory()) {
      if(!pathname.endsWith('/')) {res.writeHead(308,{Location:encodeURI(pathname)+'/'});res.end();return;}
      file=path.join(file,'index.html');
    }
    const stat=fs.statSync(file);
    if(!stat.isFile() || !inside(fs.realpathSync(file))) throw new Error('Not a public file');
    res.writeHead(200,{'Content-Type':mime[path.extname(file)] || 'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-store'});
    if(req.method==='HEAD') {res.end();return;}
    const stream=fs.createReadStream(file);stream.on('error',()=>res.destroy());stream.pipe(res);
  } catch {res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Page not found');}
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
server.listen(port,host,()=>console.log(`BORÉAL Canada: http://${host}:${port}/`));
