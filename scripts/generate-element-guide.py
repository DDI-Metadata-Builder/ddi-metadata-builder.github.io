#!/usr/bin/env python3
"""Build beginner-facing explanations and path-matched excerpts from local examples."""
import json
import re
import xml.etree.ElementTree as ET
from html import escape
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
EXAMPLES=[('icpsr','ICPSR','icpsr.xml'),('dataverse','Dataverse','dataverse_example.xml'),('ipums','IPUMS','ipums_sample.xml'),('pef','PEF','Portail E\u0301pide\u0301miologie-France.xml'),('gesis','GESIS','gesis-za10100.xml')]
ILLUSTRATIONS={
 'STD16':'<serStmt URI="https://example.org/series"/>',
 'STD35':'<typeOfAccess>Public use</typeOfAccess>',
 'STD45':'<license type="data" scope="study" URI="https://example.org/license">Reuse terms</license>',
 'STD39':'<titl>Findings from the survey</titl>',
 'STD40':'<IDNo agency="DOI">10.1234/example</IDNo>',
 'STD41':'<biblCit>Author. Findings from the survey. 2024.</biblCit>',
 'STD42':'<distDate date="2024-01-01">2024</distDate>',
 'STD43':'<holdings URI="https://example.org/publication"/>',
 'FILE07':'<fileTxt mimeType="text/csv"/>',
 'FILE08':'<dataFingerprint type="data"><digitalFingerprintValue>example-value</digitalFingerprintValue></dataFingerprint>',
 'FILE09':'<digitalFingerprintValue>example-value</digitalFingerprintValue>',
 'FILE10':'<algorithmSpecification>Example algorithm</algorithmSpecification>',
 'FILE11':'<algorithmVersion>1.0</algorithmVersion>',
 'VAR01':'<varGrp name="demographics"/>',
 'VAR02':'<labl>Demographic variables</labl>',
 'VAR14':'<qstn><qstnLit>How old are you?</qstnLit></qstn>',
 'VAR15':'<qstnLit>How old are you?</qstnLit>',
 'VAR16':'<ExtLink URI="https://example.org/variable"/>',
 'MAT02':'<typeOfOtherMaterial>User guide</typeOfOtherMaterial>',
 'MAT04':'<txt>Instructions for using the dataset.</txt>',
}

def local(name):
    return name.rsplit('}',1)[-1] if isinstance(name,str) else ''

def excerpt(node,field):
    """Use actual values, shortening text and omitting child markup where needed."""
    selected=set(field['attributes'])|({field['attribute']} if field['attribute'] else set())
    attrs=[];shortened=False
    for key,value in node.attrib.items():
        name='xml:lang' if key=='{http://www.w3.org/XML/1998/namespace}lang' else local(key)
        if name not in selected:continue
        value=' '.join(value.split())
        if len(value)>120:value=value[:117]+'…';shortened=True
        attrs.append(' '+name+'="'+escape(value,quote=True)+'"')
    text=' '.join((node.text or '').split())
    if len(text)>160:text=text[:157]+'…';shortened=True
    if len(node):shortened=True
    content=escape(text)+((' …' if text else '…') if len(node) else '')
    tag=local(node.tag)
    return '<'+tag+''.join(attrs)+('>'+content+'</'+tag+'>' if content else '/>'),shortened

def compile_guide(config):
    descriptions=json.loads((ROOT/'profiles/element-guide.json').read_text())
    fields={key:value for key,value in config['definitions'].items() if re.fullmatch(r'(DOC|STD|FILE|VAR|MAT)\d+',key)}
    if set(fields)!=set(descriptions):raise ValueError('Element guide IDs differ from profile: '+str(sorted(set(fields)^set(descriptions))))
    roots=[(key,title,name,ET.parse(ROOT/'examples'/name).getroot()) for key,title,name in EXAMPLES]
    guide={}
    for ident,field in fields.items():
        matches=[]
        for key,title,name,root in roots:
            nodes=[root]
            namespace=root.tag.split('}',1)[0]+'}' if root.tag.startswith('{') else ''
            for part in field['path'].split('/')[2:]:nodes=[child for node in nodes for child in node if child.tag==namespace+part]
            if field['attribute']:nodes=[node for node in nodes if node.get(field['attribute'],'').strip()]
            else:nodes=[node for node in nodes if (node.text or '').strip() or any(value.strip() for value in node.attrib.values()) or len(node)]
            if nodes:
                snippet,shortened=excerpt(nodes[0],field)
                namespace_version=re.match(r'^\{ddi:codebook:(\d+)_(\d+)\}',root.tag)
                version=root.get('version') or ('.'.join(namespace_version.groups()) if namespace_version else 'unspecified')
                matches.append({'key':key,'title':title,'file':'examples/'+name,'version':version,'snippet':snippet,'shortened':shortened})
        if not matches and ident not in ILLUSTRATIONS:raise ValueError('Missing example or illustration: '+ident)
        guide[ident]={**descriptions[ident],'observed':matches,'illustration':None if matches else ILLUSTRATIONS[ident]}
    return guide
