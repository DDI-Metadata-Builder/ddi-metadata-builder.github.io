"""Full local XSD checks for the selected profile and browser-generated fixtures.

Run browser tests/study-profile-tests.html first to regenerate the fixture export.
Runtime application remains browser-only; lxml is a development test dependency.
"""
import copy
import json
import unittest
from pathlib import Path
from lxml import etree

ROOT=Path(__file__).resolve().parents[1]
NS='ddi:codebook:2_6'
XML='http://www.w3.org/XML/1998/namespace'
Q=lambda name:'{'+NS+'}'+name

class StudyProfileTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.profile=json.loads((ROOT/'assets/study-simple-profile.json').read_text())
  cls.model=json.loads((ROOT/'assets/ddi-codebook-2.6-schema.json').read_text())
  cls.xsd=etree.XMLSchema(etree.parse(str(ROOT/'ddi-c_2-6_2026-04-15/schemas/codebook.xsd')))
  cls.fixtures=json.loads((ROOT/'tests/fixtures/study-profile-generated.json').read_text())
 def valid(self,root):
  self.assertTrue(self.xsd.validate(root),str(self.xsd.error_log))
 def rule(self,parent,child):
  return next(r for r in self.model['elements'][Q(parent)]['children'] if r.get('element')==Q(child))
 def maximum(self,rule):
  values=[rule['maxOccurs']]+[g['maxOccurs'] for g in rule.get('groups',[])]
  if 'unbounded' in values:return 'unbounded'
  result=1
  for value in values:result*=value
  return result
 def test_all_browser_generated_fixtures_against_complete_local_xsd(self):
  self.assertEqual(self.fixtures['summary']['failed'],0)
  for name,xml in self.fixtures.items():
   if name=='summary':continue
   with self.subTest(fixture=name):self.valid(etree.fromstring(xml.encode()))
 def test_all_profile_paths_attributes_and_effective_cardinalities(self):
  self.assertEqual(len(self.profile['fields']),49)
  self.assertEqual(len({f['path'] for f in self.profile['fields']}),49)
  for field in self.profile['fields']:
   with self.subTest(path=field['path']):
    root=etree.fromstring(self.fixtures['complete'].encode())
    parts=field['path'].strip('/').split('/')
    for parent,child in zip(parts,parts[1:]):self.rule(parent,child)
    node=root.find('/'.join(Q(p) for p in parts[1:]));self.assertIsNotNone(node)
    attrdefs={r['name']:r for r in self.model['elements'][Q(parts[-1])]['attributes']}
    for attr in field['selectedAttributes']:
     key='{'+XML+'}lang' if attr=='xml:lang' else '{}'+attr
     self.assertIn(key,attrdefs)
     self.assertIn('{'+XML+'}lang' if attr=='xml:lang' else attr,node.attrib)
    rule=self.rule(parts[-2],parts[-1]);parent=node.getparent()
    parent.insert(parent.index(node)+1,copy.deepcopy(node))
    if self.maximum(rule)==1:self.assertFalse(self.xsd.validate(root))
    else:self.valid(root)
 def test_contextual_required_title_and_sequence_rejected_by_xsd(self):
  root=etree.fromstring(self.fixtures['minimal'].encode())
  title=root.find('.//'+Q('stdyDscr')+'/'+Q('citation')+'/'+Q('titlStmt')+'/'+Q('titl'))
  title.getparent().remove(title);self.assertFalse(self.xsd.validate(root))
  root=etree.fromstring(self.fixtures['complete'].encode())
  prod=root.find('.//'+Q('stdyDscr')+'/'+Q('citation')+'/'+Q('prodStmt'))
  last=prod[-1];prod.remove(last);prod.insert(0,last)
  self.assertFalse(self.xsd.validate(root))
 def test_deprecated_attribute_names_and_invalid_enumerations_rejected(self):
  cases=[('AuthEnty','personalID','old'),('keyword','vocabularyInstanceURI','https://example.org'),('universe','clusion','true'),('license','scope','dataset'),('AuthEnty','agentType','organisation')]
  for name,attr,value in cases:
   with self.subTest(element=name,attribute=attr):
    root=etree.fromstring(self.fixtures['complete'].encode());node=root.find('.//'+Q(name));node.set(attr,value);self.assertFalse(self.xsd.validate(root))
 def test_evidence_keeps_unreported_usage_null_and_element_aggregation(self):
  for field in self.profile['fields']:
   stats=field['evidence']['empiricalUsage'];self.assertEqual(stats['aggregation'],'element-name')
   if field['path'].split('/')[-1] in ('license','typeOfAccess'):self.assertIsNone(stats['recordPercentage'])
 def test_profile_generation_is_reproducible(self):
  import subprocess,sys
  paths=[ROOT/'assets/study-simple-profile.json',ROOT/'assets/study-simple-profile.js']
  before=[p.read_bytes() for p in paths]
  subprocess.run([sys.executable,str(ROOT/'scripts/generate-study-profile.py')],check=True,capture_output=True)
  self.assertEqual(before,[p.read_bytes() for p in paths])

if __name__=='__main__':unittest.main(verbosity=2)
