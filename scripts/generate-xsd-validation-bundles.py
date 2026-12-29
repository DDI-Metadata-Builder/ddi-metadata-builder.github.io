#!/usr/bin/env python3
"""Bundle local DDI XSD and entity files for browser-side xmllint validation."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BUNDLES = [
    ('ddi_2_5_1', 'DdiXsd25Files', 'schema-25-files.js'),
    ('ddi-c_2-6_2026-04-15', 'DdiXsdPrototypeFiles', 'schema-files.js'),
]
parser = argparse.ArgumentParser()
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
for folder, variable, target in BUNDLES:
    root = ROOT / folder
    files = sorted((root / 'schemas').rglob('*.xsd')) + sorted((root / 'schemas').rglob('*.ent'))
    entries = [{'fileName': p.relative_to(root).as_posix(), 'contents': p.read_text(encoding='utf-8-sig')} for p in files]
    content = 'window.' + variable + ' = ' + json.dumps(entries, ensure_ascii=True) + ';\n'
    output = ROOT / 'prototype' / 'xsd-validation' / target
    if args.check:
        if not output.exists() or output.read_text(encoding='utf-8') != content:
            raise SystemExit(f'Stale XSD bundle: {output}')
    else:
        output.write_text(content, encoding='utf-8')
