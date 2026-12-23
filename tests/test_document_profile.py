import importlib.util
import json
from pathlib import Path
import unittest
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('document_profile',ROOT/'scripts/generate-document-profile.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)

class DocumentProfileTests(unittest.TestCase):
    def test_browser_export_against_complete_local_xsd(self):
        from lxml import etree
        schema=etree.XMLSchema(etree.parse(str(ROOT/"ddi-c_2-6_2026-04-15/schemas/codebook.xsd")))
        schema.assertValid(etree.parse(str(ROOT/"tests/fixtures/document-profile-generated.xml")))
    def test_generated_config_matches_authoritative_sources(self):
        self.assertEqual(module.compile_profile(),json.loads((ROOT/'assets/document-profile.json').read_text()))
    def test_duplicate_ids_rejected(self):
        text=(ROOT/'profiles/ddi-profile.md').read_text().replace('DOC02','DOC01')
        with self.assertRaisesRegex(ValueError,'Duplicate ID'):module.compile_profile(metadata=text)
    def test_unsupported_attribute_rejected(self):
        text=(ROOT/'profiles/ddi-profile.md').read_text().replace('`@affiliation`, `@xml:lang` | Recommended','`@nonexistent`, `@xml:lang` | Recommended',1)
        with self.assertRaisesRegex(ValueError,'Unsupported XSD attribute'):module.compile_profile(metadata=text)
    def test_unresolved_ui_reference_rejected(self):
        text=(ROOT/'profiles/ui-specification.md').read_text().replace('DOC02','DOC99')
        with self.assertRaisesRegex(ValueError,'Unresolved UI ID'):module.compile_profile(ui=text)
    def test_repeat_and_mode_conflicts_rejected(self):
        text=(ROOT/'profiles/ui-specification.md').read_text()
        for old,new,message in [('DOC02 | Subtitle | Field group | +','DOC02 | Subtitle | Field group | —','Inconsistent repeatability'),('DOC01 | Document title | Field group | — | Single | Both |','DOC01 | Document title | Field group | — | Single | Comprehensive |','Required field inaccessible')]:
            with self.assertRaisesRegex(ValueError,message):module.compile_profile(ui=text.replace(old,new,1))
