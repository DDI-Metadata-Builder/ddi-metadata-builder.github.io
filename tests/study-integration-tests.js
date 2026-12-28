document.querySelector('#run').onclick=async()=>{
const frame=document.querySelector('#app'),w=frame.contentWindow,d=w.document,out=document.querySelector('#results');out.textContent='';let passed=0,failed=0;
const run=code=>w.eval(code),assert=(b,m)=>{if(!b)throw Error(m||'Assertion failed');},test=(name,fn)=>{try{fn();passed++;out.textContent+='PASS '+name+'\n';}catch(e){failed++;out.textContent+='FAIL '+name+': '+e.stack+'\n';}};
const set=(selector,value)=>{const n=d.querySelector(selector);n.focus();n.value=value;n.dispatchEvent(new w.Event('input',{bubbles:true}));n.dispatchEvent(new w.Event('change',{bubbles:true}));n.blur();};
const xml=()=>run('makeXml()'),node=(path)=>`#study-profile [data-profile-path="/codeBook/stdyDscr/${path}"] [data-doc-text]`;
test('Comprehensive profile updates live XML and Simple title',()=>{run("setMode('comprehensive')");set('[data-field="docTitle"]','Document');set(node('citation/titlStmt/titl'),'Integration study');set(node('citation/titlStmt/IDNo'),'LOCAL-1');assert(xml().includes('Integration study'));run("setMode('simple')");assert(d.querySelector('[data-field="studyTitle"]').value==='Integration study');});
test('Simple edits sync back to Comprehensive without losing repeats',()=>{set('[data-field="studyTitle"]','Changed in Simple');run("setMode('comprehensive')");assert(d.querySelector(node('citation/titlStmt/titl')).value==='Changed in Simple');});
test('JSON roundtrip retains full profile and non-profile XML',()=>{run("importXml('<codeBook xmlns=\"ddi:codebook:2_6\" version=\"2.6\"><docDscr><citation><titlStmt><titl>Document</titl></titlStmt></citation></docDscr><stdyDscr><citation><titlStmt><titl>Study</titl><IDNo>A</IDNo><IDNo>B</IDNo></titlStmt></citation><method><dataColl><frequenc>Annual</frequenc></dataColl></method></stdyDscr></codeBook>')");const before=xml();const json=run('makeJson()');run('importJson('+JSON.stringify(json)+')');assert(xml()===before);assert(d.querySelectorAll('#study-profile [data-profile-path$="/titlStmt/IDNo"] [data-doc-field]').length>=2);});
test('Study modes exchange complete views without changing other sections',()=>{
  const visible=selector=>w.getComputedStyle(d.querySelector(selector)).display!=='none';
  run("setMode('simple')");assert(!visible('#study-basic'));assert(visible('#study-profile'));assert(!d.querySelector('#study-profile [data-doc-field="STD02"]'));
  assert(new Set([...d.querySelectorAll('#study-profile [data-doc-field]')].map(e=>e.dataset.docField)).size===6);
  assert(!visible('#document-description .advanced'));
  run("setMode('comprehensive')");assert(!visible('#study-basic'));assert(visible('#study-profile'));assert(d.querySelector('#study-profile [data-doc-field="STD02"]'));
  assert(visible('#document-description .advanced'));
});
test('Advanced XML toggles back to the previous module',()=>{run("setMode('comprehensive')");const advanced=d.querySelector('[data-tab="advanced-xml"]');for(const name of ['study-description','file-description','data-description','other-related-material','document-description']){d.querySelector('[data-tab="'+name+'"]').click();advanced.click();assert(d.querySelector('#advanced-xml').classList.contains('active'));assert(advanced.getAttribute('aria-pressed')==='true');advanced.click();assert(d.querySelector('#'+name).classList.contains('active'));assert(advanced.getAttribute('aria-pressed')==='false');}d.querySelector('[data-tab="study-description"]').click();advanced.click();run("setMode('simple')");assert(d.querySelector('#study-description').classList.contains('active'));});
test('Mode switches preserve source XML exactly',()=>{const before=xml();run("setMode('comprehensive');setMode('simple');setMode('comprehensive');setMode('simple')");assert(xml()===before);});
test('Mode switches preserve nested concepts in Comprehensive-only fields',()=>{run("importXml('<codeBook xmlns=\"ddi:codebook:2_6\" version=\"2.6\"><docDscr><citation><titlStmt><titl>D</titl></titlStmt></citation></docDscr><stdyDscr><citation><titlStmt><titl>S</titl></titlStmt></citation><method><dataColl><timeMeth>Panel<concept vocab=\"DDI\">Longitudinal</concept></timeMeth></dataColl></method></stdyDscr></codeBook>');setMode('simple')");assert(!d.querySelector('#study-profile [data-doc-field="STD28"]'));run("setMode('comprehensive')");set(node('method/dataColl/timeMeth'),'Panel revised');assert(xml().includes('<concept vocab="DDI">Longitudinal</concept>'));assert(!xml().includes('PanelLongitudinal'));});
test('Document, file and variable workflows remain connected',()=>{set('[data-field="docTitle"]','Updated document');set('[data-field="fileName"]','sample.csv');d.querySelector('#addVariable').click();set('[data-variable="0"][data-key="name"]','age');set('[data-variable="0"][data-key="label"]','Age');assert(xml().includes('Updated document'));assert(xml().includes('sample.csv'));assert(xml().includes('name="age"'));assert(xml().includes('<labl>Age</labl>'));});
test('Loading another example replaces prior profile data',()=>{run('importXml('+JSON.stringify(window.DdiExampleXml.gesis)+')');assert(!xml().includes('Panel revised'));assert(xml().includes('ZA10100'));assert(xml().includes('GLES Cross-Section 2025'));});
test('Validation hides recommendations but reports missing required titles',()=>{
  run("setMode('simple')");
  d.querySelector('#validateXml').click();
  assert(d.querySelector('#studyProfileValidation').textContent === '', 'Recommendations should not appear in the validation summary');
  run(`importXml('<codeBook xmlns="ddi:codebook:2_6" version="2.6"><stdyDscr><citation><titlStmt><titl/></titlStmt></citation></stdyDscr></codeBook>')`);
  d.querySelector('#validateXml').click();
  assert(d.querySelector('#studyProfileValidation').textContent.includes('Study title is required.'), 'The required title error should remain visible');
});
out.textContent+='\n'+passed+' passed; '+failed+' failed.';
};
