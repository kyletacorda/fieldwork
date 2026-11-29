const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const progress=require('../api/progress');
const dist=path.resolve(__dirname,'../dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
function createServer(){
  return http.createServer(async(req,res)=>{
    try{
      const route=new URL(req.url,'http://localhost').pathname;
      if(route==='/api/progress'){
        let size=0;const body=[];
        for await(const chunk of req){
          size+=chunk.length;
          if(size>2*1024*1024){res.writeHead(413);res.end();return;}
          body.push(chunk);
        }
        req.body=Buffer.concat(body).toString();
        await progress(req,res);return;
      }
      if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
      const name=route==='/'?'index.html':route.slice(1);
      if(!/^[\w-]+\.(js|html|css)$/.test(name) || !fs.existsSync(path.join(dist,name))){res.writeHead(404);res.end();return;}
      res.setHeader('Content-Type',types[path.extname(name)]);
      res.setHeader('Cache-Control','no-cache');
      if(req.method==='HEAD')res.end();else fs.createReadStream(path.join(dist,name)).pipe(res);
    }catch{if(!res.headersSent)res.writeHead(500);res.end();}
  });
}
if(require.main===module){
  const port=Number(process.env.PORT||8000),server=createServer();
  server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port '+port+' is already in use. Stop the previous local server and run npm run dev again.':e.message);process.exitCode=1;});
  server.listen(port,'127.0.0.1',()=>console.log('Fieldwork is running at http://127.0.0.1:'+port));
}
module.exports={createServer};
