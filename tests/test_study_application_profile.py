import importlib.util
import json
from pathlib import Path
import unittest
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('study_application_profile',ROOT/'scripts/generate-study-application-profile.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)

class StudyApplicationProfileTests(unittest.TestCase):
    def test_browser_generated_fixtures_against_complete_local_xsd(self):
        from lxml import etree
        schema=etree.XMLSchema(etree.parse(str(ROOT/'ddi-c_2-6_2026-04-15/schemas/codebook.xsd')))
        fixtures=json.loads((ROOT/'tests/fixtures/study-application-generated.json').read_text())
        self.assertEqual(fixtures['summary']['failed'],0)
        for name,xml in fixtures.items():
            if name!='summary':
                with self.subTest(fixture=name):schema.assertValid(etree.fromstring(xml.encode()))
    def test_generated_configuration_matches_sources(self):
        p=module.compile_profile()
        self.assertEqual(p,json.loads((ROOT/'assets/study-application-profile.json').read_text()))
        self.assertEqual(len([f for f in p['fields'] if f['id'].startswith('STD')]),45)
        self.assertEqual(len([f for f in p['fields'] if 'simple' in f['modes']]),6)
    def test_license_matches_profile_and_schema(self):
        f=next(f for f in module.compile_profile()['fields'] if f['id']=='STD45')
        self.assertEqual(f['path'],'/codeBook/stdyDscr/dataAccs/license')
        self.assertEqual(f['attributes'],['URI','type','scope','xml:lang'])
        self.assertEqual(f['cardinality'],{'min':0,'max':'unbounded'})
        self.assertEqual(f['modes'],['comprehensive'])
    def test_creator_uses_supported_ddi26_attributes(self):
        f=next(f for f in module.compile_profile()['fields'] if f['id']=='STD04')
        self.assertEqual(f['attributes'],['affiliation','agentIdentifier','typeOfAgentIdentifier','xml:lang'])
    def test_attribute_fields_and_mixed_content_repeatability(self):
        p=module.compile_profile();f={f['id']:f for f in p['fields']}
        self.assertEqual(f['STD16']['attribute'],'URI')
        for id in ['STD24','STD27','STD29','STD32','STD34']:self.assertEqual(f[id]['cardinality']['max'],'unbounded')
    def test_invalid_profiles_are_rejected(self):
        text=(ROOT/'profiles/ddi-profile.md').read_text()
        for old,new,message in [('STD02','STD01','Duplicate ID'),('@agentIdentifier','@personalID','Unsupported XSD attribute'),('`citation/titlStmt/parTitl`','`citation/titlStmt/invalid`','Invalid XSD nesting')]:
            with self.subTest(old=old),self.assertRaisesRegex(ValueError,message):module.compile_profile(metadata=text.replace(old,new,1))
    def test_invalid_ui_references_repeatability_modes_are_rejected(self):
        text=(ROOT/'profiles/ui-specification.md').read_text()
        for old,new,message in [('STD02','STD99','Unresolved UI ID'),('STD02 | Parallel title | Field group | +','STD02 | Parallel title | Field group | —','Inconsistent repeatability'),('STD01 | Study title | Field group | — | Single | Both |','STD01 | Study title | Field group | — | Single | Comprehensive |','Required field inaccessible'),('STDB07 | Series information | Nested block | + | only as block repeatable | Comprehensive |','STDB07 | Series information | Nested block | + | only as block repeatable | Simple |','Incompatible parent/child modes')]:
            with self.subTest(old=old),self.assertRaisesRegex(ValueError,message):module.compile_profile(ui=text.replace(old,new,1))
