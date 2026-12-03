import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import handler from './api/study.js';

const assets = {
  '/':['index.html','text/html'],
  '/assets/app.js':['assets/app.js','text/javascript'],
  '/assets/admin.js':['assets/admin.js','text/javascript'],
  '/assets/browser-store.js':['assets/browser-store.js','text/javascript'],
  '/assets/domain.js':['assets/domain.js','text/javascript'],
  '/assets/style.css':['assets/style.css','text/css']
};
createServer(async (request,response) => {
  const path = new URL(request.url,'http://localhost').pathname;
  if (path === '/api/study') return handler(request,response);
  const asset = assets[path];
  if (!asset) {response.writeHead(404); return response.end();}
  response.writeHead(200,{'Content-Type':asset[1]+'; charset=utf-8'});
  response.end(await readFile(new URL('./public/'+asset[0],import.meta.url)));
}).listen(Number(process.env.PORT || 3000), '127.0.0.1', () => console.log('http://127.0.0.1:'+(process.env.PORT || 3000)));
