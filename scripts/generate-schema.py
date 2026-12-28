#!/usr/bin/env python3
"""Generate browser-readable DDI-Codebook schema metadata from local XSD files.

The script intentionally uses only Python's standard library so that the
published GitHub Pages website has no Python or server dependency.  It starts
at the local DDI-Codebook 2.6 `codebook.xsd`, follows local include/import
references, resolves global declarations, and writes deterministic JSON.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import xml.etree.ElementTree as ET
from collections import OrderedDict
from pathlib import Path
from typing import Any


XS = "http://www.w3.org/2001/XMLSchema"
XML = "http://www.w3.org/XML/1998/namespace"
XSD_TAG = lambda name: f"{{{XS}}}{name}"
BUILTIN_PREFIXES = {
    "xs": XS,
    "xsd": XS,
    "xml": XML,
}


def occurrence(value: str | None, default: int | str) -> int | str:
    if value is None:
        return default
    return "unbounded" if value == "unbounded" else int(value)


def text_content(element: ET.Element | None, limit: int = 900) -> str:
    if element is None:
        return ""
    text = " ".join(" ".join(element.itertext()).split())
    return text[:limit]


class SchemaSource:
    def __init__(self, path: Path, root: ET.Element, namespaces: dict[str, str]):
        self.path = path
        self.root = root
        self.namespaces = namespaces
        self.target_namespace = root.get("targetNamespace", "")

    def resolve_qname(self, value: str | None, default_namespace: str | None = None) -> tuple[str, str] | None:
        if not value:
            return None
        if value.startswith("{"):
            namespace, local = value[1:].split("}", 1)
            return namespace, local
        if ":" in value:
            prefix, local = value.split(":", 1)
            return self.namespaces.get(prefix, BUILTIN_PREFIXES.get(prefix, "")), local
        return (default_namespace if default_namespace is not None else self.target_namespace), value


class SchemaCompiler:
    def __init__(self, root_schema: Path):
        self.root_schema = root_schema.resolve()
        self.schemas: dict[Path, SchemaSource] = {}
        self.global_elements: dict[tuple[str, str], tuple[SchemaSource, ET.Element]] = {}
        self.complex_types: dict[tuple[str, str], tuple[SchemaSource, ET.Element]] = {}
        self.simple_types: dict[tuple[str, str], tuple[SchemaSource, ET.Element]] = {}
        self.model_groups: dict[tuple[str, str], tuple[SchemaSource, ET.Element]] = {}
        self.attribute_groups: dict[tuple[str, str], tuple[SchemaSource, ET.Element]] = {}
        self.global_attributes: dict[tuple[str, str], tuple[SchemaSource, ET.Element]] = {}
        self._type_cache: dict[tuple[str, str], dict[str, Any]] = {}
        self._element_cache: dict[tuple[str, str], dict[str, Any]] = {}

    @staticmethod
    def parse_namespaces(path: Path) -> dict[str, str]:
        namespaces = dict(BUILTIN_PREFIXES)
        for _, value in ET.iterparse(path, events=("start-ns",)):
            prefix, uri = value
            namespaces[prefix or ""] = uri
        return namespaces

    def load_schema(self, path: Path) -> None:
        path = path.resolve()
        if path in self.schemas:
            return
        root = ET.parse(path).getroot()
        source = SchemaSource(path, root, self.parse_namespaces(path))
        self.schemas[path] = source
        for dependency in root.findall(f"{{{XS}}}include") + root.findall(f"{{{XS}}}import"):
            location = dependency.get("schemaLocation")
            if location and not re.match(r"^[a-z]+://", location, re.I):
                dependency_path = (path.parent / location).resolve()
                if dependency_path.exists():
                    self.load_schema(dependency_path)

    def index_declarations(self) -> None:
        for source in self.schemas.values():
            namespace = source.target_namespace
            for declaration in source.root:
                name = declaration.get("name")
                if not name:
                    continue
                key = (namespace, name)
                if declaration.tag == XSD_TAG("element"):
                    self.global_elements[key] = (source, declaration)
                elif declaration.tag == XSD_TAG("complexType"):
                    self.complex_types[key] = (source, declaration)
                elif declaration.tag == XSD_TAG("simpleType"):
                    self.simple_types[key] = (source, declaration)
                elif declaration.tag == XSD_TAG("group"):
                    self.model_groups[key] = (source, declaration)
                elif declaration.tag == XSD_TAG("attributeGroup"):
                    self.attribute_groups[key] = (source, declaration)
                elif declaration.tag == XSD_TAG("attribute"):
                    self.global_attributes[key] = (source, declaration)

    @staticmethod
    def key_name(key: tuple[str, str] | None) -> str | None:
        return None if key is None else f"{{{key[0]}}}{key[1]}"

    def declaration_key(self, source: SchemaSource, element: ET.Element, kind: str) -> tuple[str, str] | None:
        reference = element.get("ref")
        if reference:
            return source.resolve_qname(reference)
        name = element.get("name")
        return (source.target_namespace, name) if name else None

    def attribute_key(self, source: SchemaSource, element: ET.Element) -> tuple[str, str] | None:
        reference = element.get("ref")
        if reference:
            return source.resolve_qname(reference)
        name = element.get("name")
        if not name:
            return None
        # Local attributes follow attributeFormDefault (unqualified in the
        # DDI-Codebook schema); global attributes remain target-namespaced.
        form = element.get("form", source.root.get("attributeFormDefault", "unqualified"))
        return (source.target_namespace if form == "qualified" else "", name)

    def describe_simple_type(self, key: tuple[str, str] | None) -> dict[str, Any]:
        if not key:
            return {"kind": "unknown"}
        if key[0] == XS:
            return {"kind": "built-in", "name": key[1]}
        source_and_element = self.simple_types.get(key)
        if not source_and_element:
            return {"kind": "external", "name": self.key_name(key)}
        source, declaration = source_and_element
        restriction = declaration.find(XSD_TAG("restriction"))
        union = declaration.find(XSD_TAG("union"))
        result: dict[str, Any] = {"kind": "simple", "name": self.key_name(key)}
        if restriction is not None:
            base = source.resolve_qname(restriction.get("base"))
            result["base"] = self.key_name(base)
            values = [node.get("value") for node in restriction.findall(XSD_TAG("enumeration")) if node.get("value") is not None]
            if values:
                result["enumeration"] = values
            patterns = [node.get("value") for node in restriction.findall(XSD_TAG("pattern")) if node.get("value")]
            if patterns:
                result["patterns"] = patterns
        elif union is not None:
            result["memberTypes"] = [self.key_name(source.resolve_qname(item)) for item in union.get("memberTypes", "").split()]
        return result

    def particle(self, source: SchemaSource, node: ET.Element, groups: frozenset[tuple[str, str]] = frozenset()) -> dict[str, Any] | None:
        if node.tag not in {XSD_TAG("sequence"), XSD_TAG("choice"), XSD_TAG("all"), XSD_TAG("element"), XSD_TAG("group"), XSD_TAG("any")}:
            return None
        minimum = occurrence(node.get("minOccurs"), 1)
        maximum = occurrence(node.get("maxOccurs"), 1)
        if node.tag == XSD_TAG("element"):
            key = self.declaration_key(source, node, "element")
            result = {
                "kind": "element",
                "element": self.key_name(key),
                "minOccurs": minimum,
                "maxOccurs": maximum,
            }
            if node.get("name") and key:
                result["localDefinition"] = self.describe_declaration(source, node, key)
            return result
        if node.tag == XSD_TAG("any"):
            return {
                "kind": "any",
                "namespace": node.get("namespace", "##any"),
                "processContents": node.get("processContents", "strict"),
                "minOccurs": minimum,
                "maxOccurs": maximum,
            }
        if node.tag == XSD_TAG("group") and node.get("ref"):
            key = source.resolve_qname(node.get("ref"))
            if key not in self.model_groups or key in groups:
                raise ValueError(f"Unresolved or recursive model group: {self.key_name(key)} in {source.path}")
            source, node = self.model_groups[key]
            groups = groups | {key}
        kind = node.tag.rsplit("}", 1)[-1]
        children = [self.particle(source, child, groups) for child in node]
        children = [child for child in children if child is not None]
        return {"kind": kind, "minOccurs": minimum, "maxOccurs": maximum, "children": children}

    def attributes(self, source: SchemaSource, node: ET.Element, seen: set[tuple[str, str]] | None = None) -> list[dict[str, Any]]:
        seen = seen or set()
        attributes: list[dict[str, Any]] = []
        for child in node:
            if child.tag == XSD_TAG("attribute"):
                key = self.attribute_key(source, child)
                attribute_source, declaration = (source, child)
                if child.get("ref") and key in self.global_attributes:
                    attribute_source, declaration = self.global_attributes[key]
                name = self.key_name(key)
                if not name:
                    continue
                item: dict[str, Any] = {
                    "name": name,
                    "use": child.get("use", declaration.get("use", "optional")),
                    "type": self.key_name(attribute_source.resolve_qname(child.get("type") or declaration.get("type"))),
                }
                fixed = child.get("fixed", declaration.get("fixed"))
                default = child.get("default", declaration.get("default"))
                if fixed is not None:
                    item["fixed"] = fixed
                if default is not None:
                    item["default"] = default
                inline_type = child.find(XSD_TAG("simpleType")) or declaration.find(XSD_TAG("simpleType"))
                if inline_type is not None:
                    restriction = inline_type.find(XSD_TAG("restriction"))
                    if restriction is not None:
                        choices = [entry.get("value") for entry in restriction.findall(XSD_TAG("enumeration")) if entry.get("value") is not None]
                        if choices:
                            item["enumeration"] = choices
                attributes.append(item)
            elif child.tag == XSD_TAG("attributeGroup"):
                key = source.resolve_qname(child.get("ref"))
                if key and key not in seen and key in self.attribute_groups:
                    group_source, group = self.attribute_groups[key]
                    attributes.extend(self.attributes(group_source, group, seen | {key}))
        unique: OrderedDict[str, dict[str, Any]] = OrderedDict()
        for attribute in attributes:
            unique[attribute["name"]] = attribute
        return list(unique.values())

    def type_definition(self, key: tuple[str, str] | None, visiting: set[tuple[str, str]] | None = None) -> dict[str, Any]:
        if not key:
            return {"kind": "unknown", "attributes": [], "content": None}
        if key in self._type_cache:
            return self._type_cache[key]
        if key[0] == XS:
            return {"kind": "built-in", "name": self.key_name(key), "attributes": [], "content": None}
        visiting = visiting or set()
        if key in visiting:
            return {"kind": "recursive", "name": self.key_name(key), "attributes": [], "content": None}
        if key in self.simple_types:
            result = self.describe_simple_type(key) | {"attributes": [], "content": None}
            self._type_cache[key] = result
            return result
        source_and_declaration = self.complex_types.get(key)
        if not source_and_declaration:
            return {"kind": "external", "name": self.key_name(key), "attributes": [], "content": None}
        source, declaration = source_and_declaration
        base_result: dict[str, Any] = {"attributes": [], "content": None}
        container = declaration
        complex_content = declaration.find(XSD_TAG("complexContent"))
        simple_content = declaration.find(XSD_TAG("simpleContent"))
        extension_or_restriction = None
        if complex_content is not None or simple_content is not None:
            container = complex_content if complex_content is not None else simple_content
            extension_or_restriction = container.find(XSD_TAG("extension")) or container.find(XSD_TAG("restriction"))
            if extension_or_restriction is not None:
                base_result = self.type_definition(source.resolve_qname(extension_or_restriction.get("base")), visiting | {key})
                container = extension_or_restriction
        particle_node = next((child for child in container if child.tag in {XSD_TAG("sequence"), XSD_TAG("choice"), XSD_TAG("all"), XSD_TAG("group"), XSD_TAG("any")}), None)
        content = self.particle(source, particle_node) if particle_node is not None else base_result.get("content")
        attributes = list(base_result.get("attributes", [])) + self.attributes(source, container)
        unique: OrderedDict[str, dict[str, Any]] = OrderedDict((attribute["name"], attribute) for attribute in attributes)
        result = {
            "kind": "complex",
            "name": self.key_name(key),
            "base": base_result.get("name"),
            "attributes": list(unique.values()),
            "content": content,
        }
        self._type_cache[key] = result
        return result

    def direct_children(self, content: dict[str, Any] | None) -> list[dict[str, Any]]:
        if not content:
            return []
        rules: list[dict[str, Any]] = []

        def walk(node: dict[str, Any], groups: list[dict[str, Any]], path: list[int], optional_context: bool = False) -> None:
            kind = node.get("kind")
            if kind == "element":
                # An alternative in xs:choice is not individually required;
                # the choice group's minimum is validated as a group instead.
                effective_minimum = 0 if optional_context or any(group["kind"] == "choice" for group in groups) else node["minOccurs"]
                rules.append({
                    "element": node["element"],
                    "minOccurs": effective_minimum,
                    "maxOccurs": node["maxOccurs"],
                    "groups": groups,
                    **({"localDefinition": node["localDefinition"]} if "localDefinition" in node else {}),
                })
            elif kind == "any":
                effective_minimum = 0 if optional_context or any(group["kind"] == "choice" for group in groups) else node["minOccurs"]
                rules.append({
                    "element": None,
                    "any": node.get("namespace", "##any"),
                    "minOccurs": effective_minimum,
                    "maxOccurs": node["maxOccurs"],
                    "groups": groups,
                })
            else:
                next_groups = groups
                next_optional_context = optional_context or node.get("minOccurs", 1) == 0
                if kind in {"choice", "sequence", "all", "group"}:
                    next_groups = groups + [{
                        "id": ".".join(str(part) for part in path),
                        "kind": kind,
                        "minOccurs": node.get("minOccurs", 1),
                        "maxOccurs": node.get("maxOccurs", 1),
                    }]
                for index, child in enumerate(node.get("children", [])):
                    walk(child, next_groups, path + [index], next_optional_context)

        walk(content, [], [0])
        unique: OrderedDict[str, dict[str, Any]] = OrderedDict()
        for rule in rules:
            key = rule.get("element") or f"any:{rule.get('any')}"
            if key not in unique:
                unique[key] = rule
        return list(unique.values())

    def describe_element(self, key: tuple[str, str]) -> dict[str, Any]:
        if key in self._element_cache:
            return self._element_cache[key]
        source, declaration = self.global_elements[key]
        result = self.describe_declaration(source, declaration, key)
        self._element_cache[key] = result
        return result

    def describe_declaration(self, source: SchemaSource, declaration: ET.Element, key: tuple[str, str]) -> dict[str, Any]:
        type_key = source.resolve_qname(declaration.get("type"))
        inline_complex = declaration.find(XSD_TAG("complexType"))
        inline_simple = declaration.find(XSD_TAG("simpleType"))
        if inline_complex is not None:
            synthetic_key = (source.target_namespace, f"__inline__{key[1]}")
            self.complex_types[synthetic_key] = (source, inline_complex)
            type_key = synthetic_key
        elif inline_simple is not None:
            synthetic_key = (source.target_namespace, f"__inline__{key[1]}")
            self.simple_types[synthetic_key] = (source, inline_simple)
            type_key = synthetic_key
        definition = self.type_definition(type_key)
        documentation = text_content(declaration.find(f"{XSD_TAG('annotation')}/{XSD_TAG('documentation')}"))
        result = {
            "name": self.key_name(key),
            "localName": key[1],
            "namespace": key[0],
            "type": self.key_name(type_key),
            "documentation": documentation,
            "attributes": definition.get("attributes", []),
            "content": definition.get("content"),
            "children": self.direct_children(definition.get("content")),
            "simpleType": self.describe_simple_type(type_key) if type_key in self.simple_types or (type_key and type_key[0] == XS) else None,
        }
        return result

    def build(self) -> dict[str, Any]:
        self.load_schema(self.root_schema)
        self.index_declarations()
        root_source = self.schemas[self.root_schema]
        elements = OrderedDict()
        for key in sorted(self.global_elements):
            elements[self.key_name(key)] = self.describe_element(key)
        source_files = []
        for path in sorted(self.schemas):
            source_files.append({
                "path": path.relative_to(self.root_schema.parent.parent).as_posix(),
                "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
                "targetNamespace": self.schemas[path].target_namespace,
            })
        return {
            "format": "ddi-codebook-schema-metadata",
            "formatVersion": 1,
            "schemaVersion": "2.6",
            "rootElement": self.key_name((root_source.target_namespace, "codeBook")),
            "targetNamespace": root_source.target_namespace,
            "sourceFiles": source_files,
            "elements": elements,
        }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--schema", type=Path, default=Path("ddi-c_2-6_2026-04-15/schemas/codebook.xsd"))
    parser.add_argument("--output", type=Path, default=Path("assets/ddi-codebook-2.6-schema.json"))
    parser.add_argument("--script-output", type=Path, default=Path("assets/ddi-codebook-2.6-schema.js"))
    parser.add_argument("--check", action="store_true", help="fail when generated browser assets are not reproducible")
    args = parser.parse_args()
    compiler = SchemaCompiler(args.schema)
    data = compiler.build()
    # Keep one element per line so expanded groups don't inflate the static
    # assets with indentation and declaration changes remain easy to locate.
    def compact(value: Any) -> str:
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

    fields = [f"  {compact(key)}: {compact(value)}" for key, value in data.items() if key != "elements"]
    elements = [f"    {compact(key)}: {compact(value)}" for key, value in data["elements"].items()]
    fields.append('  "elements": {\n' + ",\n".join(elements) + "\n  }")
    rendered = "{\n" + ",\n".join(fields) + "\n}\n"
    rendered_script = "/* Generated by scripts/generate-schema.py. Do not edit manually. */\nwindow.DdiCodebookSchemaMetadata = " + rendered.rstrip() + ";\n"
    if args.check:
        if not args.output.exists() or args.output.read_text(encoding="utf-8") != rendered or not args.script_output.exists() or args.script_output.read_text(encoding="utf-8") != rendered_script:
            print(f"Schema metadata is out of date: {args.output} or {args.script_output}", file=sys.stderr)
            return 1
        print(f"Schema metadata is reproducible: {args.output} and {args.script_output}")
        return 0
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.script_output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(rendered, encoding="utf-8")
    args.script_output.write_text(rendered_script, encoding="utf-8")
    print(f"Generated {args.output} and {args.script_output} from {len(compiler.schemas)} local XSD files and {len(data['elements'])} global elements.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
