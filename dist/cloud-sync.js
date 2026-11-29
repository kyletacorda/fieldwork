(() => {
  const endpoint='/api/progress', notice=document.querySelector('[data-cloud-status]');
  const form=document.getElementById('pair-device'), resolution=document.getElementById('sync-conflict');
  const tip=document.getElementById('sync-detail'), retry=document.getElementById('sync-retry');
  let state='checking',timer,running=false,again=false,pending=null,connection;
  let applyingLater=false;
  const prompt=document.createElement('aside');
  prompt.className='shell connect-prompt';prompt.hidden=true;
  const promptText=document.createElement('span'),promptLink=document.createElement('a');
  promptLink.className='text-link';promptLink.href='index.html#sync';
  prompt.append(promptText,promptLink);
  document.querySelector('header')?.after(prompt);
  function show(name,text,detail=''){
    state=name;
    if(notice) notice.textContent=text;
    const footer=document.querySelector('[data-sync-link]');
    if(footer) footer.textContent=text;
    if(tip) tip.textContent=detail;
    if(form) form.hidden=name!=='locked';
    if(retry) retry.hidden=name!=='error';
    if(resolution) resolution.hidden=name!=='conflict';
    prompt.hidden=!['locked','conflict'].includes(name) || (location.hash==='#sync' && form);
    if(!prompt.hidden){
      promptText.textContent=name==='locked'?'Your progress is currently saved on this device.':'Two devices changed the same study record.';
      promptLink.textContent=name==='locked'?'Connect to cloud sync':'Review changes';
    }
  }
  // Keep the last acknowledged version outside the learner's localStorage quota.
  // Clearing browser data creates a fresh device and downloads its existing record.
  function database(){
    if(!connection) connection=new Promise((resolve,reject)=>{
      const open=indexedDB.open('fieldwork-cloud-sync',1);
      open.onupgradeneeded=()=>open.result.createObjectStore('devices');
      open.onsuccess=()=>resolve(open.result);
      open.onerror=()=>reject(open.error);
    }).catch(error=>{connection=null;throw error;});
    return connection;
  }
  async function baseline(device,value){
    const db=await database();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('devices',value?'readwrite':'readonly');
      const store=tx.objectStore('devices');
      const op=value?store.put(value,device):store.get(device);
      tx.oncomplete=()=>resolve(op.result);
      tx.onabort=()=>reject(tx.error);
      tx.onerror=()=>reject(tx.error);
    });
  }
  async function request(method,body){
    const response=await fetch(endpoint,{method,credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(14000),
      headers:{'X-Fieldwork':'sync',...(body?{'Content-Type':'application/json'}:{})},
      body:body?JSON.stringify(body):undefined});
    let data;try{data=await response.json();}catch{}
    if(!response.ok || !data){
      const error=new Error(data?.error||'unavailable');error.status=response.status;
      if(Array.isArray(data?.issues)) error.detail=data.issues.join(' ');
      throw error;
    }
    return data;
  }
  const snapshot=()=>progressStore.snapshot();
  function validate(records){
    progressStore.validate({format:'fieldwork-progress',version:1,exportedAt:'2027-01-01',records});
  }
  function schedule(delay=650){
    clearTimeout(timer);
    timer=setTimeout(()=>sync(),delay);
  }
  function conflict(version,local,items){
    pending={version,local};
    show('conflict','Choose a version on the study desk',
      'Both devices changed '+items.slice(0,3).join(', ')+(items.length>3?' and more':'')+'. Choose which version of the overlapping changes to keep. Other changes are combined.');
  }
  async function exchange(choice){
    const remote=await request('GET');
    if(!Number.isSafeInteger(remote.version)||remote.version<0) throw Error('invalid_cloud');
    validate(remote.records);
    let device=localStorage.getItem('fieldwork.sync.device');
    if(!device){device=crypto.randomUUID();localStorage.setItem('fieldwork.sync.device',device);}
    const base=await baseline(device)||{version:0,records:{}};
    if(remote.version<base.version) throw Error('older_cloud');
    const local=snapshot().records;
    validate(local);
    const preference=pending && pending.version===remote.version && syncMerge.same(pending.local,local)?choice:undefined;
    const merged=syncMerge.merge(base.records,local,remote.records,preference);
    if(merged.conflicts.length && !preference){conflict(remote.version,local,merged.conflicts);return;}
    validate(merged.records);
    pending=null;
    let version=remote.version;
    if(!syncMerge.same(merged.records,remote.records)){
      const ack=await request('PUT',{version,records:merged.records});
      if(ack.version!==version+1) throw Error('invalid_cloud');
      version=ack.version;
    }
    // Preserve edits made while the network was in flight. Reconcile again if
    // the same record changed locally and remotely during this exchange.
    const current=snapshot(), follow=syncMerge.merge(local,current.records,merged.records);
    if(follow.conflicts.length){conflict(version,current.records,follow.conflicts);return;}
    validate(follow.records);
    const refresh=!syncMerge.same(current.records,follow.records);
    if(refresh && (document.querySelector('dialog[open]') || document.activeElement?.matches('textarea,input:not([type=button]),select,[contenteditable=true]'))){
      applyingLater=true;
      show('waiting','Cloud changes ready','Your other device has updates. They will load after you finish the current input.');
      return;
    }
    applyingLater=false;
    if(refresh) progressStore.restore({...current,records:follow.records});
    if(base.version!==version || !syncMerge.same(base.records,merged.records))
      await baseline(device,{version,records:merged.records});
    if(refresh){location.reload();return;}
    if(!syncMerge.same(snapshot().records,merged.records)){again=true;return;}
    show('synced','Saved to cloud','Your study record is available on your paired devices.');
  }
  async function sync(choice){
    if(running){again=true;return;}
    running=true;
    try{
      const job=()=>exchange(choice);
      if(navigator.locks) await navigator.locks.request('fieldwork-cloud-sync',job);else await job();
    }catch(e){
      if(e.status===401) show('locked','Connect this device','Enter the private study code once to share progress across devices.');
      else if(e.status===404) show('local','Saved on this device','This site could not find /api/progress. On Vercel, check that the project root includes api/progress.js.');
      else if(e.message==='not_configured') show('local','Saved on this device',e.detail||'The deployed API reports incomplete cloud settings. Check its Production variables and deployment version.');
      else if(e.status===409){again=true;show('waiting','Updating cloud progress…');}
      else if(e.status===413) show('error','Cloud storage limit reached','This record exceeds the 2 MiB sync limit. Your device still holds your progress.');
      else if(e.message==='older_cloud') show('error','Cloud version is older','The device copy is safe. Check the database configuration and retry.');
      else show('error','Awaiting cloud sync','Progress stays on this device. Sync retries when connected.');
    }finally{
      running=false;
      if(again){again=false;schedule(350);}
    }
  }
  function changed(){
    if(state==='local'||state==='locked') return;
    if(state!=='conflict') show('waiting','Saving changes…');
    schedule();
  }
  if(form) form.onsubmit=async e=>{
    e.preventDefault();const field=form.elements.code,button=form.querySelector('button');
    button.disabled=true;
    try{await request('POST',{code:field.value.trim()});field.value='';show('checking','Connecting…');await sync();}
    catch(e){
      let message='Connection failed. Try again when the server is reachable.';
      if(e.status===401) message='That code did not match. Check the spelling and capitalization.';
      if(e.status===429) message='Too many incorrect codes. Try again in five minutes.';
      show('locked','Connect this device',message);
    }
    finally{button.disabled=false;}
  };
  if(resolution) for(const b of resolution.querySelectorAll('button')) b.onclick=()=>sync(b.value);
  if(retry) retry.onclick=()=>sync();
  window.addEventListener('fieldwork-saved',changed);
  window.addEventListener('storage',e=>{if(e.key?.includes('fieldwork.learn.v1.')||e.key?.endsWith('fieldwork-cele-v1')) changed();});
  window.addEventListener('online',()=>schedule(0));
  document.addEventListener('focusout',()=>{if(applyingLater)schedule(150);});
  document.addEventListener('close',()=>{if(applyingLater)schedule(0);},true);
  window.addEventListener('pageshow',e=>{if(e.persisted)schedule(0);});
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && state!=='local') schedule(0);
    else if(document.hidden && state==='waiting') sync();
  });
  setInterval(()=>{if(!document.hidden && ['synced','error','waiting'].includes(state)) schedule(0);},60000);
  sync();
})();
