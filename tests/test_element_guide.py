import importlib.util
import json
from pathlib import Path
import re
import sys
import unittest
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
from profile_parser import compile_profiles

spec=importlib.util.spec_from_file_location('element_guide',ROOT/'scripts/generate-element-guide.py')
module=importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class ElementGuideTests(unittest.TestCase):
    def test_every_profile_element_has_explanation_and_example(self):
        profile=compile_profiles()
        guide=module.compile_guide(profile)
        fields={key for key in profile['definitions'] if re.fullmatch(r'(DOC|STD|FILE|VAR|MAT)\d+',key)}
        self.assertEqual(set(guide),fields)
        for key,item in guide.items():
            with self.subTest(field=key):
                self.assertTrue(item['description'].strip())
                self.assertTrue(item['use'].strip())
                self.assertTrue(item['observed'] or item['illustration'])
                for example in item['observed']:
                    self.assertTrue((ROOT/example['file']).is_file())
                    ET.fromstring(example['snippet'])
                if item['illustration']:
                    ET.fromstring(item['illustration'])

    def test_generated_guide_matches_profile_and_sources(self):
        expected=module.compile_guide(compile_profiles())
        source=(ROOT/'assets/profile-guide.js').read_text()
        actual=json.loads(source.split(' = ',1)[1].removesuffix(';\n'))
        self.assertEqual(actual,expected)


if __name__=='__main__':
    unittest.main()
