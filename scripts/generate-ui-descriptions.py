#!/usr/bin/env python3
"""Extract heading descriptions without changing metadata fields or mode assignments."""
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]

def compile_descriptions(profiles=None):
    text = (ROOT / 'profiles/ui-specification.md').read_text()
    result = {}
    for number, name, filename in [('1.1', 'docDscr', 'document-profile'), ('1.2', 'stdyDscr', 'study-application-profile')]:
        section = text.split('### ' + number + ' ', 1)[1].split('\n### ', 1)[0]
        profile = profiles[filename] if profiles is not None else json.loads((ROOT / ('assets/' + filename + '.json')).read_text())
        descriptions = {'/codeBook/' + name: re.search(r'\*\*Description:\*\* (.+)', section)[1]}
        headers = []
        for line in section.splitlines():
            if not line.startswith('|'):
                continue
            cells = [cell.strip().strip('`') for cell in line.strip('|').split('|')]
            if cells[0] == 'Subsection':
                headers = cells
                continue
            row = dict(zip(headers, cells))
            if not row.get('Description') or not row.get('Subsection') or row['Subsection'].startswith('---'):
                continue
            label, field_id = row['Subsection'], row['Element ID']
            if name == 'docDscr':
                key = label
            else:
                key = next((path for path, config in profile['containers'].items()
                            if config.get('id') == field_id or config.get('label') == label), None)
                if key is None:
                    key = next((field['path'] for field in profile['fields'] if field['id'] == field_id), None)
                if key is None:
                    raise ValueError('No existing heading for ' + field_id)
            descriptions[key] = row['Description']
        result[name] = descriptions
    study = text.split('### 1.2 Study Description', 1)[1].split('### 1.3 ', 1)[0]
    result['studyRepeatDisplay'] = {}
    for line in study.splitlines():
        if not line.startswith('|'):
            continue
        cells = [cell.strip().strip('`') for cell in line.strip('|').split('|')]
        if len(cells) >= 7 and re.fullmatch(r'STDB?\d+', cells[2]):
            result['studyRepeatDisplay'][cells[2]] = cells[6]
    for number, name in [('1.3', 'file'), ('1.4', 'data'), ('1.5', 'material')]:
        section = text.split('### ' + number + ' ', 1)[1].split('\n### ', 1)[0].split('\n## ', 1)[0]
        module = {
            'title': section.split(' (`', 1)[0].strip(),
            'description': re.search(r'\*\*Description:\*\* (.+)', section)[1],
            'headings': dict(re.findall(r'#### [\d.]+ ([^\n]+)\n+\*\*Description:\*\* ([^\n]+)', section)),
            'groups': {},
            'labels': {},
            'repeatDisplay': {}
        }
        headers = []
        for line in section.splitlines():
            if not line.startswith('|'):
                continue
            cells = [cell.strip().strip('`') for cell in line.strip('|').split('|')]
            if cells[0] == 'Subsection':
                headers = cells
                continue
            row = dict(zip(headers, cells))
            if row.get('Element ID', '').startswith(('FILE', 'VAR', 'MAT')) :
                module['groups'][row['Element ID'] + ':' + row['Component']] = row.get('Description', '')
                module['repeatDisplay'][row['Element ID'] + ':' + row['Component']] = row.get('Repeat display', '')
                if row.get('Subsection'):
                    module['labels'][row['Element ID'] + ':' + row['Component']] = row['Subsection']
        result[name] = module
    return result

if __name__ == '__main__':
    import runpy
    runpy.run_path(str(ROOT / 'scripts/generate-profiles.py'), run_name='__main__')
