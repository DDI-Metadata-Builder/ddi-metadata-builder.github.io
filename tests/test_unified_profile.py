import json
from pathlib import Path
import sys
import unittest
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
from profile_parser import compile_profiles

class UnifiedProfileTests(unittest.TestCase):
    def setUp(self):
        self.metadata=(ROOT/'profiles/ddi-profile.md').read_text()
        self.ui=(ROOT/'profiles/ui-specification.md').read_text()

    def test_all_modules_and_shared_nodes(self):
        result=compile_profiles(); self.assertEqual(len(result['definitions']),109)
        for prefix in ('DOC','STD','FILE','VAR','MAT'):
            self.assertTrue(any(f.startswith(prefix) for f in result['definitions']))
        for name in ('VAR03','MAT01'):
            self.assertEqual([r['component'] for r in result['ui'] if r['id']==name],['Nested block','Attribute group'])
        generated=json.loads((ROOT/'assets/unified-profile.json').read_text())
        self.assertEqual(result,{key:generated[key] for key in result})
        self.assertEqual(set(generated['render']),{'document','study','remaining'})

    def test_reviewed_modes_and_requirements_agree(self):
        generated=json.loads((ROOT/'assets/unified-profile.json').read_text())
        fields=[*generated['render']['document']['fields'],*generated['render']['study']['fields']]
        fields.extend(f for p in generated['render']['remaining'].values() for f in p['fields'] if not f['id'].startswith('FILEB'))
        for f in fields:
            with self.subTest(field=f['id']):
                if f['id'] in ('DOC01','STD01'):
                    self.assertEqual(f['requirement'],'Mandatory')
                    self.assertIn('simple',f['modes'])
                elif f['id'] in ('STD39','FILE09'):
                    self.assertTrue(f['requirement'].startswith('Mandatory if '))
                    self.assertTrue(f['requirement'].startswith('Mandatory if '))
                else:
                    self.assertEqual(f['requirement'],'Recommended' if 'simple' in f['modes'] else 'Optional')
                    self.assertEqual(f['requirement'],'Recommended' if 'simple' in f['modes'] else 'Optional')
                self.assertIn('comprehensive',f['modes'])

    def test_language_selection_uses_content_fields_and_selected_containers(self):
        definitions=compile_profiles()['definitions']
        for ident in ('DOC01','DOC04','STD01','STD03','STD04','STD13','STD17','STD18','STD19','STD21','STD22','STD23','STD25','STD26','STD28','STD31','STD33','STD36','STD39','STD41','STD43','FILE03','VAR06','MAT03'):
            with self.subTest(field=ident):
                self.assertIn('xml:lang',definitions[ident]['attributes'])
        for ident in ('STD10','STDB07','STDB14','STDB01','STDB02','STDB08','STDB09','STDB11','STDB12','FILEB01','FILEB02','VAR03','VAR08'):
            with self.subTest(field=ident):
                self.assertNotIn('xml:lang',definitions[ident]['attributes'])

    def test_browser_uses_unified_render_configuration(self):
        profile=json.loads((ROOT/'assets/unified-profile.json').read_text())
        for key,filename in [('document','document-profile.json'),('study','study-application-profile.json'),('remaining','remaining-profiles.json')]:
            self.assertEqual(profile['render'][key],json.loads((ROOT/'assets'/filename).read_text()))
        page=(ROOT/'index.html').read_text()
        self.assertIn('assets/unified-profile.js',page)
        for name in ('assets/document-profile.js','assets/study-application-profile.js','assets/remaining-profiles.js','assets/ui-descriptions.js'):
            self.assertNotIn(name,page)
        rows=profile['render']['remaining']['data']['groups']
        group=next(g for g in rows if g['label']=='Variable information')
        self.assertEqual([r['id'] for r in group['rows']],['VAR03','VAR06','VAR07','VAR05'])

    def test_rejects_bad_ui(self):
        cases=[('STD02 | Parallel title','STD99 | Parallel title','Unresolved UI ID'),
               ('STD02 | Parallel title | Field group','STD02 | Parallel title | Imaginary','Invalid component'),
               ('STD02 | Parallel title | Field group | + | Inline','STD02 | Parallel title | Field group | + | invalid','Invalid repeat display'),
               ('STD02 | Parallel title | Field group | +','STD02 | Parallel title | Field group | —','Inconsistent repeatability'),
               ('STD02 | Parallel title','STD01 | Parallel title','Duplicate UI ID')]
        for old,new,message in cases:
            with self.subTest(message=message),self.assertRaisesRegex(ValueError,message):
                self.assertIn(old,self.ui);compile_profiles(ui=self.ui.replace(old,new,1))

    def test_rejects_invalid_schema_and_metadata(self):
        for old,new,message in [('@agentIdentifier','@unsupportedIdentifier','Unsupported XSD attribute'),
                                ('citation/titlStmt/parTitl','citation/titlStmt/notAnElement','Invalid XSD nesting'),
                                ('| STD02 |','| STD01 |','Duplicate metadata ID')]:
            with self.subTest(message=message),self.assertRaisesRegex(ValueError,message):
                self.assertIn(old,self.metadata);compile_profiles(metadata=self.metadata.replace(old,new,1))

    def test_checks_modes(self):
        old='STDB07 | Series information | Nested block | + | only as block repeatable | Comprehensive |'
        changed='STDB07 | Series information | Nested block | + | only as block repeatable | Simple |'
        child='STD14 | ↳ Series name | Field group | + | - | Comprehensive |'
        self.assertIn(old,self.ui);self.assertIn(child,self.ui)
        ui=self.ui.replace(old,changed,1)
        with self.assertRaisesRegex(ValueError,'Incompatible parent/child modes'):compile_profiles(ui=ui)

if __name__=='__main__':unittest.main()
