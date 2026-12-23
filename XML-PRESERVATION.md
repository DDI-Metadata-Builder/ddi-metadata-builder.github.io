# XML preservation (Phase 1)

## What is preserved

When a user imports an XML `<codeBook>` document, the browser retains the complete parsed XML `Document` as the source of truth. XML export serializes that same document; it does not regenerate the imported file from the visible form fields.

Therefore, an import/export cycle without an edit retains elements and attributes that are not represented in the form, including repeated elements, namespace declarations, comments, processing instructions, nested content, and unsupported attributes. Normal XML serialization may change insignificant formatting and line endings.

## How edits work

`assets/ddi-xml-document.js` contains the paths for fields already shown in the form. An input event updates only the matching DOM node or attribute. If a supported optional node is absent, it is created in the order defined by the local DDI-Codebook 2.6 `codebook.xsd` for the relevant parent. Variables and categories retain references to their imported DOM nodes, so edits and explicit removals address the intended occurrence.

Simple and Comprehensive mode share this same imported `Document`; changing modes does not regenerate or remove hidden metadata.

## Validation scope

The existing **Validate XML** action checks XML syntax plus selected DDI-Codebook 2.6 structural rules. It is explicitly not a complete browser-side XSD validation engine. The local `codebook.xsd` remains the source for element names and the supported parent-order map. If the browser cannot load that XSD, the interface reports that declaration checks were skipped rather than treating the document as invalid.

## Known limitations

- The Phase 1 form exposes only its existing supported fields. Unsupported nodes are retained but are not yet editable through the form.
- Editing a text field that itself contains mixed inline XML replaces the content of that edited field. Untouched mixed content is preserved.
- Older DDI Codebook 2.x documents are opened with the 2.6 editor and checked against 2.6 rules, which may differ from their original version. Their original namespace, version, and unsupported XML are preserved; no automatic migration is applied.
- Full schema-driven XML-tree editing, addition, and deletion are later phases; this implementation does not claim complete XSD validation or complete schema-generated forms.

## Tests

`tests/roundtrip-tests.html` is a dependency-free browser test page. It runs assertions for unedited round trips, targeted changes, repeated elements, attributes, namespaces, multilingual and mixed content, node ordering, and malformed/non-2.6 XML. The representative XML fixtures are in `tests/fixtures/`.

Run the test page from a local static server or the project’s hosted site, then open `tests/roundtrip-tests.html`. A successful run displays only `PASS` lines.
