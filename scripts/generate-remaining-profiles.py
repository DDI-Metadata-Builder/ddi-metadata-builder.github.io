#!/usr/bin/env python3
"""Compile the last three modules from the metadata and eight-column UI tables."""
import hashlib
import json
import re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
import sys
sys.path.insert(0, str(ROOT / 'scripts'))
from profile_parser import markdown_tables

def rows(text):
    return [list(row.values()) for row in markdown_tables(text)]


def compile_profiles(metadata=None, ui=None):
    metadata = metadata or (ROOT/'profiles/ddi-profile.md').read_text()
    ui = ui or (ROOT/'profiles/ui-specification.md').read_text()
    schema = json.loads((ROOT/'assets/ddi-codebook-2.6-schema.json').read_text())
    ns = '{'+schema['targetNamespace']+'}'
    result = {}
    for key, prefix, base, number, simple in [('file','FILE','/codeBook/fileDscr',3,{'FILE01','FILE02','FILE03','FILE04'}),('data','VAR','/codeBook/dataDscr',4,{'VAR03','VAR06','VAR07','VAR08','VAR09','VAR10','VAR11'}),('material','MAT','/codeBook',5,set())]:
        section = ui.split('### 1.'+str(number)+' ',1)[1].split('\n### ',1)[0].split('\n## 2.',1)[0]
        fields = {}
        for row in rows(metadata):
            if not re.fullmatch(prefix+r'B?\d+',row[0]): continue
            ident = row[0]
            if ident in fields: raise ValueError('Duplicate metadata ID: '+ident)
            if len(row)==4:
                ident,path,occurs,attrs=row; label=path.split('/')[-1]; requirement='Structural'
            else: ident,label,path,attrs,requirement,occurs=row
            path = path if path.startswith('/') else base+'/'+path
            attribute = path.split('/@')[-1] if '/@' in path else None
            if attribute: path=path.rsplit('/@',1)[0]
            parts=path.strip('/').split('/')
            for parent,child in zip(parts,parts[1:]):
                rule=next((r for r in schema['elements'][ns+parent]['children'] if r.get('element')==ns+child),None)
                if rule is None: raise ValueError('Invalid nesting: '+path)
            lo,hi=occurs.split('..'); card={'min':int(lo),'max':'unbounded' if hi=='n' else int(hi)}
            if not attribute:
                maximum=rule['maxOccurs']
                for g in rule.get('groups',[]): maximum='unbounded' if 'unbounded' in (maximum,g['maxOccurs']) else maximum*g['maxOccurs']
                if card != {'min':rule['minOccurs'],'max':maximum}: raise ValueError('Cardinality conflict: '+ident)
            attributes=[] if attrs=='—' else [a.strip().removeprefix('@') for a in attrs.split(',')]
            definition=schema['elements'].get(ns+parts[-1], {'attributes': []})
            for a in attributes+([attribute] if attribute else []):
                expanded='{http://www.w3.org/XML/1998/namespace}lang' if a=='xml:lang' else '{}'+a
                if not any(r['name']==expanded for r in definition['attributes']): raise ValueError('Unsupported attribute: '+ident+' '+a)
            fields[ident]=dict(id=ident,label=label,path=path,attribute=attribute,attributes=attributes,requirement=requirement,cardinality=card,modes=['simple','comprehensive'] if ident in simple else ['comprehensive'])
        groups=[]; seen={}; current=None; explicit_modes={}; nested_ids=set()
        for row in rows(section):
            if len(row)!=9 or not row[2].startswith(prefix): continue
            title,container,ident,label,component,repeat,repeat_display,mode,description=row
            if ident not in fields: raise ValueError('Unresolved UI ID: '+ident)
            f=fields[ident]
            if container and container not in f['path'].split('/')[-2:]: raise ValueError('UI nesting conflict: '+ident)
            if mode and ident in explicit_modes and explicit_modes[ident]!=mode: raise ValueError('Incompatible parent/child modes: '+ident)
            if mode: explicit_modes[ident]=mode
            if component=='Nested block': nested_ids.add(ident)
            if ident in seen and not (seen[ident]=='Nested block' and component=='Attribute group'): raise ValueError('Duplicate UI ID: '+ident)
            seen[ident]=component
            if mode not in ('','Both','Simple','Comprehensive'): raise ValueError('Invalid mode: '+ident)
            if mode: f['modes']=['simple','comprehensive'] if mode=='Both' else [mode.lower()]
            if title:
                current=dict(label=title,description=description,rows=[]); groups.append(current)
            if current is None: raise ValueError('Missing subsection: '+ident)
            maxval=f['cardinality']['max']
            if not (component=='Attribute group' and ident in ('VAR03','MAT01')) and ident!='FILEB02' and (repeat=='+') != (maxval=='unbounded' or maxval>1): raise ValueError('Repeatability conflict: '+ident)
            current['rows'].append(dict(id=ident,label=label.lstrip('↳ '),component=component,repeat=repeat=='+'))
        if set(fields)!=set(seen): raise ValueError('Missing UI fields: '+str(set(fields)-set(seen)))
        for ident, mode in explicit_modes.items():
            if ident not in nested_ids: continue
            parent=fields[ident]
            for child in fields.values():
                if child['path'].startswith(parent['path']+'/') and not set(child['modes']).issubset(parent['modes']):
                    raise ValueError('Incompatible parent/child modes: '+ident+' / '+child['id'])
        headings={m.group(1).strip():m.group(2).strip() for m in re.finditer(r'#### [\d.]+ ([^\n]+)\n+\*\*Description:\*\* ([^\n]+)',section)}
        description=re.search(r'\*\*Description:\*\* (.+)',section).group(1)
        result[key]=dict(version='2.6',key=key,basePath=base,description=description,headings=headings,fields=list(fields.values()),groups=groups)
    return result

def write_outputs():
    content=json.dumps(compile_profiles(),ensure_ascii=False,indent=2)+'\n'
    (ROOT/'assets/remaining-profiles.json').write_text(content)
    (ROOT/'assets/remaining-profiles.js').write_text('/* Generated from profiles/*.md. */\nwindow.DdiRemainingProfiles = '+content.rstrip()+';\n')
    index=ROOT/'index.html'
    digest=hashlib.sha256((ROOT/'assets/remaining-profiles.js').read_bytes()).hexdigest()[:10]
    index.write_text(re.sub(r'remaining-profiles\.js(?:\?v=[^"\s]+)?(?=")','remaining-profiles.js?v='+digest,index.read_text()))
    print('Generated file, data and material profiles (34 metadata fields and 3 containers).')
if __name__ == '__main__':
    import runpy
    runpy.run_path(str(ROOT / 'scripts/generate-profiles.py'), run_name='__main__')
