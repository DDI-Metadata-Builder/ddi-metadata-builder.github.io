#!/usr/bin/env python3
"""Compile the authoritative Study profile/UI, checking effective XSD constraints."""
import hashlib
import json
import re
from pathlib import Path
from lxml import html
ROOT=Path(__file__).resolve().parents[1]
import sys
sys.path.insert(0, str(ROOT / 'scripts'))
from profile_parser import markdown_tables
BASE='/codeBook/stdyDscr'
XML='{http://www.w3.org/XML/1998/namespace}'

def rows(text):
    return [list(row.values()) for row in markdown_tables(text)]


def compile_profile(metadata=None,ui=None):
    metadata=metadata if metadata is not None else (ROOT/'profiles/ddi-profile.md').read_text()
    ui=ui if ui is not None else (ROOT/'profiles/ui-specification.md').read_text()
    schema=json.loads((ROOT/'assets/ddi-codebook-2.6-schema.json').read_text());ns='{'+schema['targetNamespace']+'}'
    elements=schema['elements']
    for source,column in [(metadata,0),(ui,2)]:
        seen=set()
        for row in rows(source):
            if len(row)<=column or not re.fullmatch(r'(?:DOC|STDB?)\d+',row[column]):continue
            if row[column] in seen:raise ValueError('Duplicate ID: '+row[column])
            seen.add(row[column])
    def rule(path):
        parts=path.strip('/').split('/');last=None
        for parent,child in zip(parts,parts[1:]):
            last=next((r for r in elements[ns+parent]['children'] if r.get('element')==ns+child),None)
            if last is None:raise ValueError('Invalid XSD nesting: '+path)
        return last
    def cardinality(path,proposed=None):
        r=rule(path);lo=r['minOccurs'];hi=r['maxOccurs']
        for g in r.get('groups',[]):
            lo*=g['minOccurs'];hi='unbounded' if hi=='unbounded' or g['maxOccurs']=='unbounded' else hi*g['maxOccurs']
        if proposed and proposed!=str(lo)+'..'+str(hi).replace('unbounded','n'):raise ValueError('Profile/XSD cardinality conflict: '+path)
        return dict(min=lo,max=hi)
    def check_attribute(path,name):
        key=XML+'lang' if name=='xml:lang' else '{}'+name
        if not any(a['name']==key for a in elements[ns+path.split('/')[-1]]['attributes']):raise ValueError('Unsupported XSD attribute: '+path+'/@'+name)
    fields=[];containers={}
    for row in rows(metadata):
        if re.fullmatch(r'STD\d+',row[0]):
            id,label,relative,attrs,req,occurs=row;path=BASE+'/'+relative
            selected=[] if attrs=='—' else [a.strip().removeprefix('@') for a in attrs.split(',')]
            attribute=None
            if '/@' in path:
                path,attribute=path.rsplit('/@',1);rule(path);check_attribute(path,attribute)
                if occurs!='0..1':raise ValueError('Invalid attribute cardinality: '+id)
                card=dict(min=0,max=1)
            else:card=cardinality(path,occurs)
            for a in selected:check_attribute(path,a)
            fields.append(dict(id=id,label=label,path=path,attribute=attribute,attributes=selected,requirement=req,cardinality=card))
        elif re.fullmatch(r'STDB\d+',row[0]):
            id,path,occurs,attrs=row;path=path if path.startswith('/') else BASE+'/'+path
            selected=[] if attrs=='—' else [a.strip().removeprefix('@') for a in attrs.split(',')]
            for a in selected:check_attribute(path,a)
            containers[path]=dict(id=id,attributes=selected,cardinality=cardinality(path,occurs))
    by_id={f['id']:f for f in fields};container_ids={c['id']:p for p,c in containers.items()};assigned=set()
    # Preserve the existing Simple field selection from its compatibility form/bindings.
    legacy_doc=html.fromstring((ROOT/'index.html').read_text())
    bindings={m[0]:dict(path=BASE.rsplit('/',1)[0]+'/'+ '/'.join(re.findall(r"'([^']+)'",m[1])),attribute=m[2] or None)
              for m in re.findall(r"(\w+): \{ path: \[([^\]]+)\](?:, attribute: '([^']+)')?[^}]*\}",(ROOT/'assets/ddi-xml-document.js').read_text())}
    legacy=[]
    for control in legacy_doc.xpath('//*[@id="study-basic"]//*[@data-field]'):
        key=control.get('data-field');binding=bindings[key];label=control.getparent().find('label').text_content().replace('*','').replace('Required','').strip()
        if binding['attribute']:continue
        legacy.append(dict(key=key,label=label,path=binding['path'],component='Textarea' if control.tag=='textarea' else 'Text input',required=control.get('required') is not None))
    simple_paths={f['path'] for f in legacy}
    ui_study=ui.split('### 1.2 Study Description',1)[1].split('### 1.3 ',1)[0]
    current_heading='';section='';group='';block_modes={}
    for line in ui_study.splitlines():
        if line.startswith('#### '):
            current_heading=re.sub(r'^#### [\d.]+ ','',line).strip();section={'Study citation':'citation','Study information':'stdyInfo','Methodology':'method','Data access and use':'dataAccs','Other study-related materials':'othrStdyMat','Study notes':'notes'}[current_heading]
        if not line.startswith('|') or line.startswith('| ---'):continue
        row=[cell.strip().replace('`','') for cell in line.strip().strip('|').split('|')]
        if len(row) != 9 or not re.fullmatch(r'STDB?\d+',row[2]):continue
        subsection,parent,id,label,component,repeat,repeat_display,mode,description=row
        if subsection:group=subsection
        if mode not in ('','Both','Simple','Comprehensive'):raise ValueError('Invalid mode: '+id)
        if id in container_ids:
            path=container_ids[id];c=containers[path];c.update(label=group,component=component)
            if mode:block_modes[path]=['simple','comprehensive'] if mode=='Both' else [mode.lower()]
            card=c['cardinality']
        elif id in by_id:
            f=by_id[id];path=f['path'];card=f['cardinality'];f.update(component=component,group=group,section=section)
            f['modes']=['simple','comprehensive'] if mode=='Both' or (not mode and path in simple_paths and not f['attribute']) else [mode.lower() if mode else 'comprehensive']
            if not (path==BASE+'/'+section or path.startswith(BASE+'/'+section+'/')):raise ValueError('Invalid UI section nesting: '+id)
            if parent and parent not in path.removeprefix(BASE+'/') and parent!='stdyDscr':raise ValueError('Invalid UI parent: '+id)
            assigned.add(id)
            # UI subgroup labels belong to the nearest corresponding container.
            if parent and '/' not in parent and not f['attribute']:
                parts=path.split('/')
                if parent in parts[:-1]:
                    cp='/'.join(parts[:len(parts)-1-parts[-2::-1].index(parent)])
                    if cp not in [BASE,BASE+'/'+section]:containers.setdefault(cp,dict(cardinality=cardinality(cp))).setdefault('label',group)
        else:raise ValueError('Unresolved UI ID: '+id)
        if (repeat=='+')!=(card['max']=='unbounded' or card['max']>1):raise ValueError('Inconsistent repeatability: '+id)
    if assigned!=set(by_id):raise ValueError('Missing UI references: '+str(set(by_id)-assigned))
    for f in fields:
        for path,modes in block_modes.items():
            if f['path'].startswith(path+'/') and not set(f['modes']).issubset(modes):raise ValueError('Incompatible parent/child modes: '+f['id'])
        if f['requirement'].startswith('Mandatory'):
            parent=f['path'].rsplit('/',1)[0]
            peers=[g for g in fields if g['path'].startswith(parent+'/')]
            required_modes={'simple','comprehensive'} if f['id']=='STD01' else set(m for g in peers for m in g['modes'])
            if not required_modes.issubset(f['modes']):raise ValueError('Required field inaccessible: '+f['id'])
    # Resolve every implicit container, with cardinalities verified against the XSD.
    for f in fields:
        parts=f['path'].split('/')
        stop=len(parts) if f['attribute'] else len(parts)-1
        for i in range(3,stop+1):
            path='/'.join(parts[:i]);containers.setdefault(path,dict(cardinality=cardinality(path)))
    section_labels={'citation':'Study citation','stdyInfo':'Study information','method':'Methodology','dataAccs':'Data access and use','othrStdyMat':'Other study-related materials','notes':'Study notes'}
    for name,label in section_labels.items():
        path=BASE+'/'+name
        if path in containers:containers[path]['label']=label
    for path,c in containers.items():
        c.setdefault('label',{'stdyDscr':'Study description','dataColl':'Data collection methodology','citation':'Publication citation','titlStmt':'Publication identification','distStmt':'Publication distribution','relPubl':'Publication','useStmt':'Terms of use','sumDscr':'Summary description','subject':'Subject','serStmt':'Series information'}.get(path.split('/')[-1],path.split('/')[-1]))
        if path in block_modes:c['modes']=block_modes[path]
    return dict(version='2.6',basePath=BASE,sourceFiles=['profiles/ddi-profile.md','profiles/ui-specification.md'],fields=fields,containers=containers,sections=section_labels)

def write_outputs():
    p=compile_profile();content=json.dumps(p,indent=2,ensure_ascii=False)+'\n'
    (ROOT/'assets/study-application-profile.json').write_text(content)
    target=ROOT/'assets/study-application-profile.js';target.write_text('/* Generated from profiles/*.md. */\nwindow.DdiStudyApplicationProfile = '+content.rstrip()+';\n')
    index=ROOT/'index.html';digest=hashlib.sha256(target.read_bytes()).hexdigest()[:10]
    index.write_text(re.sub(r'study-application-profile\.js(?:\?v=[^"\s]+)?(?=")','study-application-profile.js?v='+digest,index.read_text()))
    print('Generated',len([f for f in p['fields'] if f['id'].startswith('STD')]),'Study fields and',len([f for f in p['fields'] if f['id'].startswith('LEGACY')]),'preserved Simple-only fields.')
if __name__ == '__main__':
    import runpy
    runpy.run_path(str(ROOT / 'scripts/generate-profiles.py'), run_name='__main__')
