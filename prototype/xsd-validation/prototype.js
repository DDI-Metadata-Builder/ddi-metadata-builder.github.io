'use strict';
(() => {
  const output = document.querySelector('#status'), button = document.querySelector('#run');
  const valid = '<codeBook xmlns="ddi:codebook:2_6" version="2.6"><stdyDscr><citation><titlStmt><titl>Study</titl></titlStmt></citation></stdyDscr></codeBook>';
  const invalid = '<codeBook xmlns="ddi:codebook:2_6" version="2.6"><stdyDscr><citation><titlStmt/></citation></stdyDscr></codeBook>';
  const invalid25 = invalid.replace('ddi:codebook:2_6', 'ddi:codebook:2_5').replace('version="2.6"', 'version="2.5"');
  let engine;
  async function check(name, xml) {
    engine ||= import('./vendor/index-browser.mjs');
    const { validateXML } = await engine;
    const parsed = new DOMParser().parseFromString(xml, 'application/xml'), root = parsed.documentElement;
    const version = root.getAttribute('version') || '(not specified)';
    const namespace = root.namespaceURI || '(none)';
    const files = namespace === 'ddi:codebook:2_5' ? window.DdiXsd25Files : namespace === 'ddi:codebook:2_6' ? window.DdiXsdPrototypeFiles : null;
    if (!files) return name+': UNSUPPORTED DOCUMENT\nNamespace: '+namespace+'; version: '+version+'\nExpected a DDI Codebook 2.5 or 2.6 namespace.';
    const schema = files.find(file => file.fileName === 'schemas/codebook.xsd');
    const result = await validateXML({xml:[{fileName:name+'.xml',contents:xml}],schema:[schema],preload:files.filter(file => file !== schema),maxMemoryPages:4096});
    const lines = result.errors.map(error => error.rawMessage || error.message).filter(Boolean);
    const outcome = result.valid ? 'VALID' : 'INVALID';
    return name+': '+outcome+'\nNamespace: '+namespace+'; version: '+version+'; schema: DDI '+(namespace.endsWith('2_5')?'2.5':'2.6')+(lines.length?'\n'+lines.join('\n'):'');
  }
  async function run(items) {
    button.disabled = true; output.textContent = 'Loading validator and checking XML…';
    try {
      let results=[];
      for (const [name,xml] of items) { results.push(await check(name,xml)); output.textContent=results.join('\n\n'); }
    } catch (error) {
      output.textContent += '\nValidator could not run: '+error.message+(location.protocol==='file:'?'\nBrowser local-file restrictions may block JavaScript modules, workers or WebAssembly. Open this prototype through a local HTTP server.':'');
    } finally { button.disabled=false; }
  }
  button.addEventListener('click',()=>run([['Valid DDI 2.6 control',valid],['Invalid DDI 2.6 control',invalid],['Invalid DDI 2.5 control',invalid25],...['icpsr','dataverse','ipums','pef','gesis'].map(key=>[key,window.DdiExampleXml[key]])]));
  document.querySelector('#file').addEventListener('change',async event=>{const file=event.target.files[0];if(file)await run([[file.name,await file.text()]]);});
})();
