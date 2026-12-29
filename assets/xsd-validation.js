/* Official DDI XSD validation. Schema metadata remains separate for the editor. */
(function (global) {
  'use strict';
  const base = new URL('../prototype/xsd-validation/', document.currentScript.src);
  const bundles = {
    'ddi:codebook:2_5': { version: '2.5', file: 'schema-25-files.js', global: 'DdiXsd25Files' },
    'ddi:codebook:2_6': { version: '2.6', file: 'schema-files.js', global: 'DdiXsdPrototypeFiles' }
  };
  const loading = new Map();
  let engine;
  function loadEngine() {
    if (global.DdiXmllintStandalone) return Promise.resolve(global.DdiXmllintStandalone);
    if (!engine) engine = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('vendor/xmllint-standalone.js?v=3', base).href;
      script.onload = () => global.DdiXmllintStandalone ? resolve(global.DdiXmllintStandalone) : reject(Error('The XML validator is unavailable.'));
      script.onerror = () => reject(Error('The XML validator could not be loaded.'));
      document.head.appendChild(script);
    }).catch(error => { engine = null; throw error; });
    return engine;
  }
  function loadBundle(config) {
    if (global[config.global]) return Promise.resolve(global[config.global]);
    if (!loading.has(config.file)) loading.set(config.file, new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(config.file, base).href;
      script.onload = () => global[config.global] ? resolve(global[config.global]) : reject(Error('The DDI '+config.version+' schema bundle is empty.'));
      script.onerror = () => reject(Error('The DDI '+config.version+' schema bundle could not be loaded.'));
      document.head.appendChild(script);
    }).catch(error => { loading.delete(config.file); throw error; }));
    return loading.get(config.file);
  }
  async function validate(source) {
    const xml = new DOMParser().parseFromString(source, 'application/xml');
    if (xml.getElementsByTagName('parsererror').length) throw Error('XML is not well-formed.');
    const root = xml.documentElement, config = root.localName === 'codeBook' && bundles[root.namespaceURI];
    if (!config) throw Error('Unsupported XML namespace. XSD validation supports DDI Codebook 2.5 and 2.6.');
    const files = await loadBundle(config);
    const schema = files.find(file => file.fileName === 'schemas/codebook.xsd');
    if (!schema) throw Error('The DDI '+config.version+' schema is missing.');
    const validator = await loadEngine();
    const validateXML = location.protocol === 'file:' || global.DdiXsdTestMainThread ? validator.validateXMLMain : validator.validateXML;
    const result = await validateXML({ xml: [{fileName:'metadata.xml',contents:source}], schema:[schema], preload:files.filter(file=>file!==schema), maxMemoryPages:4096 });
    const diagnostics = result.errors.map(error => error.rawMessage || error.message).filter(Boolean);
    // The DDI schema imports xml.xsd more than once; libxml reports that the
    // already-loaded namespace is skipped even though schema compilation succeeds.
    const displayed = diagnostics.filter(line => !(/Schemas parser warning/.test(line) && /Skipping import/.test(line) && /already imported/.test(line)));
    if (diagnostics.some(line => /Schemas parser error|Failed to compile schema|failed to load external entity/i.test(line))) throw Error('The DDI '+config.version+' schema could not be loaded completely. '+diagnostics.join('\n'));
    return { version: config.version, valid: result.valid, diagnostics: displayed };
  }
  global.DdiXsdValidation = Object.freeze({validate});
})(window);
