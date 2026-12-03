# DDI-Codebook schema editor

## Reproducible schema metadata

The browser does not parse XSD files at runtime. During local development, run:

```sh
python3 scripts/generate-schema.py
python3 scripts/generate-schema.py --check
```

The generator starts with the local `ddi-c_2-6_2026-04-15/schemas/codebook.xsd`, follows its local `xs:include` and `xs:import` dependencies, and writes `assets/ddi-codebook-2.6-schema.json` plus `assets/ddi-codebook-2.6-schema.js`. The JavaScript form is loaded directly by the page, so validation also works when the HTML file is opened locally and browser security blocks `fetch()` for neighbouring JSON files. The result is deterministic: it records source-file checksums, global element declarations, type information, attributes, occurrence constraints, sequence/choice relationships, and available documentation text. No schema definition is hand-copied into the generated metadata.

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

**Validate XML** loads the generated metadata and performs schema-aware structural checks for declared elements and attributes, required/minimum/maximum occurrences, sequence order, choice groups, fixed values, and enumerations. It reports preserved unknown extensions as warnings rather than deleting or automatically treating them as invalid.

This is not a complete W3C XSD 1.0/1.1 validation engine. It does not evaluate every XML Schema feature, such as all datatype facets, identity constraints, XPath assertions, or all substitution-group semantics. The interface explicitly states this limitation.

## Tests

- `python3 -m unittest -v tests/test_generate_schema.py` checks reproducibility, local dependency discovery, namespace handling, and choice metadata.
- `tests/roundtrip-tests.html` tests XML preservation and targeted edits in a browser.
- `tests/schema-tools-tests.html` tests generated metadata, generic XML insertion, and schema-aware structural checks in a browser.

Both browser test pages are static and can be served with any local static server or GitHub Pages.
