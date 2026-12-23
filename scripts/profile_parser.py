"""Shared, read-only parser and validation for the five application profiles."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASES = {'DOC':'/codeBook/docDscr/citation','STD':'/codeBook/stdyDscr',
         'FILE':'/codeBook/fileDscr','VAR':'/codeBook/dataDscr','MAT':'/codeBook'}
UI_HEADERS = ('Subsection','DDI container','Element ID','UI block / field','Component',
              'Repeatable','Repeat display','Mode','Description')
ID = re.compile(r'(DOC|STD|FILE|VAR|MAT)(B?\d+)')
XML_LANG = '{http://www.w3.org/XML/1998/namespace}lang'


def markdown_tables(text):
    """Yield named rows, rejecting malformed tables instead of silently skipping them."""
    lines = text.splitlines()
    i = 0
    while i + 1 < len(lines):
        if not lines[i].lstrip().startswith('|') or not re.match(r'^\s*\|\s*:?-+', lines[i+1]):
            i += 1
            continue
        cells = lambda line: [c.strip().replace('`', '') for c in line.strip().strip('|').split('|')]
        headers = cells(lines[i]); i += 2
        while i < len(lines) and lines[i].lstrip().startswith('|'):
            row = cells(lines[i]); i += 1
            if len(row) != len(headers):
                raise ValueError(f'Table row has {len(row)} cells; expected {len(headers)}: {row}')
            yield dict(zip(headers, row))


def compile_profiles(metadata=None, ui=None, schema=None):
    metadata = metadata if metadata is not None else (ROOT/'profiles/ddi-profile.md').read_text()
    ui = ui if ui is not None else (ROOT/'profiles/ui-specification.md').read_text()
    schema = schema or json.loads((ROOT/'assets/ddi-codebook-2.6-schema.json').read_text())
    ns = '{'+schema['targetNamespace']+'}'
    elements = schema['elements']; definitions = {}
    for row in markdown_tables(metadata):
        ident = row.get('ID') or row.get('Container ID')
        if not ident or not ID.fullmatch(ident): continue
        if ident in definitions: raise ValueError('Duplicate metadata ID: '+ident)
        prefix = ID.fullmatch(ident).group(1)
        path = row.get('DDI XPath (relative)') or row.get('DDI XPath')
        if not path: raise ValueError('Missing metadata path: '+ident)
        path = path if path.startswith('/') else BASES[prefix]+'/'+path
        attribute = None
        if '/@' in path: path,attribute=path.rsplit('/@',1)
        pieces = path.strip('/').split('/'); rule = None
        for parent, child in zip(pieces,pieces[1:]):
            if ns+parent not in elements: raise ValueError('Unknown schema element: '+parent)
            rule=next((x for x in elements[ns+parent].get('children',[]) if x.get('element')==ns+child),None)
            if not rule: raise ValueError('Invalid XSD nesting: '+path)
        selected = [x.strip().removeprefix('@') for x in row.get('Attributes','—').split(',') if x.strip() not in ('','—')]
        for name in selected+([attribute] if attribute else []):
            expanded=XML_LANG if name=='xml:lang' else '{}'+name
            if not any(a['name']==expanded for a in elements[ns+pieces[-1]].get('attributes',[])):
                raise ValueError('Unsupported XSD attribute: '+ident+' @'+name)
        occurrence=row.get('Cardinality') or row.get('Cardinality (draft)') or row.get('XSD cardinality')
        match=re.fullmatch(r'(\d+)\.\.(\d+|n)',occurrence or '')
        if not match: raise ValueError('Invalid cardinality: '+ident)
        low=int(match[1]); high='unbounded' if match[2]=='n' else int(match[2])
        if attribute:
            if (low,high)!=(0,1): raise ValueError('Invalid attribute cardinality: '+ident)
        else:
            maximum=rule['maxOccurs']
            for group in rule.get('groups',[]): maximum='unbounded' if 'unbounded' in (maximum,group['maxOccurs']) else maximum*group['maxOccurs']
            if (low,high)!=(rule['minOccurs'],maximum): raise ValueError('Cardinality conflict: '+ident)
        requirement=row.get('Requirement','Structural')
        if requirement not in ('Mandatory','Recommended','Optional','Structural') and not requirement.startswith('Mandatory if '): raise ValueError('Invalid requirement: '+ident)
        definitions[ident]={'id':ident,'label':row.get('Element',pieces[-1]),'path':path,'attribute':attribute,'attributes':selected,'requirement':requirement,'cardinality':{'min':low,'max':high}}
    ui_rows=[]; seen={}; current=''
    components={'Text input','Number input','Textarea','Field group','Textarea group','Date input group','URL input','Concept','Nested block','Nested group','Attribute group'}
    displays={'Single','Inline','On demand','Tabs','hide','only as block repeatable','-',''}
    for row in markdown_tables(ui):
        if 'Element ID' not in row: continue
        if tuple(row)!=UI_HEADERS: raise ValueError('Invalid UI table headers: '+str(tuple(row)))
        ident=row['Element ID']
        if not ID.fullmatch(ident): raise ValueError('Invalid UI ID: '+ident)
        if ident not in definitions: raise ValueError('Unresolved UI ID: '+ident)
        component=row['Component']; mode=row['Mode']; repeat=row['Repeatable']; display=row['Repeat display']
        if component not in components: raise ValueError('Invalid component: '+ident)
        if mode not in ('','Both','Simple','Comprehensive'): raise ValueError('Invalid mode: '+ident)
        if repeat not in ('+','—') or display not in displays: raise ValueError('Invalid repeat display: '+ident)
        if ident in seen and not (seen[ident]=='Nested block' and component=='Attribute group' and ident in ('VAR03','MAT01')):
            raise ValueError('Duplicate UI ID: '+ident)
        if ident in seen and any(r['id']==ident and r['mode']!=(mode or None) for r in ui_rows):
            raise ValueError('Incompatible parent/child modes: '+ident)
        seen[ident]=component
        rule=definitions[ident]; maxvalue=rule['cardinality']['max']
        if not (component=='Attribute group' and ident in ('VAR03','MAT01')) and (repeat=='+') != (maxvalue=='unbounded' or maxvalue>1):
            raise ValueError('Inconsistent repeatability: '+ident)
        if repeat=='—' and display not in ('Single','hide','-',''): raise ValueError('Invalid nonrepeatable display: '+ident)
        container=row['DDI container']
        if container and container!='stdyDscr':
            target=rule['path'].split('/')
            if not all(part in target for part in container.split('/')):
                raise ValueError('UI nesting conflict: '+ident)
        if ident in ('DOC01','STD01') and mode in ('Simple','Comprehensive'):
            raise ValueError('Required field inaccessible in a mode: '+ident)
        if row['Subsection']: current=row['Subsection']
        elif not current: raise ValueError('Missing subsection: '+ident)
        ui_rows.append({'id':ident,'subsection':current,'container':row['DDI container'],'label':row['UI block / field'],
                        'component':component,'repeatable':repeat=='+','repeatDisplay':display,
                        'mode':mode or None,'description':row['Description'] or None})
    for parent in ui_rows:
        if parent['component'] != 'Nested block' or not parent['mode']:
            continue
        parent_path=definitions[parent['id']]['path']
        allowed={'Simple','Comprehensive'} if parent['mode']=='Both' else {parent['mode']}
        for child in ui_rows:
            child_path=definitions[child['id']]['path']
            if child_path.startswith(parent_path+'/') and child['mode']:
                child_modes={'Simple','Comprehensive'} if child['mode']=='Both' else {child['mode']}
                if not child_modes.issubset(allowed): raise ValueError('Incompatible parent/child modes: '+parent['id']+' / '+child['id'])
    missing={ident for ident,definition in definitions.items() if definition['requirement']!='Structural'}-set(seen)
    if missing: raise ValueError('Missing UI references: '+', '.join(sorted(missing)))
    return {'version':'2.6','sourceFiles':['profiles/ddi-profile.md','profiles/ui-specification.md'],
            'definitions':definitions,'ui':ui_rows}
