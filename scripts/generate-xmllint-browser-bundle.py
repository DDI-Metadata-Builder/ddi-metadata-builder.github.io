#!/usr/bin/env python3
"""Create a local-file-friendly wrapper around the vendored xmllint-wasm build."""
import argparse
import base64
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
vendor = root / 'prototype/xsd-validation/vendor'
index = (vendor / 'index-browser.mjs').read_text(encoding='utf-8')
worker = (vendor / 'xmllint-browser.mjs').read_text(encoding='utf-8')
wasm = base64.b64encode((vendor / 'xmllint.wasm').read_bytes()).decode('ascii')
main_module = worker.split("if (typeof exports === 'object' && typeof module === 'object')", 1)[0].replace('var Module =', 'var MainModule =', 1)
old_worker = "\t\tModule({\n\t\t\tinputFiles: data.inputFiles,"
new_worker = "\t\tModule({\n\t\t\twasmBinary: Uint8Array.from(atob(" + json.dumps(wasm) + "), c => c.charCodeAt(0)),\n\t\t\tinputFiles: data.inputFiles,"
old_index = "new Worker(new URL('./xmllint-browser.mjs', import.meta.url), { type: 'module' })"
assert worker.count(old_worker) == 1 and index.count(old_index) == 1
worker = worker.replace(old_worker, new_worker)
old_wasm_url = "return new URL('./xmllint.wasm', import.meta.url).href;"
assert worker.count(old_wasm_url) == 1
worker = worker.replace(old_wasm_url, 'return path; // wasmBinary is embedded above.')
index = index.replace(old_index, "new Worker(workerUrl, { type: 'module' })")
assert index.count('export { validateXML, memoryPages };') == 1
index = index.replace('export { validateXML, memoryPages };', '')
main_runner = '''
function validateXMLMain(options) {
  const data = preprocessOptions(options);
  let stdout = '', stderr = '', settled = false;
  return new Promise((resolve, reject) => {
    function finish(code) {
      if (settled) return;
      settled = true;
      const valid = validationSucceeded(code);
      if (valid === null) reject(new Error(stderr || 'XML validator failed (exit ' + code + ').'));
      else resolve({valid, normalized: stdout, errors: valid ? [] : parseErrors(stderr), rawOutput: stderr});
    }
    const memory = new WebAssembly.Memory({initial:data.initialMemory, maximum:data.maxMemory});
    MainModule({
      wasmBinary: Uint8Array.from(atob(WASM_DATA), c => c.charCodeAt(0)),
      wasmMemory: memory, inputFiles:data.inputFiles, arguments:data.args,
      print(text) { stdout += text + '\\n'; },
      printErr(text) { stderr += text + '\\n'; },
      onExit:finish, onAbort(reason) { if (!settled) { settled = true; reject(new Error('XML validator failed: ' + reason)); } },
      locateFile(path) { return path; }
    }).catch(error => { if (!settled) { settled = true; reject(error instanceof Error ? error : new Error(String(error))); } });
  });
}
window.DdiXmllintStandalone = {validateXML, validateXMLMain, memoryPages};
'''.replace('WASM_DATA', json.dumps(wasm))
output = '/* Generated from xmllint-wasm 5.3.0; license in vendor/COPYING. */\n(function () {\nconst workerUrl = URL.createObjectURL(new Blob([' + json.dumps(worker, ensure_ascii=True) + '], {type: "text/javascript"}));\n' + main_module + '\n' + index + main_runner + '\n})();\n'
path = vendor / 'xmllint-standalone.js'
parser=argparse.ArgumentParser();parser.add_argument('--check', action='store_true');args=parser.parse_args()
if args.check:
    if not path.exists() or path.read_text(encoding='utf-8') != output:
        raise SystemExit('Standalone xmllint bundle is stale')
else:
    path.write_text(output,encoding='utf-8')
