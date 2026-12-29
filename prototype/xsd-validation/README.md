# DDI XSD validation prototype

An isolated experiment using xmllint-wasm 5.3.0 (MIT, see `vendor/COPYING`) and the project's DDI 2.5.1 and 2.6 schema files. It does not modify the Studio validator or the input XML. XML validation runs in the browser. Each schema bundle includes its XSD files and the XHTML entity files referenced by the schema.

From the project directory, start a local static server:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/prototype/xsd-validation/`, then click **Test five examples and controls**, or choose an XML file. Stop the server with Ctrl+C. The prototype selects the DDI 2.5 or 2.6 schema from the document namespace; it does not convert the document. The test runs a valid 2.6 control, invalid 2.5 and 2.6 controls, and the five DDI 2.5 examples.

Direct `file://` use is not verified: browsers may block ES modules, Web Workers, or fetching WebAssembly from a local file. The prototype reports a loading error if this happens; local HTTP is the tested option.

The schema can emit duplicate XML namespace import warnings when validation errors are returned. The original DDI schemas are retained. The validator uses the XSD rules implemented by libxml2, not the Studio metadata profile.
