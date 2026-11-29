/* Two isolated Chromium profiles use the actual client and request handler. */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process');
const {createServer}=require('../tools/dev.cjs'),fakeRedis=require('./fake-redis.cjs');
const browser=process.argv[2];
if(!browser)throw Error('Pass the path to Chromium headless shell.');
async function journey(stage,code){
  const frame=document.createElement('iframe');document.body.append(frame);
  const find=s=>frame.contentDocument?.querySelector(s);
  const open=url=>new Promise(r=>{frame.onload=r;frame.src=url;});
  async function until(check,label){
    for(let i=0;i<180;i++){if(check())return;await new Promise(r=>setTimeout(r,45));}
    throw Error(label+' · '+(find('[data-sync-link]')?.textContent||'no status'));
  }
  async function paired(){
    await until(()=>find('#pair-device') && !find('#pair-device').hidden,'pairing prompt');
    find('[name=code]').value=code;find('#pair-device button').click();
    await until(()=>find('[data-sync-link]')?.textContent==='Saved to cloud','paired');
  }
  const saved=()=>find('[data-sync-link]')?.textContent==='Saved to cloud';
  if(stage==='original'){
    await open('/library.html#fluid-properties');
    find('#bookmark').click();find('#mark-read').click();find('.choices label').click();find('.choices button').click();
    await open('/index.html#sync');await paired();
    if(!find('#read-count').textContent.startsWith('1 /')) throw Error('Existing device progress lost');
  }else if(stage==='new'){
    await open('/index.html#sync');await paired();
    await until(()=>find('#read-count')?.textContent.startsWith('1 /'),'hydrated reading progress');
    await open('/formulas.html#channel-sections');await until(saved,'formula page connected');
    await fetch('/_offline',{method:'POST'});
    find('#pin-formula').click();
    await until(()=>find('[data-sync-link]').textContent==='Awaiting cloud sync','offline pending');
    await open('/index.html#sync');
    await until(()=>find('#sync-retry') && !find('#sync-retry').hidden,'retry available');
    await fetch('/_online',{method:'POST'});find('#sync-retry').click();await until(saved,'replayed offline edit');
  }else if(stage==='return'){
    await open('/formulas.html#channel-sections');
    await until(()=>saved() && find('#pin-formula')?.getAttribute('aria-pressed')==='true','second device change visible on original');
    frame.contentWindow.eval("learner.put('note.fluid-properties-1','original')");
    await until(saved,'baseline note synced');
    await fetch('/_offline',{method:'POST'});
    frame.contentWindow.eval("learner.put('note.fluid-properties-1','device correction')");
    await until(()=>find('[data-sync-link]').textContent==='Awaiting cloud sync','offline edit queued');
  }else if(stage==='compete'){
    await open('/index.html#sync');await until(()=>saved() && frame.contentWindow.eval("learner.get('note.fluid-properties-1')")==='original','baseline propagated');
    frame.contentWindow.eval("learner.put('note.fluid-properties-1','other correction');learner.put('pin.pressure-head',true)");
    await until(saved,'other device synced edits');
  }else{
    await open('/index.html#sync');
    await until(()=>find('#sync-conflict') && !find('#sync-conflict').hidden,'conflict surfaced');
    find('#sync-conflict [value=local]').click();await until(saved,'conflict resolved');
    if(!frame.contentWindow.eval("learner.get('pin.pressure-head') && learner.get('note.fluid-properties-1')==='device correction'")) throw Error('Unrelated edits or chosen version missing');
  }
  frame.remove();
}
async function drive(name,code){
  for(;;){
    const stage=await (await fetch('/_stage?device='+name,{cache:'no-store'})).text();
    if(stage){
      try{await journey(stage,code);await fetch('/_done');}
      catch(error){await fetch('/_done?error='+encodeURIComponent(String(error)));return;}
    }
    await new Promise(resolve=>setTimeout(resolve,60));
  }
}
async function main(){
  const fixture=fakeRedis(),server=createServer(),serve=server.listeners('request')[0];
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'fieldwork-sync-'));
  let finish;
  const jobs=new Map(),children=[];
  server.removeListener('request',serve);
  server.on('request',(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname==='/_test'){
      res.setHeader('Content-Type','text/html');
      res.end('<body><script>'+journey.toString()+'\n('+drive.toString()+')('+JSON.stringify(url.searchParams.get('device'))+','+JSON.stringify(fixture.code)+')</script>');return;
    }
    if(url.pathname==='/_stage'){const name=url.searchParams.get('device');res.end(jobs.get(name)||'');jobs.delete(name);return;}
    if(url.pathname==='/_done'){res.end('ok');finish?.(url.searchParams.get('error'));return;}
    if(['/_offline','/_online'].includes(url.pathname)){fixture.setOffline(url.pathname==='/_offline');res.end('ok');return;}
    serve(req,res);
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  try{
    for(const name of ['first','second']){
      const proc=spawn(browser,['--headless','--no-sandbox','--disable-gpu','--disable-background-networking',
        '--user-data-dir='+path.join(temp,name),
        'http://127.0.0.1:'+server.address().port+'/_test?device='+name],{stdio:'ignore',windowsHide:true});
      children.push({proc,closed:new Promise(r=>proc.once('exit',r))});
    }
    for(const stage of ['original','new','return','compete','resolve']){
      fixture.setOffline(false);
      let timer;
      try{
        await new Promise((resolve,reject)=>{
          timer=setTimeout(()=>reject(Error('Browser timed out at '+stage)),35000);
          finish=err=>err?reject(Error(err)):resolve();
          jobs.set(['new','compete'].includes(stage)?'second':'first',stage);
        });
      }finally{clearTimeout(timer);finish=null;}
    }
    console.log('Two isolated browser profiles passed pairing, local migration, cloud hydration, offline retry and concurrent conflict resolution.');
  }finally{
    for(const {proc} of children)proc.kill();
    await Promise.all(children.map(c=>c.closed));
    server.closeAllConnections();await new Promise(r=>server.close(r));fixture.reset();
    fs.rmSync(temp,{recursive:true,force:true,maxRetries:5,retryDelay:150});
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
