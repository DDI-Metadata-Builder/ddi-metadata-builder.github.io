#!/usr/bin/env python3
"""Compile docDscr metadata and UI tables, verifying all constraints against local XSD metadata."""
import hashlib
import re
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
import sys
sys.path.insert(0, str(ROOT / 'scripts'))
from profile_parser import markdown_tables
XML = '{http://www.w3.org/XML/1998/namespace}'


def table_rows(text):
    return [list(row.values()) for row in markdown_tables(text)]


def compile_profile(metadata=None, ui=None):
    metadata = metadata if metadata is not None else (ROOT / 'profiles/ddi-profile.md').read_text()
    ui = ui if ui is not None else (ROOT / 'profiles/ui-specification.md').read_text()
    schema = json.loads((ROOT / 'assets/ddi-codebook-2.6-schema.json').read_text())
    ns = '{' + schema['targetNamespace'] + '}'
    fields = []
    ids = set()
    # Detect duplicate stable IDs across both authoritative files separately.
    for source, column in [(metadata, 0), (ui, 2)]:
        seen = set()
        for row in table_rows(source):
            if len(row) <= column or not row[column].startswith(('DOC', 'STD')):
                continue
            key = row[column]
            if key in seen:
                raise ValueError('Duplicate ID: ' + key)
            seen.add(key)
    def rule_at(path):
        parts = path.strip('/').split('/')
        rule = None
        for parent, child in zip(parts, parts[1:]):
            rule = next((r for r in schema['elements'][ns + parent]['children'] if r.get('element') == ns + child), None)
            if rule is None:
                raise ValueError('Invalid XSD nesting: ' + path)
        return rule
    def cardinality(path, proposed):
        rule = rule_at(path)
        lo, hi = proposed.split('..')
        expected = 'unbounded' if hi == 'n' else int(hi)
        maximum = rule['maxOccurs']
        for group in rule.get('groups', []):
            maximum = 'unbounded' if maximum == 'unbounded' or group['maxOccurs'] == 'unbounded' else maximum * group['maxOccurs']
        if int(lo) != rule['minOccurs'] or expected != maximum:
            raise ValueError('Profile/XSD cardinality conflict: ' + path)
        return {'min': int(lo), 'max': expected}
    for row in table_rows(metadata):
        if not row[0].startswith('DOC'):
            continue
        key, label, relative, attrs, requirement, occurs = row
        path = '/codeBook/docDscr/citation/' + relative
        selected = [] if attrs == '—' else [a.strip().removeprefix('@') for a in attrs.split(',')]
        definition = schema['elements'][ns + relative.split('/')[-1]]
        for attribute in selected:
            expanded = XML + 'lang' if attribute == 'xml:lang' else '{}' + attribute
            if not any(a['name'] == expanded for a in definition['attributes']):
                raise ValueError('Unsupported XSD attribute: ' + path + '/@' + attribute)
        fields.append(dict(id=key, label=label, path=path, attributes=selected, requirement=requirement,
                           cardinality=cardinality(path, occurs)))
        ids.add(key)
    by_id = {f['id']: f for f in fields}
    groups = []
    assigned = set()
    current = None
    default_simple = {'DOC01', 'DOC03', 'DOC09'}  # Preserve existing modes when the specification is blank.
    doc_ui = ui.split('### 1.1 Document Description', 1)[1].split('### 1.2 ', 1)[0]
    for row in table_rows(doc_ui):
        if len(row) != 9 or not re.fullmatch(r'DOC\d+', row[2]):
            continue
        section, container, key, label, component, repeat, repeat_display, mode, description = row
        if key not in by_id:
            raise ValueError('Unresolved UI ID: ' + key)
        if section:
            current = {'label': section, 'container': container, 'fields': []}
            groups.append(current)
        if current is None:
            raise ValueError('Field has no UI group: ' + key)
        field = by_id[key]
        if current['container'] and field['path'].split('/')[-2] != current['container']:
            raise ValueError('UI/profile nesting conflict: ' + key)
        if (repeat == '+') != (field['cardinality']['max'] == 'unbounded' or field['cardinality']['max'] > 1):
            raise ValueError('Inconsistent repeatability: ' + key)
        if mode not in ('', 'Both', 'Simple', 'Comprehensive'):
            raise ValueError('Invalid mode: ' + key)
        field['modes'] = ['simple', 'comprehensive'] if mode == 'Both' or (not mode and key in default_simple) else [mode.lower() if mode else 'comprehensive']
        if field['requirement'] == 'Mandatory' and field['modes'] != ['simple', 'comprehensive']:
            raise ValueError('Required field inaccessible in a mode: ' + key)
        field['component'] = component
        field['label'] = label
        field['repeatDisplay'] = repeat_display
        current['fields'].append(key)
        assigned.add(key)
    if ids != assigned:
        raise ValueError('Missing UI references: ' + ', '.join(ids - assigned))
    constraints = {}
    container_text = metadata.split('### 1.1 Container constraints', 1)[1].split('## 2.', 1)[0]
    for row in table_rows(container_text):
        if len(row) == 3 and row[1].startswith(('0..', '1..')):
            relative = row[0]
            path = '/codeBook/' + relative if relative.startswith('docDscr') else '/codeBook/docDscr/' + relative
            constraints[path] = {**cardinality(path, row[1]), 'attributes': [] if row[2]=='—' else [a.strip().removeprefix('@') for a in row[2].split(',')]}
            for attribute in constraints[path]['attributes']:
                expanded=XML+'lang' if attribute=='xml:lang' else '{}'+attribute
                if not any(a['name']==expanded for a in schema['elements'][ns+path.split('/')[-1]]['attributes']):raise ValueError('Unsupported XSD attribute: '+path+'/@'+attribute)
    return dict(version='2.6', sourceFiles=['profiles/ddi-profile.md', 'profiles/ui-specification.md'],
                fields=fields, groups=groups, containers=constraints)


def write_outputs():
    profile = compile_profile()
    content = json.dumps(profile, indent=2, ensure_ascii=False) + '\n'
    (ROOT / 'assets/document-profile.json').write_text(content)
    (ROOT / 'assets/document-profile.js').write_text('/* Generated by scripts/generate-document-profile.py. */\nwindow.DdiDocumentProfile = ' + content.rstrip() + ';\n')
    # Refresh the browser cache key when the authoritative configuration changes.
    index = ROOT / 'index.html'
    digest = hashlib.sha256((ROOT / 'assets/document-profile.js').read_bytes()).hexdigest()[:10]
    index.write_text(re.sub(r'document-profile\.js(?:\?v=[^"\s]+)?(?=")', 'document-profile.js?v=' + digest, index.read_text()))
    print('Verified and generated', len(profile['fields']), 'document fields from the profile and UI specification.')


if __name__ == '__main__':
    import runpy
    runpy.run_path(str(ROOT / 'scripts/generate-profiles.py'), run_name='__main__')
