/* Reference data is generated from profiles/ddi-profile.md and ui-specification.md. */
(function () {
  'use strict';
  const config=window.DdiUnifiedProfile;
  const guides=window.DdiProfileGuide;
  const modules=[
    {key:'document-description',title:'Document description',prefix:'DOC',profile:config.render.document},
    {key:'study-description',title:'Study description',prefix:'STD',profile:config.render.study},
    {key:'file-description',title:'File description',prefix:'FILE',profile:config.render.remaining.file},
    {key:'data-description',title:'Data description',prefix:'VAR',profile:config.render.remaining.data},
    {key:'other-material',title:'Other related material',prefix:'MAT',profile:config.render.remaining.material}
  ];
  const root=document.querySelector('#profile-reference'),search=document.querySelector('#profile-search'),mode=document.querySelector('#profile-mode'),count=document.querySelector('#profile-count'),empty=document.querySelector('#no-results');
  const all=[];
  const cell=(row,text,className)=>{const td=document.createElement('td');if(className)td.className=className;td.textContent=text;row.append(td);return td;};
  for(const module of modules){
    const section=document.createElement('section');section.className='profile-section';section.id=module.key;
    const heading=document.createElement('h3');heading.textContent=module.title;section.append(heading);
    const wrap=document.createElement('div');wrap.className='table-wrap';
    const table=document.createElement('table');
    const caption=document.createElement('caption');caption.className='visually-hidden';caption.textContent=module.title+' metadata elements';table.append(caption);
    const head=document.createElement('thead'),headRow=document.createElement('tr');
    for(const text of ['Element','DDI path','Selected attributes','Requirement','Cardinality','Mode']){const th=document.createElement('th');th.scope='col';th.textContent=text;headRow.append(th);}
    head.append(headRow);table.append(head);
    const body=document.createElement('tbody');
    const fields=Object.values(config.definitions).filter(field=>new RegExp('^'+module.prefix+'[0-9]+$').test(field.id));
    const editorFields=new Map(module.profile.fields.map(field=>[field.id,field]));
    for(const field of fields){
      const editor=editorFields.get(field.id);if(!editor)continue;
      const row=document.createElement('tr'),name=cell(row,field.label);row.dataset.fieldId=field.id;const id=document.createElement('span');id.className='field-id';id.textContent=field.id;name.append(id);
      const path=field.path.replace(/^\/codeBook\//,'')+(field.attribute?'/@'+field.attribute:'');
      const pathCell=document.createElement('td'),pathCode=document.createElement('code');pathCode.textContent=path;pathCell.append(pathCode);row.append(pathCell);
      const attributes=cell(row,field.attributes.length?field.attributes.map(attribute=>'@'+attribute).join(', '):'—',field.attributes.length?'':'muted');
      if(field.attributes.length)attributes.style.fontFamily='ui-monospace, SFMono-Regular, Menlo, monospace';
      const requirement=cell(row,field.requirement,'requirement');
      if(field.requirement==='Mandatory')requirement.classList.add('mandatory');else if(field.requirement.startsWith('Mandatory if'))requirement.classList.add('conditional');else if(field.requirement==='Optional')requirement.classList.add('optional');
      cell(row,field.cardinality.min+'..'+(field.cardinality.max==='unbounded'?'n':field.cardinality.max));
      const isSimple=editor.modes.includes('simple');cell(row,isSimple?'Simple + Comprehensive':'Comprehensive','mode');
      const guide=guides[field.id],detail=document.createElement('tr');detail.className='guide-detail';detail.id='guide-'+field.id;detail.hidden=true;
      const detailCell=document.createElement('td');detailCell.colSpan=6;const panel=document.createElement('div');panel.className='guide-panel';
      const explanation=document.createElement('div'),why=document.createElement('div'),example=document.createElement('div');
      function part(container,title,text){const heading=document.createElement('h4');heading.textContent=title;const paragraph=document.createElement('p');paragraph.textContent=text;container.append(heading,paragraph);}
      part(explanation,'What it describes',guide.description);part(explanation,'Why it is useful',guide.use);
      part(why,'Profile and evidence','Profile requirement: '+field.requirement+'. '+(guide.observed.length?'This exact path occurs in '+guide.observed.map(item=>item.title).join(', ')+' among the five included examples.':'This exact path was not found in the five included examples.'));
      if(guide.profileNote){const note=document.createElement('p');note.textContent='Profile note: '+guide.profileNote;why.append(note);}
      const qualification=document.createElement('p');qualification.className='guide-qualification';qualification.textContent='The profile does not document a separate original selection reason for this element; observed use is supporting context, not proof of selection.';why.append(qualification);
      const exampleTitle=document.createElement('h4');exampleTitle.textContent='Example XML';example.append(exampleTitle);
      const exampleLabel=document.createElement('p');exampleLabel.className='guide-example-label';example.append(exampleLabel);
      const codeBlock=document.createElement('pre'),code=document.createElement('code');codeBlock.append(code);example.append(codeBlock);
      if(guide.observed.length){
        const source=document.createElement('a');source.className='guide-source';source.target='_blank';source.rel='noopener noreferrer';
        const select=document.createElement('select');select.setAttribute('aria-label','Example source for '+field.label);
        for(const [index,item] of guide.observed.entries()){const option=document.createElement('option');option.value=String(index);option.textContent=item.title+' · '+(item.version==='unspecified'?'version not specified':'DDI '+item.version);select.append(option);}
        function showSource(){const item=guide.observed[Number(select.value)];code.textContent=item.snippet;exampleLabel.textContent=(item.shortened?'Simplified excerpt; some content is omitted or shortened. ':'Excerpt from the included example. ')+'Fragments are not complete records.';source.href='index.html?example='+encodeURIComponent(item.key);source.textContent='Open '+item.title+' example in editor ↗';}
        if(guide.observed.length>1)example.insertBefore(select,exampleLabel);example.append(source);select.addEventListener('change',showSource);showSource();
      }else{exampleLabel.textContent='Illustrative example, written for this guide; not extracted from an included example. Fragment only.';code.textContent=guide.illustration;}
      panel.append(explanation,why,example);detailCell.append(panel);detail.append(detailCell);
      const button=document.createElement('button');button.type='button';button.className='guide-toggle';button.textContent='Explore';button.setAttribute('aria-label','Explore '+field.label);button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',detail.id);name.append(button);
      const entry={row,detail,section,isSimple,expanded:false,searchText:[field.id,field.label,path,field.attributes.join(' '),field.requirement,guide.description,guide.use].join(' ').toLowerCase()};
      button.addEventListener('click',()=>{entry.expanded=!entry.expanded;detail.hidden=!entry.expanded;button.setAttribute('aria-expanded',String(entry.expanded));button.setAttribute('aria-label',(entry.expanded?'Close ':'Explore ')+field.label);button.textContent=entry.expanded?'Close':'Explore';});
      all.push(entry);body.append(row,detail);
    }
    table.append(body);wrap.append(table);section.append(wrap);root.append(section);
  }
  function filter(){
    const query=search.value.trim().toLowerCase(),selected=mode.value;let visible=0;
    for(const field of all){const matches=field.searchText.includes(query)&&(selected==='all'||(selected==='simple'&&field.isSimple)||(selected==='comprehensive-only'&&!field.isSimple));field.row.hidden=!matches;field.detail.hidden=!matches||!field.expanded;if(matches)visible++;}
    for(const module of modules){const section=document.getElementById(module.key);section.hidden=!all.some(field=>field.section===section&&!field.row.hidden);document.querySelector('.module-nav a[href="#'+module.key+'"]').hidden=section.hidden;}
    count.textContent='Showing '+visible+' of '+all.length+' fields';empty.hidden=visible!==0;
  }
  search.addEventListener('input',filter);mode.addEventListener('change',filter);filter();
}());
