// Compare only changed values. Group a day's quiz, plan and draft together so a
// finished challenge cannot acquire a draft from another device during a merge.
const syncMerge=(()=>{
  const prefix='fieldwork.learn.v1.', quiz='fieldwork-cele-v1';
  function same(a,b){
    if(a===b) return true;
    if(!a || !b || typeof a!=='object' || typeof b!=='object' || Array.isArray(a)!==Array.isArray(b)) return false;
    const keys=Object.keys(a);
    return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]));
  }
  function groups(records){
    const result=new Map();
    function put(group,key,value){
      if(!result.has(group)) result.set(group,Object.create(null));
      result.get(group)[key]=value;
    }
    for(const [key,v] of Object.entries(records)){
      if(key!==quiz){
        const suffix=key.slice(prefix.length);
        const match=/^(?:first|latest|evidence)\.(.+)$/.exec(suffix);
        put(match?'question '+match[1]:suffix,key,v);continue;
      }
      put('quiz format','quiz-format',true);
      for(const [field,data] of Object.entries(v)){
        if(!['daily','dailyPlans','first','practice','drafts'].includes(field)){put('quiz settings','extra/'+field,data);continue;}
        for(const [id,value] of Object.entries(data)){
          let group;
          if(field==='first') group='question '+id;
          else if(field==='drafts') group=id.replace('-', ' ');
          else group=(field==='practice'?'topic ':'daily ')+id;
          put(group,field+'/'+id,value);
        }
      }
    }
    return result;
  }
  function merge(base,local,cloud,prefer){
    const sets=[base,local,cloud].map(groups);
    const keys=new Set(sets.flatMap(set=>[...set.keys()]));
    const records=Object.create(null),conflicts=[];
    for(const key of keys){
      const [before,here,there]=sets.map(set=>set.get(key));
      let selected;
      if(same(here,there)||same(before,there)) selected=here;
      else if(same(before,here)) selected=there;
      else if(key==='reviewDates' && here && there){
        const k=prefix+'reviewDates';selected={[k]:[...new Set([...here[k],...there[k]])].sort((a,b)=>a-b)};
      }else if(key==='last') selected=here;
      else {conflicts.push(key);selected=prefer==='cloud'?there:here;}
      for(const [field,value] of Object.entries(selected||{})){
        if(field.startsWith(prefix)) records[field]=value;
        else{
          const store=records[quiz]??={daily:{},first:{},practice:{},drafts:{}};
          if(field==='quiz-format') continue;
          const pos=field.indexOf('/'),bucket=field.slice(0,pos),id=field.slice(pos+1);
          if(bucket==='extra') Object.defineProperty(store,id,{value,enumerable:true,configurable:true,writable:true});
          else (store[bucket]??={})[id]=value;
        }
      }
    }
    return {records,conflicts};
  }
  return {same,merge};
})();
if(typeof module!=='undefined') module.exports=syncMerge;
