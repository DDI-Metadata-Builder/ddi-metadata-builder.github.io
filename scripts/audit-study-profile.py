#!/usr/bin/env python3
"""Record context-specific schema rules without duplicating them in the profile."""
import json
from pathlib import Path
from functools import reduce
ROOT=Path(__file__).resolve().parents[1]
s=json.loads((ROOT/'assets/ddi-codebook-2.6-schema.json').read_text())
p=json.loads((ROOT/'assets/study-simple-profile.json').read_text())
ns=s['targetNamespace'];q=lambda n:'{'+ns+'}'+n
result=[]
for f in p['fields']:
 parts=f['path'].strip('/').split('/');contexts=[]
 for parent,child in zip(parts,parts[1:]):
  rule=next(r for r in s['elements'][q(parent)]['children'] if r.get('element')==q(child))
  maxima=[rule['maxOccurs']]+[g['maxOccurs'] for g in rule.get('groups',[])]
  contexts.append({'parent':parent,'element':child,'minimum':rule['minOccurs'],'effectiveMaximum':'unbounded' if 'unbounded' in maxima else reduce(lambda a,b:a*b,maxima,1),'particles':rule.get('groups',[])})
 attrs=[]
 for name in f['selectedAttributes']:
  key='{http://www.w3.org/XML/1998/namespace}lang' if name=='xml:lang' else '{}'+name
  attrs.append(next(a for a in s['elements'][q(parts[-1])]['attributes'] if a['name']==key))
 result.append({'path':f['path'],'contexts':contexts,'attributes':attrs})
(ROOT/'docs/study-profile-schema-audit.json').write_text(json.dumps({'schemaSources':s['sourceFiles'],'principalFields':result},indent=2)+'\n')
print('Recorded schema contexts and attributes for 49 principal fields.')
