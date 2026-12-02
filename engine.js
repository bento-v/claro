globalThis.CLARO_ENGINE = (() => {
  const normalize=s=>String(s).normalize('NFC').toLocaleLowerCase('es').trim().replace(/\s+/g,' ').replace(/[.!?¡¿]+$/g,'');
  // Remove vowel accents only; ñ is a different letter, not an optional accent.
  const withoutAccents=s=>normalize(s).replace(/[áéíóúü]/g,c=>({'á':'a','é':'e','í':'i','ó':'o','ú':'u','ü':'u'}[c]));
  function grade(input,answer){const exact=normalize(input)===normalize(answer);return {correct:exact,accentOnly:!exact&&withoutAccents(input)===withoutAccents(answer)};}
  function shuffle(items,rng=Math.random){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
  const emptyState=()=>({version:1,records:{},sessions:[],vocab:{},custom:[],oral:{},settings:{vosotros:false},plan:{}});
  function cleanState(raw){
    const fresh=emptyState(); if(!raw||raw.version!==1)return fresh;
    if(raw.records&&typeof raw.records==='object')for(const [id,r] of Object.entries(raw.records)){
      if(!r||typeof r!=='object')continue;
      fresh.records[id]={attempts:Math.max(0,Number(r.attempts)||0),correct:Math.max(0,Number(r.correct)||0),recent:Array.isArray(r.recent)?r.recent.filter(x=>typeof x==='boolean').slice(-5):[],last:Number(r.last)||0,missed:r.missed===true};
    }
    fresh.sessions=Array.isArray(raw.sessions)?raw.sessions.filter(s=>s&&Number.isFinite(s.score)&&Number.isFinite(s.total)&&typeof s.mode==='string').slice(-30):[];
    if(raw.vocab&&typeof raw.vocab==='object')for(const [id,v]of Object.entries(raw.vocab))if(v==='known'||v==='review')fresh.vocab[id]=v;
    fresh.custom=Array.isArray(raw.custom)?raw.custom.filter(v=>v&&typeof v.id==='string'&&v.id.startsWith('custom-')&&typeof v.es==='string'&&typeof v.en==='string'&&['PE','1','2'].includes(v.chapter)).map(v=>({id:v.id,es:v.es.slice(0,120),en:v.en.slice(0,240),chapter:v.chapter})).slice(0,500):[];
    if(raw.oral&&typeof raw.oral==='object')for(const [k,v]of Object.entries(raw.oral))if(typeof v==='string')fresh.oral[k]=v.slice(0,15000);
    fresh.settings.vosotros=raw.settings?.vosotros===true;
    if(raw.plan&&typeof raw.plan==='object')for(const [k,v]of Object.entries(raw.plan))if(typeof v==='boolean')fresh.plan[k]=v;
    return fresh;
  }
  function record(state,id,correct){const r=state.records[id]||{attempts:0,correct:0,recent:[],missed:false};r.attempts++;r.correct+=Number(correct);r.recent=[...r.recent,correct].slice(-5);r.last=Date.now();r.missed=!correct;state.records[id]=r;}
  function stats(state,questions){const seen=questions.filter(q=>state.records[q.id]);const results=seen.flatMap(q=>state.records[q.id].recent);return {seen:seen.length,total:questions.length,accuracy:results.length?Math.round(100*results.filter(Boolean).length/results.length):null,missed:seen.filter(q=>state.records[q.id].missed).length};}
  function vocabQuestions(vocab){return vocab.map(v=>({id:v.id,topic:'vocab',chapter:v.chapter,prompt:`Write the Spanish term, including its article if shown: “${v.en}”`,answer:v.es,choices:[v.es,...shuffle([...new Map(vocab.filter(x=>x.id!==v.id&&x.chapter===v.chapter&&normalize(x.es)!==normalize(v.es)).map(x=>[normalize(x.es),x.es])).values()]).slice(0,3)],why:`${v.es} means ${v.en}. Learn nouns with their articles. For this recall drill, use the term on the card.`,hint:`Chapter ${v.chapter} · ${v.es.startsWith('el ')?'Masculine singular noun':v.es.startsWith('la ')?'Feminine singular noun':'Recall the vocabulary card'}`}));}
  function selectQuestions(pool,state,{topic='all',mode='practice',count=10,vosotros=false}={}){
    let eligible=pool.filter(q=>vosotros||!q.vosotros);
    if(topic!=='all')eligible=eligible.filter(q=>q.topic===topic);
    if(mode==='mistakes')return shuffle(eligible.filter(q=>state.records[q.id]?.missed)).slice(0,count);
    const prioritize=qs=>shuffle(qs).sort((a,b)=>{
      const rank=q=>{const r=state.records[q.id];return !r?1:r.missed?0:2+(r.recent.filter(Boolean).length/r.recent.length);};
      return rank(a)-rank(b);
    });
    if(topic!=='all')return prioritize(eligible).slice(0,count);
    // Round-robin quotas keep large conjugation banks from overwhelming tense decisions.
    const order=['past','ser','preterite','participle','meaning','irregular','stem','reflexive','possessive','vocab'];
    const buckets=Object.fromEntries(order.map(t=>[t,mode==='exam'?shuffle(eligible.filter(q=>q.topic===t)):prioritize(eligible.filter(q=>q.topic===t))]));
    const result=[];
    // Favor less-practiced topics so short rounds never omit the same topics forever.
    const otherTopics=shuffle(order.slice(2)).sort((a,b)=>{
      const attempts=t=>eligible.filter(q=>q.topic===t).reduce((sum,q)=>sum+(state.records[q.id]?.attempts||0),0);
      return attempts(a)-attempts(b);
    });
    const schedule=mode==='exam'?order:['past','ser','past','ser',...otherTopics];
    while(result.length<count&&Object.values(buckets).some(b=>b.length))for(const t of schedule){if(result.length===count)break;const q=buckets[t].shift();if(q)result.push(q);}
    return mode==='exam'?shuffle(result):result;
  }
  return {normalize,withoutAccents,grade,shuffle,emptyState,cleanState,record,stats,vocabQuestions,selectQuestions};
})();
