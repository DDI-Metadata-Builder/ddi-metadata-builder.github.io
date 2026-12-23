document.querySelector('#run').onclick=async()=>{
const w=document.querySelector('#app').contentWindow,d=w.document,out=document.querySelector('#results');out.textContent='';
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const localPath=(doc,path)=>{let nodes=[doc.documentElement];for(const name of path.split('/').filter(Boolean).slice(1))nodes=nodes.flatMap(node=>[...node.children].filter(c=>c.localName===name&&c.namespaceURI===doc.documentElement.namespaceURI));return nodes;};
const nodeValue=n=>[...n.childNodes].filter(c=>c.nodeType===3||c.nodeType===4).map(c=>c.nodeValue).join('').trim();
const relevant=n=>n.textContent.trim()||[...n.attributes].some(a=>a.namespaceURI!=='http://www.w3.org/2000/xmlns/');
for(const key of ['icpsr','dataverse','ipums','pef','gesis']){
  const name={icpsr:'ICPSR',dataverse:'Dataverse',ipums:'IPUMS',pef:'PEF',gesis:'GESIS'}[key];out.textContent+='Checking '+name+'…\n';await wait(30);
  d.querySelector('[data-example="'+key+'"]').click();
  const started=Date.now();while(!d.querySelector('#importFeedback').textContent.startsWith('Loaded '+name+' example.')&&!d.querySelector('#importFeedback').textContent.startsWith('Example could not')){if(Date.now()-started>180000)throw Error('Timeout: '+name);await wait(100);}
  if(d.querySelector('#importFeedback').textContent.startsWith('Example could not')){out.textContent+='FAIL '+name+': '+d.querySelector('#importFeedback').textContent+'\n';continue;}
  const result=w.eval(`(()=>{
    const source=window.DdiExampleXml[${JSON.stringify(key)}],original=new DOMParser().parseFromString(source,'application/xml'),state=model.xmlState,doc=state.document;
    const editors=[documentEditor,studyEditor,...remainingEditors];
    const profiles=[DdiUnifiedProfile.render.document.fields,DdiUnifiedProfile.render.study.fields,...Object.values(DdiUnifiedProfile.render.remaining).map(p=>p.fields)];
    const issues=[],counts={elements:0,attributes:0,repeated:0};const controlsByEditor=editors.map(editor=>{const map=new Map();for(const element of editor.host.querySelectorAll('[data-doc-node]')){const field=element.closest('[data-doc-field]')?.dataset.docField||'*',node=editor.refs.get(element.dataset.docNode);if(!node)continue;let byNode=map.get(field);if(!byNode)map.set(field,byNode=new Map());let controls=byNode.get(node);if(!controls)byNode.set(node,controls=[]);controls.push(element);}return map;});
    function pathNodes(path){let nodes=[doc.documentElement];for(const name of path.split('/').filter(Boolean).slice(1))nodes=nodes.flatMap(node=>[...node.children].filter(c=>c.localName===name&&c.namespaceURI===doc.documentElement.namespaceURI));return nodes;}
    for(let i=0;i<editors.length;i++)for(const f of profiles[i]){
      if(!f.modes?.includes('comprehensive'))continue;
      const nodes=pathNodes(f.path).filter(n=>n.textContent.trim()||[...n.attributes].some(a=>a.namespaceURI!=='http://www.w3.org/2000/xmlns/'));
      if(nodes.length>1)counts.repeated++;
      for(const node of nodes){
        const controls=controlsByEditor[i].get(f.id)?.get(node)||[];if(i>=2&&f.id==='VAR03')controls.push(...(controlsByEditor[i].get('*')?.get(node)||[]).filter(c=>c.dataset.docAttribute==='name'));
        if(i>=2&&(/B[0-9]+$/.test(f.id)||f.id==='VAR08')&&!controls.length)continue;
        if(!controls.length){issues.push(f.id+' missing '+f.path);continue;}
        counts.elements++;
        if(!f.attribute){const control=controls.find(c=>c.dataset.docText);if(control){const texts=[...node.childNodes].filter(c=>c.nodeType===3||c.nodeType===4).map(c=>c.nodeValue).join('').trim();if(!control.readOnly&&control.value.trim()!==texts)issues.push(f.id+' text differs');}}
        for(const a of f.attribute?[f.attribute]:f.attributes||[]){const value=a==='xml:lang'?node.getAttributeNS('http://www.w3.org/XML/1998/namespace','lang'):node.getAttribute(a);if(!value)continue;const control=controls.find(c=>c.dataset.docAttribute===a);if(!control)issues.push(f.id+' missing @'+a);else if(control.value!==value)issues.push(f.id+' differs @'+a);else counts.attributes++;}
      }
    }
    const same=(a,b)=>{if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName||a.namespaceURI!==b.namespaceURI||a.nodeValue!==b.nodeValue)return false;if(a.nodeType===1){const attrs=x=>[...x.attributes].map(y=>[y.namespaceURI,y.localName,y.value].join('|')).sort().join('\\n');if(attrs(a)!==attrs(b))return false;}return a.childNodes.length===b.childNodes.length&&[...a.childNodes].every((n,i)=>same(n,b.childNodes[i]));};
    return {counts,issues,same:same(original,doc),vars:doc.getElementsByTagNameNS('*','var').length,cats:doc.getElementsByTagNameNS('*','catgry').length,visibleVariables:document.querySelectorAll('#data-profile .variable-instance').length,visibleCategories:document.querySelectorAll('#data-profile .category-fields').length};
  })()`);
  out.textContent+=JSON.stringify({name,...result})+'\n';await wait(30);
}
out.textContent+='DONE';
};
