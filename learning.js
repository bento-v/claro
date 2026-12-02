globalThis.CLARO_LEARNING = (() => {
  const L=CLARO_LEARNING_DATA,E=CLARO_ENGINE;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let context=null,exerciseId=L.sets[0].id,sheetId=L.sheets[0].id,hidden=false,matching=null,chapter='all';
  const drafts={},results={},recorded={},sheetDrafts={},sheetResults={};
  let activeAnswer=null;
  const characters=()=>`<div class="accent-bar learning-accents" role="group" aria-label="Spanish characters">${'áéíóúüñ'.split('').map(c=>`<button type="button" data-learning-char="${c}" aria-label="Insert ${c}">${c}</button>`).join('')}<span id="character-help" role="status">Select an answer box to insert a character.</span></div>`;
  const main=()=>document.querySelector('#main');
  const heading=(eyebrow,title,description)=>`<div class="page-heading"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p></div>`;
  function renderExercises(ctx){
    context=ctx;
    if(matching){renderMatching();return;}
    const set=L.sets.find(s=>s.id===exerciseId),marked=results[set.id];
    main().innerHTML=heading('WRITTEN PRACTICE','Exercises','Complete a short story, correct an error, or use vocabulary in a sentence.')+
      `<div class="exercise-layout"><section class="panel"><label for="exercise-set">Exercise set</label><select id="exercise-set">${L.sets.map(s=>`<option value="${s.id}" ${s.id===set.id?'selected':''}>${s.title} · ${s.questions.length} questions</option>`).join('')}</select><div class="exercise-intro"><h2>${set.title}</h2><p>${set.description}</p><p class="muted">Write only the missing or corrected words. Accents count. Blank answers are left ungraded.</p></div>${characters()}<form id="workbook-form">${set.questions.map((q,i)=>{const r=marked?.[q.id];return `<div class="workbook-row"><label for="wb-${q.id}"><span class="question-number">${i+1}</span><span lang="es">${esc(q.prompt)}</span></label><input id="wb-${q.id}" data-workbook="${q.id}" type="text" lang="es" autocomplete="off" spellcheck="false" autocapitalize="off" value="${esc(drafts[q.id]||'')}" aria-describedby="wb-feedback-${q.id}"><div id="wb-feedback-${q.id}" class="workbook-feedback ${r?(r.correct?'good':'bad'):''}">${r?`<strong>${r.correct?'Correct':r.accentOnly?'Check the accent':'Correction: '+esc(q.answer)}</strong><p>${esc(q.why)}</p>${r.accentOnly?`<p lang="es">${esc(q.answer)}</p>`:''}`:''}</div></div>`;}).join('')}<div class="button-row"><button type="submit" class="primary">Check answers</button><button type="button" class="secondary" data-learning="clear-exercise">Clear this exercise</button></div><p class="exercise-score" role="status">${marked?exerciseScore(set):''}</p></form></section><aside><section class="tip-card"><h2>Vocabulary matching</h2><p>Match six Spanish terms to their English meanings.</p><label for="match-chapter">Chapter</label><select id="match-chapter"><option value="all" ${chapter==='all'?'selected':''}>All chapters</option><option value="PE" ${chapter==='PE'?'selected':''}>PE</option><option value="1" ${chapter==='1'?'selected':''}>Chapter 1</option><option value="2" ${chapter==='2'?'selected':''}>Chapter 2</option></select><button class="primary wide" data-learning="start-matching">Start matching</button></section><section class="tip-card"><h3>Need the endings?</h3><p>Review a filled-in chart, then try the same sheet with its answers hidden.</p><a href="#sheets">Open verb sheets</a></section><p class="muted exercise-note">Checked exercise answers update your practice progress. Unfinished answers stay here until you reload. Use Practice to retry missed questions.</p></aside></div>`;
  }
  function exerciseScore(set){const rows=Object.values(results[set.id]||{}),correct=rows.filter(r=>r.correct).length;return `${correct} / ${rows.length} checked answers correct. ${set.questions.length-rows.length} unanswered.`;}
  function startMatching(){
    const source=context.allVocab().filter(v=>chapter==='all'||v.chapter===chapter);
    // Duplicate translations should not produce indistinguishable targets.
    const seenEs=new Set(),seenEn=new Set();
    const cards=E.shuffle(source).filter(v=>{const es=E.normalize(v.es),en=E.normalize(v.en);if(seenEs.has(es)||seenEn.has(en))return false;seenEs.add(es);seenEn.add(en);return true;}).slice(0,6);
    matching={cards,right:E.shuffle(cards),selected:null,matched:[],attempts:0,message:'Select a Spanish term, then its English meaning.',error:null};renderMatching();
  }
  function renderMatching(){
    const m=matching,done=m.matched.length===m.cards.length;
    main().innerHTML=heading('VOCABULARY','Match the meanings',`${chapter==='all'?'All chapters':chapter==='PE'?'PE':'Chapter '+chapter} · ${m.cards.length} pairs`)+`<section class="panel matching-panel"><div class="section-heading compact"><h2>${done?'Round complete':`${m.matched.length} / ${m.cards.length} matched`}</h2><span>${m.attempts} attempts</span></div><p id="match-status" class="match-status" role="status">${esc(m.message)}</p><div class="match-grid"><div><h3>Spanish</h3>${m.cards.map(v=>`<button class="match-term ${m.selected===v.id?'selected':''} ${m.matched.includes(v.id)?'matched':''}" data-match-left="${esc(v.id)}" aria-pressed="${m.selected===v.id}" ${m.matched.includes(v.id)?'disabled':''} lang="es">${esc(v.es)}${m.matched.includes(v.id)?' ✓':''}</button>`).join('')}</div><div><h3>English</h3>${m.right.map(v=>`<button class="match-term ${m.error===v.id?'mismatch':''} ${m.matched.includes(v.id)?'matched':''}" data-match-right="${esc(v.id)}" ${m.matched.includes(v.id)?'disabled':''}>${esc(v.en)}${m.matched.includes(v.id)?' ✓':''}</button>`).join('')}</div></div><div class="button-row"><button class="primary" data-learning="new-matching">New words</button><button class="secondary" data-learning="end-matching">Back to exercises</button></div><p class="muted exercise-note">Matching is unscored practice. Use written recall in Vocabulary to check whether you can produce the words from memory.</p></section>`;
  }
  const cellKey=(row,col)=>`${sheetId}-${row}-${col}`;
  function sheetGrade(input,answer){const tidy=s=>s.replace(/[-–−]/g,'').replace(/\s*\/\s*/g,'/');return E.grade(tidy(input),tidy(answer));}
  function renderSheets(ctx){
    context=ctx;const s=L.sheets.find(s=>s.id===sheetId);
    main().innerHTML=heading('REFERENCE & RECALL','Verb sheets','Review the endings, hide the answers, and fill in the chart. Print a reference sheet or a blank worksheet.')+`<section class="panel sheet-controls"><div><label for="sheet-select">Choose a sheet</label><select id="sheet-select">${L.sheets.map(s=>`<option value="${s.id}" ${s.id===sheetId?'selected':''}>${s.title}</option>`).join('')}</select></div><label class="check-label"><input type="checkbox" id="sheet-hide" ${hidden?'checked':''}> Hide answers and practice</label><button class="secondary" data-learning="print-sheet">Print this sheet</button></section>${hidden?characters():''}<section id="sheet-print" class="panel"><div class="eyebrow">${s.pages}</div><h2>${s.title}</h2><p class="print-only">${hidden?'Name: ____________________   Date: ______________':'Reference sheet'}</p><p class="sheet-instruction">${hidden?'Fill in each blank. Accents count; hyphens are optional for endings.':'Read across each row to compare the forms.'}</p><div class="table-scroll"><table class="ending-table ${hidden?'blank-sheet':''}"><thead><tr>${s.columns.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.rows.map((r,ri)=>`<tr>${r.map((v,ci)=>{if(!ci)return `<th scope="row">${esc(v)}</th>`;const id=cellKey(ri,ci),result=sheetResults[id];return `<td>${hidden?`<input class="sheet-input ${result?(result.correct?'cell-correct':'cell-wrong'):''}" data-sheet-cell="${id}" type="text" lang="es" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="${esc(r[0]+' · '+s.columns[ci])}" value="${esc(sheetDrafts[id]||'')}"><span class="print-blank">________________</span>${result?`<small class="cell-feedback">${result.correct?'Correct':esc(v)}</small>`:''}`:`<span lang="es">${esc(v)}</span>`}</td>`;}).join('')}</tr>`).join('')}</tbody></table></div><ul class="sheet-notes">${s.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><p class="print-only">Claro · Spanish 3 final review</p></section>${hidden?`<div class="sheet-actions"><div class="button-row"><button class="primary" data-learning="check-sheet">Check chart</button><button class="secondary" data-learning="clear-sheet">Clear chart</button><button class="text-button" data-learning="show-sheet">Show answer sheet</button></div><p id="sheet-score" role="status">${sheetScore(s)}</p><p class="muted exercise-note">Chart practice does not change your quiz scores. Print with answers hidden for a clean worksheet.</p></div>`:''}`;
  }
  function sheetScore(s){const rs=s.rows.flatMap((r,ri)=>r.slice(1).map((_,ci)=>sheetResults[cellKey(ri,ci+1)])).filter(Boolean);return rs.length?`${rs.filter(r=>r.correct).length} / ${rs.length} checked cells correct.`:'';}
  document.addEventListener('input',event=>{
    const el=event.target;
    if(el.dataset.workbook){drafts[el.dataset.workbook]=el.value;const feedback=document.querySelector('#wb-feedback-'+el.dataset.workbook);feedback.textContent='';feedback.className='workbook-feedback';delete results[exerciseId]?.[el.dataset.workbook];const score=document.querySelector('.exercise-score');if(score)score.textContent='Answers changed. Check again when ready.';}
    if(el.dataset.sheetCell){sheetDrafts[el.dataset.sheetCell]=el.value;delete sheetResults[el.dataset.sheetCell];el.classList.remove('cell-correct','cell-wrong');el.parentElement.querySelector('.cell-feedback')?.remove();document.querySelector('#sheet-score').textContent='Answers changed. Check again when ready.';}
  });
  document.addEventListener('focusin',event=>{if(event.target.dataset.workbook||event.target.dataset.sheetCell)activeAnswer=event.target;});
  document.addEventListener('change',event=>{
    if(event.target.id==='exercise-set'){exerciseId=event.target.value;renderExercises(context);}
    if(event.target.id==='match-chapter')chapter=event.target.value;
    if(event.target.id==='sheet-select'){sheetId=event.target.value;renderSheets(context);}
    if(event.target.id==='sheet-hide'){hidden=event.target.checked;renderSheets(context);}
  });
  document.addEventListener('submit',event=>{
    if(event.target.id!=='workbook-form')return;event.preventDefault();const set=L.sets.find(s=>s.id===exerciseId);results[set.id]={};
    for(const q of set.questions){const input=drafts[q.id]?.trim();if(!input)continue;const result=E.grade(input,q.answer);results[set.id][q.id]=result;if(recorded[q.id]!==E.normalize(input)){E.record(context.state,q.id,result.correct);recorded[q.id]=E.normalize(input);}}
    context.save();renderExercises(context);document.querySelector('.exercise-score').scrollIntoView({block:'center'});
  });
  document.addEventListener('click',event=>{
    const b=event.target.closest('button');if(!b)return;const action=b.dataset.learning;
    if(b.dataset.learningChar){if(activeAnswer?.isConnected){activeAnswer.setRangeText(b.dataset.learningChar,activeAnswer.selectionStart,activeAnswer.selectionEnd,'end');activeAnswer.dispatchEvent(new Event('input',{bubbles:true}));activeAnswer.focus();}else{const help=document.querySelector('#character-help');if(help)help.textContent='Select an answer box first.';}return;}
    if(action==='clear-exercise'){const set=L.sets.find(s=>s.id===exerciseId);set.questions.forEach(q=>{delete drafts[q.id];delete recorded[q.id];});delete results[set.id];renderExercises(context);}
    if(action==='start-matching'||action==='new-matching')startMatching();
    if(action==='end-matching'){matching=null;renderExercises(context);}
    if(b.dataset.matchLeft){matching.selected=b.dataset.matchLeft;matching.error=null;matching.message='Now select the English meaning.';renderMatching();}
    if(b.dataset.matchRight){const m=matching;if(!m.selected){m.message='Select a Spanish term first.';renderMatching();return;}m.attempts++;if(b.dataset.matchRight===m.selected){m.matched.push(m.selected);m.selected=null;m.error=null;m.message=m.matched.length===m.cards.length?'All pairs matched. Start a new round or return to exercises.':'Correct. Choose another Spanish term.';}else{m.error=b.dataset.matchRight;m.message='That pair does not match. Try another English meaning.';}renderMatching();}
    if(action==='print-sheet')window.print();
    if(action==='check-sheet'){const s=L.sheets.find(s=>s.id===sheetId);s.rows.forEach((r,ri)=>r.slice(1).forEach((answer,ci)=>{const id=cellKey(ri,ci+1),input=sheetDrafts[id]?.trim();if(input)sheetResults[id]=sheetGrade(input,answer);}));renderSheets(context);document.querySelector('#sheet-score').scrollIntoView({block:'center'});}
    if(action==='clear-sheet'){Object.keys(sheetDrafts).filter(id=>id.startsWith(sheetId+'-')).forEach(id=>delete sheetDrafts[id]);Object.keys(sheetResults).filter(id=>id.startsWith(sheetId+'-')).forEach(id=>delete sheetResults[id]);renderSheets(context);}
    if(action==='show-sheet'){hidden=false;renderSheets(context);}
  });
  return {renderExercises,renderSheets,sheetGrade};
})();
