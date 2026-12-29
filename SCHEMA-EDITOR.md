# DDI-Codebook schema editor

## Reproducible schema metadata

The editor uses generated schema metadata. During local development, run:

```sh
python3 scripts/generate-schema.py
python3 scripts/generate-schema.py --check
```

The generator starts with the local `ddi-c_2-6_2026-04-15/schemas/codebook.xsd`, follows its local `xs:include` and `xs:import` dependencies, and writes `assets/ddi-codebook-2.6-schema.json` plus `assets/ddi-codebook-2.6-schema.js`. The JavaScript form is loaded directly by the editor. The result is deterministic: it records source-file checksums, global element declarations, type information, attributes, occurrence constraints, sequence/choice relationships, and available documentation text. No schema definition is hand-copied into the generated metadata.

Python is only needed to regenerate the asset. The published site uses static HTML, JavaScript, and JSON and remains compatible with GitHub Pages.

## Comprehensive XML tree

After a DDI XML import, **Data & variables → Complete XML structure** shows every element and attribute in the retained XML document. It uses the generated metadata to:

- show DDI element context and documentation;
- edit leaf text values and existing attributes (clearing an attribute value removes it);
- add schema-allowed child elements and attributes;
- respect direct-child ordering, maximum occurrences, and choice-group maximums when adding;
- permit removal only when the relevant element and choice-group minimums remain satisfied.

The tree and the Simple/Comprehensive forms use the same in-browser XML document. The **Advanced XML editing** section is a fallback for mixed content, unsupported extensions, or structures that cannot safely be represented by the generated controls.

## Validation scope

**Validate XML** runs xmllint-wasm against the bundled official DDI Codebook 2.5.1 or 2.6 XSD and its dependencies, selecting the schema by the XML namespace. XML stays in the browser. The independent application profile checks continue to report profile errors. Unsupported namespaces and validator loading failures are reported without claiming validation succeeded.

The original `DdiSchemaTools.validate()` remains available for development comparisons and is not run by the main validation button. The metadata generator remains in use for editor controls and XML ordering. Regenerate or check the browser XSD bundles with `python3 scripts/generate-xsd-validation-bundles.py` or `python3 scripts/generate-xsd-validation-bundles.py --check`.

The browser loads a generated classic-script wrapper with the WebAssembly binary embedded, avoiding local ES-module and WASM file fetches. HTTP pages use a blob worker; local `file://` pages use the same validator on the main thread because local worker loading can be blocked. Regenerate it with `python3 scripts/generate-xmllint-browser-bundle.py` (or use `--check`). Both paths are covered by HTTP browser tests; direct `file://` use remains to be confirmed in the user browser. Large local files can temporarily make the interface unresponsive.

## Tests

- `python3 -m unittest -v tests/test_generate_schema.py` checks reproducibility, local dependency discovery, namespace handling, and choice metadata.
- `tests/roundtrip-tests.html` tests XML preservation and targeted edits in a browser.
- `tests/schema-tools-tests.html` tests generated metadata, generic XML insertion, and the retained structural checker.
- `tests/xsd-comparison.html` compares the retained checker and xmllint-wasm on examples and deliberately invalid XML.

Both browser test pages are static and can be served with any local static server or GitHub Pages.
