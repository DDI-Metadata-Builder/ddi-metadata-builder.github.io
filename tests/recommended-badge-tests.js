document.querySelector('#run').onclick=()=>{
  const w=document.querySelector('#app').contentWindow,d=w.document,out=document.querySelector('#results');let passed=0,failed=0;
  const run=s=>w.eval(s),assert=(value,message)=>{if(!value)throw Error(message||'Assertion failed');};
  const test=(name,fn)=>{try{fn();passed++;out.textContent+='PASS '+name+'\n';}catch(error){failed++;out.textContent+='FAIL '+name+': '+error.stack+'\n';}};
  const xml='<codeBook xmlns="ddi:codebook:2_6" version="2.6"><docDscr><citation><titlStmt><titl>Document</titl></titlStmt></citation></docDscr><stdyDscr><citation><titlStmt><titl>Study</titl></titlStmt></citation></stdyDscr><fileDscr><fileTxt><fileName>data.csv</fileName></fileTxt></fileDscr><dataDscr><var name="age"/></dataDscr></codeBook>';
  test('Simple sections do not show Recommended badges',()=>{run('importXml('+JSON.stringify(xml)+');setMode("simple")');for(const id of ['DOC04','DOC09','STD03','STD04','STD09','STD13','STD19','FILE01','FILE03','VAR06','VAR07','VAR11'])assert(d.querySelector('[data-doc-field="'+id+'"]'),id+' missing');assert(!d.querySelector('.doc-section > summary .badge.recommended'));});
  test('Badges do not alter mandatory fields or add required inputs',()=>{assert(d.querySelectorAll('.doc-entry .badge.required').length===2);assert(!d.querySelector('[data-doc-field="DOC04"] input[data-doc-text]').required);assert(!d.querySelector('[data-doc-field="VAR16"] input').required);});
  test('Comprehensive mode hides section badges and retains metadata',()=>{const before=run('makeXml()');run('setMode("comprehensive")');assert(!d.querySelector('.doc-section > summary .badge.recommended'));assert(run('makeXml()')===before);});
  out.textContent+='\n'+passed+' passed; '+failed+' failed';
};
