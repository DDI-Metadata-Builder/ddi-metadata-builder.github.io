/* Study profile renderer using the approved document UI components and XML store. */
(function(global){
  'use strict';
  const XML='http://www.w3.org/XML/1998/namespace';
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels={agency:'Identifier agency',affiliation:'Affiliation',email:'Email',date:'Structured date',event:'Date role',abbr:'Abbreviation',agentIdentifier:'Agent identifier',typeOfAgentIdentifier:'Identifier type',role:'Role',URI:'URL',vocab:'Vocabulary',vocabURI:'Vocabulary URI',type:'Type',level:'Level'};
  class Editor extends DdiDocumentEditor.Editor {
    constructor(host,profile,schema,changed){super(host,profile,schema,changed);this.tree=this.buildTree();}
    id(node){if(!this.ids.has(node))this.ids.set(node,'study-profile-node-'+(++this.next));const id=this.ids.get(node);this.refs.set(id,node);return id;}
    buildTree(){
      const root={name:'stdyDscr',path:this.profile.basePath,children:[],attributeFields:[]};let colour=0;
      for(const field of this.profile.fields){let node=root;for(const name of field.path.slice(root.path.length).split('/').filter(Boolean)){let next=node.children.find(c=>c.name===name);if(!next){next={name,path:node.path+'/'+name,children:[],attributeFields:[]};node.children.push(next);}node=next;}if(field.attribute)node.attributeFields.push(field);else node.field=field;}
      const scan=(node,depth=0)=>{const transparent=this.transparent(node);if(!transparent&&depth===0)node.tone=['aqua','purple','blue'][colour++%3];for(const child of node.children)scan(child,transparent?depth:depth+1);};root.children.forEach(node=>scan(node));return root;
    }
    transparent(branch){return ['/citation','/stdyInfo','/method','/othrStdyMat'].some(p=>branch.path===this.profile.basePath+p)||/\/relPubl\/citation(?:\/titlStmt|\/distStmt)?$/.test(branch.path);}
    active(node){return Boolean(node.field?.modes.includes(this.mode)||node.attributeFields.some(f=>f.modes.includes(this.mode))||node.children.some(child=>this.active(child)));}
    attribute(node,name,context=''){
      if(name==='xml:lang'||name==='date')return super.attribute(node,name,context);
      const rule=this.store.attributeRule(node,name);if(!rule)return '';
      const id=this.id(node),controlId=id+'-'+name.replace(':','-'),value=node.getAttribute(name)||'',shared=' id="'+controlId+'" data-doc-node="'+id+'" data-doc-attribute="'+escape(name)+'"';
      const options=rule.enumeration||(rule.type?.endsWith('}boolean')?['true','false']:null);
      let input;
      if(options){const values=[...options];if(value&&!values.includes(value))values.push(value);input='<select'+shared+'><option value="">Not specified</option>'+values.map(v=>'<option value="'+escape(v)+'"'+(v===value?' selected':'')+'>'+escape(v)+'</option>').join('')+'</select>';}
      else input='<input'+shared+' type="'+(name==='email'?'email':'text')+'" value="'+escape(value)+'"'+(name==='date'?' placeholder="YYYY, YYYY-MM or YYYY-MM-DD"':name==='URI'||name==='vocabURI'?' placeholder="https://…"':'')+'>';
      return '<div class="field"><label for="'+controlId+'">'+escape(labels[name]||name)+'</label>'+input+'</div>';
    }
    field(parent,node,f,index,count){
      if(f.attribute||f.component==='URL input'){
        const name=f.attribute||'URI',id=this.id(node),value=node.getAttribute(name)||'',removable=!f.attribute&&index>0?this.remove(parent,node,f.label):'',language=!f.attribute&&f.attributes.includes('xml:lang')?this.attribute(node,'xml:lang'):'';
        return '<div class="doc-entry" data-doc-field="'+f.id+'" data-doc-index="'+index+'"><div class="title-label-row"><label for="'+id+'-'+name+'">'+escape(f.label)+(count>1?' '+(index+1):'')+'</label><span class="doc-entry-actions">'+language+removable+'</span></div><div class="doc-inputs"><div class="field"><input id="'+id+'-'+name+'" data-doc-node="'+id+'" data-doc-attribute="'+name+'" value="'+escape(value)+'" placeholder="https://…"></div></div>'+this.help(f.path,[name])+'</div>';
      }
      return super.field(parent,node,{...f,component:f.component.startsWith('Textarea')?'Textarea':f.component},index,count);
    }
    block(parent,branch,depth=0,insideBlockRepeat=false){
      if(!this.active(branch))return '';
      const nodes=this.store.rows(parent,branch.name),config=this.profile.containers[branch.path],field=branch.field?.modes.includes(this.mode)?branch.field:null;
      const label=field?.label||config?.label||branch.name;
      // XML wrappers must not become nested cards. Keep their repeat identity only.
      const transparent=this.transparent(branch);
      const policy=global.DdiUnifiedProfile.descriptions?.studyRepeatDisplay||{};
      const blockRepeat=policy[config?.id]?.toLowerCase()==='only as block repeatable';
      const hideAdd=insideBlockRepeat||policy[field?.id]?.toLowerCase()==='hide';
      const add=hideAdd?'':this.add(parent,branch.name,branch.name==='serStmt'?'Series':label);
      const content=nodes.map((node,index)=>{
        const nested=branch.children.filter(c=>this.active(c)).map(c=>this.block(node,c,transparent?depth:depth+1,insideBlockRepeat||blockRepeat)).join('');
        const attributes=branch.attributeFields.filter(f=>f.modes.includes(this.mode)).map(f=>this.field(parent,node,f,0,1)).join('');
        const remove=index>0?this.remove(parent,node,label):'',language=config?.attributes?.includes('xml:lang')?this.attribute(node,'xml:lang',label):'';
        if(field){
          const body=this.field(parent,node,{...field,descriptionHtml:depth>0?this.description('stdyDscr',branch.path):'',editableChildren:branch.children.map(c=>c.name)},index,nodes.length)+(nested?'<div class="profile-nested">'+nested+'</div>':'');
          return '<div class="profile-leaf">'+body+'</div>';
        }
        if(transparent)return '<div class="profile-transparent">'+(nodes.length>1?'<div class="title-label-row profile-repeat-heading"><h4>'+escape(label)+' '+(index+1)+'</h4>'+remove+'</div>':'')+(language?'<div class="title-label-row">'+language+'</div>':'')+nested+attributes+'</div>';
        if(depth>0)return '<div class="profile-subsection"><div class="title-label-row"><h4>'+escape(label)+(nodes.length>1?' '+(index+1):'')+'</h4><span class="doc-entry-actions">'+language+remove+'</span></div>'+this.description('stdyDscr',branch.path)+nested+attributes+'</div>';
        return this.section(node,branch,label,(language?'<div class="title-label-row">'+language+'</div>':'')+nested+attributes,index,nodes.length,remove);
      }).join('');
      const body=field&&depth===0?this.section(nodes[0],branch,label,content+add,0,1,''):content+add;
      return '<div class="profile-block" data-profile-path="'+escape(branch.path)+'">'+body+'</div>';
    }
    section(node,branch,label,body,index,count,remove){
      const key=this.id(node)+'-section';
      return '<details class="section doc-section" data-doc-tone="'+branch.tone+'" data-doc-group="'+key+'"'+(this.closed.has(key)?'':' open')+'><summary class="section-head"><span class="profile-section-heading"><h3>'+escape(label)+(count>1?' '+(index+1):'')+'</h3>'+remove+'</span>'+this.description('stdyDscr',branch.path)+'</summary><div class="doc-section-body">'+body+'</div></details>';
    }
    render(state,mode='comprehensive',force=false){
      if(!force&&this.state===state&&this.mode===mode&&this.host.contains(document.activeElement))return;
      if(this.state!==state){this.state=state;this.store=new DdiStudyEditor.Store(state,this.schema);this.refs.clear();this.closed.clear();this.initializedGroups.clear();this.manualGroups.clear();}
      this.mode=mode;
      if(!state.isDdi26&&!state.isLegacyDdi){this.host.innerHTML='<p class="note">The imported XML is preserved. This profile editor requires DDI Codebook 2.6.</p>';return;}
      const root=state.document.documentElement,studies=this.store.rows(root,'stdyDscr');
      this.host.innerHTML=studies.map((study,index)=>'<div class="doc-instance" data-study-instance="'+index+'">'+(studies.length>1?'<div class="doc-instance-head"><h3>Study description '+(index+1)+'</h3>'+(index>0?this.remove(root,study,'study description'):'')+'</div>':'')+this.description('stdyDscr','/codeBook/stdyDscr')+this.tree.children.map(branch=>this.block(study,branch)).join('')+'</div>').join('')+this.add(root,'stdyDscr','study description');
      this.positionAttributeHints();
      this.initializeSections();
    }
    validate(){
      const errors=[],recommendations=[];
      for(const [path,config] of Object.entries(this.profile.containers)){
        const parts=path.split('/'),name=parts.pop(),r=config.cardinality;
        for(const parent of this.store.nodesAt(parts.join('/'))){const count=this.store.children(parent,name).length;if(count<r.min||(r.max!=='unbounded'&&count>r.max))errors.push(config.label+' has an invalid number of entries.');}
      }
      for(const f of this.profile.fields){
        if(f.id.startsWith('LEGACY_'))continue;
        if(f.attribute){if(f.requirement?.startsWith('Mandatory'))for(const node of this.store.nodesAt(f.path))if(!node.getAttribute(f.attribute)?.trim())errors.push(f.label+' is required.');continue;}
        const parts=f.path.split('/'),name=parts.pop();
        for(const parent of this.store.nodesAt(parts.join('/'))){
          const nodes=this.store.children(parent,name),present=nodes.some(n=>n.textContent.trim()||n.attributes.length);
          if(f.requirement?.startsWith('Mandatory')&&!nodes.some(n=>n.textContent.trim()))errors.push(f.label+' is required.');
          else if(f.requirement==='Recommended'&&!present)recommendations.push(f.label);
          if(nodes.length<f.cardinality.min||(f.cardinality.max!=='unbounded'&&nodes.length>f.cardinality.max))errors.push(f.label+' has an invalid number of entries.');
        }
      }
      return {errors:[...new Set(errors)],recommendations:[...new Set(recommendations)]};
    }
  }
  global.DdiStudyApplicationEditor={Editor};
}(window));
