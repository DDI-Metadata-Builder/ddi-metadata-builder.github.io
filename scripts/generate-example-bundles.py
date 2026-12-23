#!/usr/bin/env python3
"""Bundle example XML for use when the application is opened as a local file."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
examples = {
    'icpsr': 'icpsr.xml',
    'dataverse': 'dataverse_example.xml',
    'ipums': 'ipums_sample.xml',
    'pef': 'Portail E\u0301pide\u0301miologie-France.xml',
    'gesis': 'gesis-za10100.xml',
}
for key, name in examples.items():
    xml = (ROOT / 'examples' / name).read_text(encoding='utf-8-sig')
    bundle = '/* Generated from examples/' + name + '. */\n'
    bundle += '(window.DdiExampleXml ||= {})[' + json.dumps(key) + '] = ' + json.dumps(xml, ensure_ascii=True) + ';\n'
    (ROOT / 'assets' / ('example-' + key + '.js')).write_text(bundle)
