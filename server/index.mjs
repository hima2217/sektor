import http from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const productPath=new URL('../src/data/products.json',import.meta.url);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.json':'application/json; charset=utf-8'};
export async function handleRequest(req,res){
  let url;try{url=new URL(req.url,'http://localhost')}catch{res.writeHead(400);res.end();return;}
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return;}
  try{
    if(url.pathname==='/api/products'){const data=await readFile(productPath);res.writeHead(200,{'Content-Type':mime['.json'],'Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:data);return;}
    if(url.pathname.startsWith('/api/products/')){const products=JSON.parse(await readFile(productPath));const item=products.find(p=>p.id===url.pathname.split('/').at(-1));res.writeHead(item?200:404,{'Content-Type':mime['.json']});res.end(req.method==='HEAD'?undefined:JSON.stringify(item||{error:'Товар не найден'}));return;}
    if(url.pathname==='/api'||url.pathname.startsWith('/api/')){res.writeHead(404);res.end();return;}
    let decoded;try{decoded=decodeURIComponent(url.pathname)}catch{res.writeHead(400);res.end();return;}
    let path=resolve(root,'.'+decoded);
    if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);res.end();return;}
    try{if(!(await stat(path)).isFile())throw new Error('not a file');}catch{if(extname(path)){res.writeHead(404);res.end();return;}path=resolve(root,'index.html');}
    const data=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:data);
  }catch{res.writeHead(503);res.end(req.method==='HEAD'?undefined:'Сборка пока отсутствует. Запустите npm run build.');}
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){const port=Number(process.env.PORT||4174);const host=process.env.HOST||'127.0.0.1';http.createServer(handleRequest).listen(port,host,()=>console.log('SEKTOR API / server: http://'+host+':'+port));}
