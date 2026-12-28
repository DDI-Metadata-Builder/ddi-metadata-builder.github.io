#!/usr/bin/env python3
"""Regression tests for the reproducible local DDI schema build."""

from __future__ import annotations

import json
import importlib.util
import subprocess
import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCHEMA_SCRIPT = ROOT / "scripts" / "generate-schema.py"
SPEC = importlib.util.spec_from_file_location("generate_schema", SCHEMA_SCRIPT)
assert SPEC and SPEC.loader
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)
SchemaCompiler = MODULE.SchemaCompiler


class GenerateSchemaTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.schema_path = ROOT / "ddi-c_2-6_2026-04-15" / "schemas" / "codebook.xsd"
        cls.generated_path = ROOT / "assets" / "ddi-codebook-2.6-schema.json"
        cls.generated = json.loads(cls.generated_path.read_text(encoding="utf-8"))

    def test_generated_metadata_is_reproducible(self):
        result = subprocess.run(
            [sys.executable, "scripts/generate-schema.py", "--check"],
            cwd=ROOT,
            text=True,
            capture_output=True,
            check=False,
        )
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_schema_dependencies_and_root_order_are_present(self):
        sources = {entry["path"] for entry in self.generated["sourceFiles"]}
        self.assertIn("schemas/codebook.xsd", sources)
        self.assertIn("schemas/ddi-xhtml11.xsd", sources)
        root = self.generated["elements"][self.generated["rootElement"]]
        self.assertEqual(
            [entry["element"].rsplit("}", 1)[-1] for entry in root["children"] if entry.get("element")],
            ["docDscr", "stdyDscr", "fileDscr", "dataDscr", "otherMat"],
        )

    def test_attribute_namespaces_and_choice_groups_are_resolved(self):
        root = self.generated["elements"][self.generated["rootElement"]]
        attribute_names = {entry["name"] for entry in root["attributes"]}
        self.assertIn("{}ID", attribute_names)
        self.assertIn("{http://www.w3.org/XML/1998/namespace}lang", attribute_names)
        choice_rules = [
            rule
            for element in self.generated["elements"].values()
            for rule in element["children"]
            if any(group["kind"] == "choice" for group in rule.get("groups", []))
        ]
        self.assertTrue(choice_rules)

    def test_optional_choice_alternatives_are_not_individually_required(self):
        for local_name in ("geogCover", "qstn"):
            element = next(
                entry
                for entry in self.generated["elements"].values()
                if entry["namespace"] == self.generated["targetNamespace"] and entry["localName"] == local_name
            )
            self.assertTrue(element["children"])
            self.assertTrue(all(child["minOccurs"] == 0 for child in element["children"]))

    def test_compiler_reads_only_local_schema_sources(self):
        compiler = SchemaCompiler(self.schema_path)
        metadata = compiler.build()
        self.assertEqual(metadata["targetNamespace"], "ddi:codebook:2_6")
        self.assertGreaterEqual(len(metadata["elements"]), 300)
        self.assertTrue(all(not Path(entry["path"]).is_absolute() for entry in metadata["sourceFiles"]))

    def test_local_declarations_are_attached_to_their_parent_rules(self):
        expected = {
            "dataFingerprint": {"digitalFingerprintValue", "algorithmSpecification", "algorithmVersion"},
            "developmentActivity": {"description", "outcome"},
            "qualityStatement": {"otherQualityStatement"},
            "standardsCompliance": {"complianceDescription"},
        }
        for parent, names in expected.items():
            definition = self.generated["elements"][f"{{ddi:codebook:2_6}}{parent}"]
            local = {rule["element"].split("}")[-1]: rule["localDefinition"] for rule in definition["children"] if "localDefinition" in rule}
            self.assertTrue(names <= local.keys(), parent)
            self.assertTrue(all(local[name]["type"] for name in names))


if __name__ == "__main__":
    unittest.main(verbosity=2)
