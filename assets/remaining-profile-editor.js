/* XML-backed file, variable and material editors; configuration comes from profiles/*.md. */
(function(global){
  'use strict';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const references={varGrp:{var:'var',varGrp:'varGrp'},var:{files:'fileDscr',qstn:'qstn'},location:{fileid:'fileDscr'}};
  const labels={ID:'Identifier',name:'Name',URI:'URL / URN',type:'Type',otherType:'Other type',mimeType:'MIME type',charset:'Character encoding',files:'Files',fileid:'File',var:'Variables',varGrp:'Variable groups',qstn:'Questions',intrvl:'Interval',missing:'Missing',level:'Level',subject:'Subject',vocab:'Vocabulary',vocabURI:'Vocabulary URI',vocabInstanceURI:'Concept URI',vocabInstanceCodeTerm:'Concept code'};
  class Store extends DdiStudyEditor.Store {
    ensureRequired(node){
      for(const rule of this.definition(node)?.children||[]){
        if(!rule.element||rule.minOccurs<1)continue;
        const name=rule.element.split('}').pop();
        while(this.children(node,name).length<rule.minOccurs){const child=this.rows(node,name).find(n=>!n.parentNode)||this.draft(node,name);this.attach(child);this.ensureRequired(child);}
      }
    }
    elements(){return [...this.state.document.getElementsByTagNameNS(this.state.namespace,'*')];}
    incoming(ids,excluded){return this.elements().flatMap(node=>Object.keys(references[node.localName]||{}).filter(name=>!excluded?.contains(node)&&node.getAttribute(name)?.split(/\s+/).some(id=>ids.has(id))).map(name=>({node,name})));}
    checkAttribute(node,name,value){
      super.checkAttribute(node,name,value);
      if(!value)return;
      if(name==='ID'){
        if(!/^[\p{L}_][\p{L}\p{N}\p{M}_.\-\u00b7]*$/u.test(value))throw Error('Use an XML identifier without spaces or colons, beginning with a letter or underscore.');
        if(this.elements().some(n=>n!==node&&n.getAttribute('ID')===value))throw Error('This identifier is already used in the document.');
      }
      if(this.attributeRule(node,name)?.type?.endsWith('}NMTOKEN')&&!/^[\p{L}\p{N}\p{M}_.:\-\u00b7]+$/u.test(value))throw Error('Use a token without spaces.');
      const target=references[node.localName]?.[name];
      if(target){const ids=value.split(/\s+/);if(name==='fileid'&&ids.length!==1)throw Error('Choose one file.');if(ids.some(id=>!this.elements().some(n=>n.localName===target&&n.getAttribute('ID')===id)))throw Error('Select existing '+target+' identifiers.');}
    }
    setAttribute(node,name,value){
      value=value.trim();const old=name==='ID'?node.getAttribute('ID'):null;
      const links=old&&old!==value?this.incoming(new Set([old])):[];
      if(links.length&&!value)throw Error('This identifier is referenced. Remove its references before clearing it.');
      super.setAttribute(node,name,value);
      for(const link of links)link.node.setAttribute(link.name,link.node.getAttribute(link.name).split(/\s+/).map(id=>id===old?value:id).join(' '));
    }
    setText(node,value){if(['caseQnty','varQnty'].includes(node.localName)&&value.trim()&&!/^\d+$/.test(value.trim()))throw Error('Enter a non-negative whole number.');super.setText(node,value);}
  }
  class Editor extends DdiDocumentEditor.Editor {
    constructor(host,profile,schema,changed){
      const descriptions=global.DdiUnifiedProfile.descriptions?.[profile.key];
      if(descriptions)profile={...profile,title:descriptions.title,description:descriptions.description,headings:descriptions.headings,groups:profile.groups.map(group=>({...group,description:descriptions.groups[group.rows[0].id+':'+group.rows[0].component]??group.description}))};
      super(host,profile,schema,changed);this.byId=Object.fromEntries(profile.fields.map(f=>[f.id,f]));host.classList.add('remaining-profile');}
    id(node){if(!this.ids.has(node))this.ids.set(node,this.profile.key+'-node-'+(++this.next));const id=this.ids.get(node);this.refs.set(id,node);return id;}
    attribute(node,name,label,optional=false,extra=''){
      if(name==='xml:lang')return super.attribute(node,name,label||'');
      const rule=this.store.attributeRule(node,name);if(!rule)return '';
      if(name==='otherType'&&node.getAttribute('type')!=='other')return '';
      const value=node.getAttribute(name)||'',id=this.id(node)+'-'+name,attrs=' id="'+id+'" data-doc-node="'+this.id(node)+'" data-doc-attribute="'+esc(name)+'"';
      const target=references[node.localName]?.[name];let values=rule.enumeration,control;
      if(target)values=[...new Set(this.store.elements().filter(n=>n.localName===target&&n.hasAttribute('ID')).map(n=>n.getAttribute('ID')))];
      if(values){
        const selected=target?value.split(/\s+/).filter(Boolean):[value],options=[...new Set([...values,...selected.filter(Boolean)])],multiple=target&&name!=='fileid';
        control='<select'+attrs+(multiple?' multiple size="'+Math.min(Math.max(options.length,1),3)+'"':'')+'>'+(multiple?(options.length?'':'<option disabled>No identifiers available</option>'):'<option value="">Not specified</option>')+options.map(v=>'<option value="'+esc(v)+'"'+(selected.includes(v)?' selected':'')+'>'+esc(name==='missing'?{Y:'Yes',N:'No'}[v]||v:v)+'</option>').join('')+'</select>';
      }else{
        const suggestions=node.localName==='otherMat'&&name==='level';
        control='<input'+attrs+' value="'+esc(value)+'"'+(suggestions?' list="'+id+'-options"':'')+'>'+(suggestions?'<datalist id="'+id+'-options">'+['data','datafile','studydsc','study'].map(v=>'<option value="'+v+'">').join('')+'</datalist>':'');
      }
      return '<div class="field"><label for="'+id+'">'+esc(label||labels[name]||name)+'</label>'+control+extra+'</div>';
    }
    attrs(node,f,omitName=false){const names=(this.mode==='simple'?(f.id==='VAR03'?['name']:f.id==='VAR08'?[]:f.attributes):f.attributes).filter(a=>!omitName||a!=='name');const controls=names.filter(a=>a!=='xml:lang').map(a=>this.attribute(node,a)).join('');return controls?'<div class="doc-inputs">'+controls+'</div>':'';}
    field(parent,node,f,index,count){
      if(f.attribute){return '<div class="doc-entry" data-doc-field="'+f.id+'"><div class="doc-inputs">'+this.attribute(node,f.attribute,f.label,f.id==='LEGACY_LINK')+'</div>'+this.help(f.path,[f.attribute])+'</div>';}
      if(f.component==='Attribute group'||f.id==='VAR11'){
        return '<div class="doc-entry" data-doc-field="'+f.id+'" data-doc-index="'+index+'">'+(f.id==='VAR03'?'':'<div class="title-label-row"><label>'+esc(f.label)+(count>1?' '+(index+1):'')+'</label><span class="doc-entry-actions">'+(f.id!=='MAT01'&&f.attributes.includes('xml:lang')?this.attribute(node,'xml:lang'):'')+(index>0?this.remove(parent,node,f.label):'')+'</span></div>')+this.attrs(node,f,f.id==='VAR03')+(f.id==='VAR03'?'':this.help(f.path,f.attributes))+'</div>';
      }
      let html=super.field(parent,node,{...f,component:f.component.startsWith('Textarea')?'Textarea':f.component},index,count);
      if(f.component==='Number input')html=html.replace('data-doc-text="true"','data-doc-text="true" type="number" min="0" step="1"');
      return html;
    }
    active(f){return f.modes.includes(this.mode);}
    contexts(node,base,path){if(path===base)return [node];if(!path.startsWith(base+'/'))throw Error('Profile nesting conflict: '+path);return path.slice(base.length+1).split('/').reduce((nodes,name)=>nodes.flatMap(n=>this.store.rows(n,name)),[node]);}
    rows(node,base,row){
      const f={...this.byId[row.id],label:row.label,component:row.component};if(!this.active(f))return '';
      if(f.path===base&&f.component==='Attribute group')return this.field(node.parentElement,node,f,0,1);
      const parts=f.path.split('/'),name=parts.pop(),parentPath=f.attribute?f.path:parts.join('/');
      return this.contexts(node,base,parentPath).map(parent=>{
        const nodes=f.attribute?[parent]:this.store.rows(parent,name);
        return '<div class="doc-field-group">'+nodes.map((n,i)=>this.field(parent,n,f,i,nodes.length)).join('')+(row.repeat?this.add(parent,name,f.label):'')+'</div>';
      }).join('');
    }
    description(text){return text?'<p class="profile-description">'+esc(text)+'</p>':'';}
    heading(node,parent,f,index,count,description){
      return '<div class="doc-instance-head"><div><h4>'+esc(f.label)+(count>1?' '+(index+1):'')+'</h4>'+this.description(description)+'</div><span class="doc-entry-actions">'+(f.attributes.includes('xml:lang')?this.attribute(node,'xml:lang'):'')+(index>0?this.remove(parent,node,f.label):'')+'</span></div>';
    }
    group(node,base,index){
      const group=this.profile.groups[index],first=group.rows[0],f=this.byId[first.id];let body='',repeated=false;
      if(first.id==='VAR11')group.description=global.DdiUnifiedProfile.descriptions?.data?.groups?.['VAR11:Attribute group']??group.description;
      if(this.profile.key==='file'&&first.id==='FILEB02')return this.section(node,index,group,group.rows.slice(1).map(row=>this.rows(node,base,row)).join(''));
      if(first.component==='Nested block'){
        const parts=f.path.split('/'),name=parts.pop();
        body=this.contexts(node,base,parts.join('/')).map(parent=>{
          const nodes=this.store.rows(parent,name);repeated=nodes.length>1;
          return nodes.map((n,i)=>'<div class="profile-repeat">'+((first.repeat&&repeated)||f.attributes.includes('xml:lang')?this.heading(n,parent,{...f,label:first.label},i,nodes.length,group.description):'')+this.attrs(n,f)+(first.id!=='VAR08'&&f.attributes.length?this.help(f.path,f.attributes):'')+(first.id==='VAR08'?'<div class="category-fields">':'')+group.rows.slice(1).map(row=>this.rows(n,f.path,row)).join('')+(first.id==='VAR08'?'</div>':'')+(first.id!=='VAR08'&&!f.attributes.length?this.help(f.path,f.attributes):'')+'</div>').join('')+(first.repeat?this.add(parent,name,first.label):'');
        }).join('');
        if(!this.active(f)&&!group.rows.slice(1).some(row=>this.active(this.byId[row.id])))return '';
      }else body=group.rows.filter(row=>row.id!=='VAR16').map(row=>this.rows(node,base,row)).join('');
      return this.section(node,index,{...group,description:repeated?'':group.description},body);
    }
    section(node,index,group,body){
      if(!body)return '';
      const key=this.id(node)+'-group-'+index;
      return '<details class="section doc-section" data-doc-tone="'+['aqua','purple','blue'][index%3]+'" data-doc-group="'+key+'"'+(this.closed.has(key)?'':' open')+'><summary class="section-head"><h3>'+esc(group.label)+'</h3>'+(group.actions||'')+this.description(group.description)+'</summary><div class="doc-section-body">'+body+'</div></details>';
    }
    legacyLink(node){
      // Keep the existing control in place without replacing rich notes.
      const field=this.byId.VAR16;if(!this.active(field))return '';
      const notes=this.store.rows(node,'notes')[0],links=this.store.rows(notes,'ExtLink');
      return '<div class="doc-field-group">'+links.map((link,i)=>this.field(notes,link,field,i,links.length)).join('')+'</div>';
    }
    render(state,mode='comprehensive',force=false){
      if(!force&&this.state===state&&this.mode===mode&&this.host.contains(document.activeElement))return;
      // Do not rebuild unrelated forms on each keystroke in the other modules.
      const moduleName={file:'fileDscr',data:'dataDscr',material:'otherMat'}[this.profile.key];
      const serializer=new XMLSerializer();
      let signature=[...state.document.documentElement.children].filter(n=>n.localName===moduleName).map(n=>serializer.serializeToString(n)).join('');
      if(this.profile.key==='data')signature+='|'+[...state.document.getElementsByTagNameNS(state.namespace,'fileDscr')].map(n=>n.getAttribute('ID')||'').join(' ');
      if(!force&&this.state===state&&this.mode===mode&&this.signature===signature)return;
      this.signature=signature;
      if(this.state!==state){this.state=state;this.store=new Store(state,this.schema);this.refs.clear();this.closed.clear();this.initializedGroups.clear();this.manualGroups.clear();this.variableStarted=new WeakSet();}
      this.mode=mode;
      if(!state.isDdi26&&!state.isLegacyDdi){this.host.innerHTML='<p class="note">The imported XML is preserved. This profile editor requires DDI Codebook 2.6.</p>';return;}
      const root=state.document.documentElement;let body='';
      const instances=(parent,f,group,build)=>{const nodes=this.store.rows(parent,f.path.split('/').pop());return nodes.map((node,i)=>'<div class="doc-instance" data-profile-instance="'+f.id+'">'+this.heading(node,parent,{...f,label:group.rows[0].label},i,nodes.length,group.description)+build(node)+'</div>').join('')+this.add(parent,f.path.split('/').pop(),group.rows[0].label);};
      if(this.profile.key==='file'){
        const f=this.byId.FILEB01;
        const files=this.store.rows(root,'fileDscr'),identification=this.profile.groups[0];
        const label=global.DdiUnifiedProfile.descriptions?.file?.labels?.['FILE01:Text input']||this.profile.groups[1].label;
        body=files.map((file,i)=>{
          const fields=this.profile.groups[1].rows.map(row=>this.rows(file,f.path,row)).join('');
          const header={...identification,rows:this.profile.groups[1].rows,label,description:global.DdiUnifiedProfile.descriptions?.file?.groups?.['FILE01:Text input']??identification.description};
          const fileKey=this.id(file)+'-file';
          return '<details class="doc-instance file-instance section doc-section" data-doc-tone="'+['aqua','purple','blue'][i%3]+'" data-profile-instance="FILEB01" data-doc-group="'+fileKey+'"'+(this.closed.has(fileKey)?'':' open')+'><summary class="section-head"><span class="profile-section-heading"><h3>File '+(i+1)+'</h3>'+(i>0?this.remove(root,file,'file'):'')+'</span></summary><div class="file-instance-body">'+this.section(file,0,header,fields)+this.store.rows(file,'fileTxt').map((txt,j,all)=>(all.length>1?'<div class="doc-instance-head"><h4>File text '+(j+1)+'</h4></div>':'')+this.group(txt,this.byId.FILEB02.path,2)+[3,4,5,6].map(index=>this.group(txt,this.byId.FILEB02.path,index)).join('')).join('')+this.group(file,f.path,7)+'</div></details>';
        }).join('')+this.add(root,'fileDscr','file');
      }else if(this.profile.key==='data'){
        body=this.store.rows(root,'dataDscr').map(data=>{
          const f=this.byId.VAR03;
          const hasVariables=this.store.children(data,'var').length>0||this.variableStarted.has(data);
          const variables=hasVariables?this.store.rows(data,'var'):[], spec=global.DdiUnifiedProfile.descriptions?.data, group=this.profile.groups[2], key='VAR03:Attribute group';
          const label=group.rows[0].label, description=spec?.groups?.['VAR03:Nested block']??spec?.groups?.[key]??group.description;
          return this.group(data,this.profile.basePath,0)+variables.map((variable,i)=>{
            const attributeRow=group.rows.find(row=>row.id==='VAR03'),labelRow=group.rows.find(row=>row.id==='VAR06');
            const fields='<div class="variable-info-top">'+this.attribute(variable,'name',null,false,this.help(f.path))+(labelRow?this.rows(variable,f.path,labelRow):'')+'</div>'+this.rows(variable,f.path,attributeRow)+group.rows.filter(row=>!['VAR03','VAR06'].includes(row.id)).map(row=>this.rows(variable,f.path,row)).join('');
            const header={...group,label:group.label,description:group.description};
            const variableKey=this.id(variable)+'-variable';
            return '<details class="doc-instance variable-instance section doc-section" data-doc-tone="'+['aqua','purple','blue'][i%3]+'" data-profile-instance="VAR03" data-doc-group="'+variableKey+'"'+(this.closed.has(variableKey)?'':' open')+'><summary class="section-head"><span class="profile-section-heading"><h3>Variable '+(i+1)+'</h3>'+(i>0?this.remove(data,variable,'variable'):'')+'</span>'+this.description(description)+'</summary><div class="variable-instance-body">'+this.section(variable,2,header,fields)+this.profile.groups.slice(3).map((_,j)=>this.group(variable,f.path,j+3)).join('')+this.legacyLink(variable)+'</div></details>';
          }).join('')+(hasVariables?this.add(data,'var','Variable'):'<button class="add" type="button" data-doc-action="show-variable" data-doc-parent="'+this.id(data)+'">+ Add Variable</button>');
        }).join('');
      }else if(mode==='comprehensive')body=instances(root,this.byId.MAT01,this.profile.groups[0],material=>[1,2,3].map(index=>this.group(material,this.byId.MAT01.path,index)).join(''));
      else body='<p class="note">Switch to Comprehensive mode to edit related materials.</p>';
      this.host.innerHTML=this.description(this.profile.description)+body;
      this.positionAttributeHints();
      this.initializeSections();
    }
    change(event){
      const input=event.target,node=this.refs.get(input.dataset.docNode);if(!node)return;
      try{
        input.setCustomValidity('');
        if(input.type==='number'&&input.validity.badInput)throw Error('Enter a non-negative whole number.');
        if(input.dataset.docAttribute){const value=input.multiple?[...input.selectedOptions].map(o=>o.value).join(' '):input.value;this.store.setAttribute(node,input.dataset.docAttribute,value);}
        else if(input.dataset.docText)this.store.setText(node,input.value);else return;
        this.changed(node);
        if(event.type==='change'&&['type','ID'].includes(input.dataset.docAttribute))this.render(this.state,this.mode,true);
      }catch(error){input.setCustomValidity(error.message);if(event.type==='change')input.reportValidity();}
    }
    click(event){
      const button=event.target.closest('[data-doc-action]');if(!button)return;
      const node=this.refs.get(button.dataset.docNode),parent=this.refs.get(button.dataset.docParent);
      if(button.dataset.docAction==='show-variable'){this.variableStarted.add(parent);this.suppressAutoCollapse=true;try{this.render(this.state,this.mode,true);}finally{this.suppressAutoCollapse=false;}return;}
      if(button.dataset.docAction==='remove'){
        if(button.closest('summary'))event.preventDefault();
        const ids=new Set([node,...node.querySelectorAll('[ID]')].map(n=>n.getAttribute('ID')).filter(Boolean)),links=this.store.incoming(ids,node);
        if(links.length){if(!confirm('This item is referenced by '+links.length+' field(s). Remove it and clear those references?'))return;
          if(!this.store.canRemove(parent,node))return;
          for(const link of links){const value=link.node.getAttribute(link.name).split(/\s+/).filter(id=>!ids.has(id)).join(' ');if(value)link.node.setAttribute(link.name,value);else link.node.removeAttribute(link.name);}
        }
      }
      if(button.dataset.docAction==='remove'&&node?.localName==='var'&&parent&&this.store.canRemove(parent,node)&&this.store.rows(parent,'var').length===1)this.variableStarted.delete(parent);
      super.click(event);
    }
    validate(){
      const errors=[],recommendations=[];
      for(const f of this.profile.fields){
        const parts=f.path.split('/'),name=parts.pop();
        if(f.requirement==='Recommended'){
          const parents=this.store.nodesAt(f.id==='VAR16'?'/codeBook/dataDscr/var':f.attribute?f.path:parts.join('/'));
          for(const parent of parents){
            const present=f.id==='VAR16'?this.store.children(parent,'notes').some(note=>this.store.children(note,'ExtLink').some(link=>(link.getAttribute('URI')||'').trim())):f.attribute?!!(parent.getAttribute(f.attribute)||'').trim():this.store.children(parent,name).some(node=>node.textContent.trim()||[...node.attributes].some(attribute=>attribute.value.trim()&&!attribute.name.startsWith('xmlns')));
            if(!present)recommendations.push(f.label);
          }
        }
        if(!f.attribute)for(const parent of this.store.nodesAt(parts.join('/'))){const nodes=this.store.children(parent,name);if(nodes.length<f.cardinality.min||(f.cardinality.max!=='unbounded'&&nodes.length>f.cardinality.max))errors.push(f.label+' has an invalid number of entries.');}
        for(const node of this.store.nodesAt(f.path)){
          if(f.requirement?.startsWith('Mandatory')&&!node.textContent.trim())errors.push(f.label+' is required.');
          for(const name of f.attribute?[f.attribute]:f.attributes){const value=node.getAttribute(name)||'';try{this.store.checkAttribute(node,name,value);}catch(e){errors.push(f.label+': '+e.message);}if(this.store.attributeRule(node,name)?.use==='required'&&!value)errors.push(f.label+': '+(labels[name]||name)+' is required.');}
          if(['caseQnty','varQnty'].includes(node.localName)&&node.textContent.trim()&&!/^\d+$/.test(node.textContent.trim()))errors.push(f.label+' must be a non-negative whole number.');
        }
      }
      return {errors:[...new Set(errors)],recommendations:[...new Set(recommendations)]};
    }
  }
  global.DdiRemainingEditor={Editor,Store};
}(window));
