/* Document form driven by profiles/*.md through document-profile.js. */
(function(global){
  'use strict';
  const XML='http://www.w3.org/XML/1998/namespace';
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels={'agency':'Identifier agency','affiliation':'Affiliation','email':'Email','date':'Structured date'};
  class Editor {
    constructor(host,profile,schema,changed){
      Object.assign(this,{host,profile,schema,changed,refs:new Map(),ids:new WeakMap(),next:0,closed:new Set(),initializedGroups:new Set(),manualGroups:new Set()});
      host.addEventListener('input',e=>this.change(e));
      host.addEventListener('change',e=>this.change(e));
      host.addEventListener('click',e=>this.click(e));
      host.addEventListener('toggle',e=>{const key=e.target.dataset.docGroup;if(key&&e.target.isConnected){if(e.target.open)this.closed.delete(key);else this.closed.add(key);}},true);
      const remember=e=>{const summary=e.target.closest('summary');if(!summary||e.target.closest('button,input,select,textarea,a'))return;const key=summary.parentElement?.dataset.docGroup;if(key)this.manualGroups.add(key);};
      host.addEventListener('click',remember,true);
      host.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')remember(e);},true);
    }
    id(node){if(!this.ids.has(node))this.ids.set(node,'doc-node-'+(++this.next));const id=this.ids.get(node);this.refs.set(id,node);return id;}
    description(module,key){const text=global.DdiUnifiedProfile.descriptions?.[module]?.[key];return text?'<p class="profile-description">'+escape(text)+'</p>':'';}
    help(path,attrs=[]){const name=path.split('/').pop();return '<span class="path">DDI: <code>'+escape(path.replace('/codeBook/','').split('/').join(' / '))+'</code> <a class="ddi-help" target="_blank" rel="noopener noreferrer" href="https://docs.ddialliance.org/DDI-Codebook/'+this.profile.version+'/xmlschema/schemas/codebook_xsd/elements/'+name+'.html" aria-label="DDI documentation for '+name+'">?</a>'+attrs.map(a=>'<span class="title-language-help"><code>@'+escape(a)+'</code></span>').join('')+'</span>';}
    remove(parent,node,label){return '<button class="remove doc-remove" type="button" data-doc-action="remove" data-doc-parent="'+this.id(parent)+'" data-doc-node="'+this.id(node)+'" aria-label="Remove '+escape(label)+'" title="Remove '+escape(label)+'"'+(this.store.canRemove(parent,node)?'':' disabled')+'><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button>';}
    add(parent,name,label){const max=this.store.maximum(parent,name);if(max===1)return '';return '<button class="add" type="button" data-doc-action="add" data-doc-parent="'+this.id(parent)+'" data-doc-name="'+name+'"'+(max!=='unbounded'&&this.store.rows(parent,name).length>=max?' disabled':'')+'>+ Add '+escape(label)+'</button>';}
    dateAttribute(node){const id=this.id(node),inputId=id+'-date',value=node.getAttribute('date')||'',partial=value&&!/^\d{4}-\d{2}-\d{2}$/.test(value);return '<div class="field"><label for="'+inputId+'">Structured date</label><input id="'+inputId+'" data-doc-node="'+id+'" data-doc-attribute="date" type="'+(partial?'text':'date')+'" value="'+escape(value)+'"'+(partial?' placeholder="YYYY, YYYY-MM or YYYY-MM-DD"':'')+'></div>';}
    attribute(node,name,context=''){if(name==='date')return this.dateAttribute(node);const id=this.id(node),value=name==='xml:lang'?node.getAttributeNS(XML,'lang')||'':node.getAttribute(name)||'',inputId=id+'-'+name.replace(':','-');const shared=' id="'+inputId+'" data-doc-node="'+id+'" data-doc-attribute="'+escape(name)+'" value="'+escape(value)+'"';if(name==='xml:lang')return '<span class="title-language"><label for="'+inputId+'">'+escape(context?context+' language':'language')+'</label><input'+shared+' maxlength="3" size="3" placeholder="en" spellcheck="false" title="xml:lang"></span>';return '<div class="field"><label for="'+inputId+'">'+escape(labels[name]||name)+'</label><input'+shared+' type="'+(name==='email'?'email':'text')+'"'+(name==='date'?' placeholder="YYYY, YYYY-MM or YYYY-MM-DD"':'')+'></div>';}
    field(parent,node,f,index,count){
      const id=this.id(node),rich=[...node.children].some(child=>!f.editableChildren?.includes(child.localName)||(child.namespaceURI||'')!==this.state.namespace),required=f.requirement==='Mandatory',language=f.attributes.includes('xml:lang')?this.attribute(node,'xml:lang'):'',attrs=f.attributes.filter(a=>a!=='xml:lang');
      const label='<label for="'+id+'-text">'+escape(f.label)+(count>1?' '+(index+1):'')+(required?' * <span class="badge required">Mandatory</span>':'')+'</label>';
      const value=rich?node.textContent:DdiStudyEditor.directText(node),textId=' id="'+id+'-text" data-doc-node="'+id+'" data-doc-text="true"'+(required?' required':'')+(rich?' readonly':'');
      const input=f.component==='Textarea'?'<textarea'+textId+'>'+escape(value)+'</textarea>':'<input'+textId+' value="'+escape(value)+'">';
      const removable=index>0&&f.cardinality.max!==1?this.remove(parent,node,f.label):'';
      const heading='<div class="title-label-row">'+(f.descriptionHtml?'<div>'+label+f.descriptionHtml+'</div>':label)+'<span class="doc-entry-actions">'+language+removable+'</span></div>';
      const inlineHeading=attrs.length>0&&f.component!=='Date input group';
      return '<div class="doc-entry" data-doc-field="'+f.id+'" data-doc-index="'+index+'">'+(inlineHeading?'':heading)+'<div class="doc-inputs"><div class="field">'+(inlineHeading?heading:f.component==='Date input group'?'<label class="doc-value-label" for="'+id+'-text">Display text</label>':'')+input+'</div>'+attrs.map(a=>this.attribute(node,a)).join('')+'</div>'+this.help(f.path,f.attributes)+(rich?'<p class="note">Formatted content is preserved. Use the XML editor to edit this text.</p>':'')+'</div>';
    }
    fields(parent,definitions){return definitions.map(f=>{const name=f.path.split('/').pop(),rows=this.store.rows(parent,name);return '<div class="doc-field-group">'+rows.map((n,i)=>this.field(parent,n,f,i,rows.length)).join('')+(f.repeatDisplay?.toLowerCase()==='hide'?'':this.add(parent,name,f.label))+'</div>';}).join('');}
    render(state,mode,force=false){
      if(!force&&this.state===state&&this.mode===mode&&this.host.contains(document.activeElement))return;
      if(this.state!==state){this.state=state;this.store=new DdiStudyEditor.Store(state,this.schema);this.refs.clear();this.closed.clear();this.initializedGroups.clear();this.manualGroups.clear();}
      this.mode=mode;
      if(!state.isDdi26&&!state.isLegacyDdi){this.host.innerHTML='<p class="note">The imported XML is preserved. This profile editor requires DDI Codebook 2.6.</p>';return;}
      const root=state.document.documentElement,documents=this.store.rows(root,'docDscr');
      this.host.innerHTML=documents.map((doc,docIndex)=>{
        const citation=this.store.rows(doc,'citation')[0];
        const groups=this.profile.groups.map((group,groupIndex)=>{
          const definitions=group.fields.map(id=>this.profile.fields.find(f=>f.id===id)).filter(f=>f.modes.includes(mode));
          if(!definitions.length)return '';
          const key=this.id(doc)+'-'+groupIndex;
          const parents=group.container?this.store.rows(citation,group.container):[citation];
          const content=parents.map((parent,index)=>'<div class="doc-container">'+(group.container==='verStmt'?'<div class="title-label-row"><h4>Version statement '+(index+1)+'</h4>'+(index>0?this.remove(citation,parent,'version statement'):'')+'</div>':'')+this.fields(parent,definitions)+(group.container==='verStmt'?this.help('/codeBook/docDscr/citation/verStmt'):'')+'</div>').join('')+(group.container==='verStmt'&&!definitions.every(f=>f.repeatDisplay?.toLowerCase()==='hide')?this.add(citation,'verStmt','version statement'):'');
          return '<details class="section doc-section" data-doc-tone="'+['aqua','purple','blue'][groupIndex%3]+'" data-doc-group="'+key+'"'+(this.closed.has(key)?'':' open')+'><summary class="section-head"><h3>'+escape(group.label)+'</h3>'+this.description('docDscr',group.label)+'</summary><div class="doc-section-body">'+content+'</div></details>';
        }).join('');
        return '<div class="doc-instance">'+(documents.length>1?'<div class="doc-instance-head"><h3>Document description '+(docIndex+1)+'</h3>'+(docIndex>0?this.remove(root,doc,'document description'):'')+'</div>':'')+this.description('docDscr','/codeBook/docDscr')+groups+'</div>';
      }).join('')+this.add(root,'docDscr','document description');
      this.positionAttributeHints();
      this.initializeSections();
    }
    initializeSections(){
      const modeChanged=this.lastSectionMode!==this.mode;this.lastSectionMode=this.mode;
      for(const section of this.host.querySelectorAll('details[data-doc-group]')){
        const key=section.dataset.docGroup,modeKey=this.mode+':'+key;
        if(this.initializedGroups.has(modeKey)&&!modeChanged)continue;
        this.initializedGroups.add(modeKey);
        if(!this.state.collapseEmptyOnLoad||this.suppressAutoCollapse||this.manualGroups.has(key))continue;
        const hasContent=[...section.querySelectorAll('input[data-doc-node], textarea[data-doc-node], select[data-doc-node]')].some(control=>control.multiple?[...control.selectedOptions].some(option=>option.value.trim()):control.value.trim());
        section.open=!!hasContent;if(hasContent)this.closed.delete(key);else this.closed.add(key);
      }
    }
    positionAttributeHints(){
      // Attribute annotations follow the actual control, including repeated blocks.
      this.host.querySelectorAll('.path .title-language-help').forEach(hint=>hint.remove());
      const labels=new Map([...this.host.querySelectorAll('label[for]')].map(label=>[label.htmlFor,label]));
      for(const control of this.host.querySelectorAll('[data-doc-attribute]')){
        const label=labels.get(control.id);
        if(!label||label.querySelector('.profile-attribute-hint'))continue;
        const language=control.dataset.docAttribute==='xml:lang';
        const hint=document.createElement('span');
        hint.className='title-language-help profile-attribute-hint'+(language?' profile-language-hint':'');
        const code=document.createElement('code');code.textContent='@'+control.dataset.docAttribute;
        hint.append(code);
        if(!language)label.classList.add('profile-attribute-label');
        label.append(hint);
      }
    }
    change(event){const input=event.target;const node=this.refs.get(input.dataset.docNode);if(!node)return;try{input.setCustomValidity('');if(input.type==='email'&&!input.checkValidity()){if(event.type==='change')input.reportValidity();return;}if(input.dataset.docAttribute)this.store.setAttribute(node,input.dataset.docAttribute,input.value);else if(input.dataset.docText)this.store.setText(node,input.value);else return;this.changed(node);}catch(error){input.setCustomValidity(error.message);if(event.type==='change')input.reportValidity();}}
    click(event){const button=event.target.closest('[data-doc-action]');if(!button)return;const parent=this.refs.get(button.dataset.docParent),node=this.refs.get(button.dataset.docNode);try{this.suppressAutoCollapse=true;if(button.dataset.docAction==='add')this.store.addDraft(parent,button.dataset.docName);else this.store.remove(parent,node);this.changed(node);this.render(this.state,this.mode,true);}catch(error){button.title=error.message;}finally{this.suppressAutoCollapse=false;}}
    validate(){const errors=[],recommendations=[];for(const [path,rule] of Object.entries(this.profile.containers)){const parts=path.split('/'),name=parts.pop();for(const parent of this.store.nodesAt(parts.join('/'))){const count=this.store.children(parent,name).length;if(count<rule.min||(rule.max!=='unbounded'&&count>rule.max))errors.push(name+' has an invalid number of entries.');}}for(const f of this.profile.fields){const parts=f.path.split('/'),name=parts.pop();for(const parent of this.store.nodesAt(parts.join('/'))){const nodes=this.store.children(parent,name),present=nodes.some(n=>n.textContent.trim()||n.attributes.length);if(f.requirement?.startsWith('Mandatory')&&!nodes.some(n=>n.textContent.trim()))errors.push(f.label+' is required.');else if(f.requirement==='Recommended'&&!present)recommendations.push(f.label);if(nodes.length<f.cardinality.min||(f.cardinality.max!=='unbounded'&&nodes.length>f.cardinality.max))errors.push(f.label+' has an invalid number of entries.');}}return {errors:[...new Set(errors)],recommendations:[...new Set(recommendations)]};}
  }
  global.DdiDocumentEditor={Editor};
}(window));
