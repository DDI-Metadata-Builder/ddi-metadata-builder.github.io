import importlib.util
import json
from pathlib import Path
import unittest
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('remaining',ROOT/'scripts/generate-remaining-profiles.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)

class RemainingProfileTests(unittest.TestCase):
    def test_exported_xml_against_local_xsd(self):
        from lxml import etree
        schema=etree.XMLSchema(etree.parse(str(ROOT/'ddi-c_2-6_2026-04-15/schemas/codebook.xsd')))
        fixtures=json.loads((ROOT/'tests/fixtures/remaining-profile-generated.json').read_text())
        self.assertEqual(fixtures['summary']['failed'],0)
        for name,xml in fixtures.items():
            if name!='summary':
                with self.subTest(fixture=name):schema.assertValid(etree.fromstring(xml.encode()))
    def test_generated_sources_match(self):
        self.assertEqual(module.compile_profiles(),json.loads((ROOT/'assets/remaining-profiles.json').read_text()))
    def test_all_selected_fields_and_containers(self):
        p=module.compile_profiles()
        self.assertEqual([len(p[k]['fields']) for k in ('file','data','material')],[17,16,5])
    def test_ui_descriptions_propagate(self):
        ui=(ROOT/'profiles/ui-specification.md').read_text().replace('Provide the file identifier and access URL.','Updated file guidance.')
        self.assertEqual(module.compile_profiles(ui=ui)['file']['groups'][1]['description'],'Updated file guidance.')
        self.assertEqual(module.compile_profiles()['data']['groups'][2]['label'],'Variable information')
    def test_invalid_metadata_rejected(self):
        text=(ROOT/'profiles/ddi-profile.md').read_text()
        for old,new,message in [('fileTxt/fileName','fileTxt/noSuchElement','Invalid nesting'),('@charset','@unknownAttribute','Unsupported attribute'),('| FILE03 | File name | `fileTxt/fileName` | `@xml:lang` | Recommended | 0..n |','| FILE03 | File name | `fileTxt/fileName` | `@xml:lang` | Recommended | 0..1 |','Cardinality conflict')]:
            with self.subTest(old=old),self.assertRaisesRegex(ValueError,message):module.compile_profiles(metadata=text.replace(old,new,1))
    def test_invalid_ui_rejected(self):
        text=(ROOT/'profiles/ui-specification.md').read_text()
        for old,new,message in [('FILE03 |','FILE99 |','Unresolved UI ID'),('FILE03 | ↳↳ File name | Text input | +','FILE03 | ↳↳ File name | Text input | —','Repeatability conflict'),('File Identification | `fileDscr`','File Identification | `var`','UI nesting conflict'),('VAR03 | Variable | Nested block | + | Inline | Both |','VAR03 | Variable | Nested block | + | Inline | Comprehensive |','Incompatible parent/child modes')]:
            with self.subTest(old=old),self.assertRaisesRegex(ValueError,message):module.compile_profiles(ui=text.replace(old,new,1))
    def test_intentional_block_attribute_references_are_not_duplicate_nodes(self):
        p=module.compile_profiles();self.assertEqual(sum(f['id']=='VAR03' for f in p['data']['fields']),1)
        self.assertEqual(sum(f['id']=='MAT01' for f in p['material']['fields']),1)

if __name__=='__main__':unittest.main()
