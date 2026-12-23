/*
 * DDI Codebook Studio — imported XML document support
 *
 * This browser-only module keeps an imported XML Document authoritative.  The
 * form uses the small field map below as a view into that document; it does
 * not reconstruct imported XML from form values.
 */
(function attachDdiXmlDocument(global) {
  'use strict';

  const DDI_26_NAMESPACE = 'ddi:codebook:2_6';

  const fieldBindings = Object.freeze({
    docIdAgency: { path: ['docDscr', 'citation', 'titlStmt', 'IDNo'], attribute: 'agency' },
    docContact: { path: ['docDscr', 'citation', 'distStmt', 'contact'] },
    docPlace: { path: ['docDscr', 'citation', 'prodStmt', 'prodPlac'] },
    docId: { path: ['docDscr', 'citation', 'titlStmt', 'IDNo'] },
    docDistDate: { path: ['docDscr', 'citation', 'distStmt', 'distDate'], dateValue: true },
    docVerResp: { path: ['docDscr', 'citation', 'verStmt', 'verResp'] },
    docBiblCit: { path: ['docDscr', 'citation', 'biblCit'] },
    docSoftware: { path: ['docDscr', 'citation', 'prodStmt', 'software'] },
    docNotes: { path: ['docDscr', 'notes'] },

    docTitleLang: { path: ['docDscr', 'citation', 'titlStmt', 'titl'], attribute: 'xml:lang', namespace: 'http://www.w3.org/XML/1998/namespace' },
    docTitle: { path: ['docDscr', 'citation', 'titlStmt', 'titl'] },
    docSubtitle: { path: ['docDscr', 'citation', 'titlStmt', 'subTitl'] },
    docAltTitle: { path: ['docDscr', 'citation', 'titlStmt', 'altTitl'] },
    docProducer: { path: ['docDscr', 'citation', 'prodStmt', 'producer'] },
    docDate: { path: ['docDscr', 'citation', 'prodStmt', 'prodDate'], dateValue: true },
    docLanguage: { path: ['docDscr', 'citation', 'prodStmt', 'language'], attribute: 'languageCode' },
    docVersion: { path: ['docDscr', 'citation', 'verStmt', 'version'] },
    author: { path: ['docDscr', 'citation', 'rspStmt', 'AuthEnty'] },
    authorAffiliation: { path: ['docDscr', 'citation', 'rspStmt', 'AuthEnty'], attribute: 'affiliation' },
    distributor: { path: ['docDscr', 'citation', 'distStmt', 'distrbtr'] },
    contactEmail: { path: ['docDscr', 'citation', 'distStmt', 'contact'], attribute: 'email' },
    copyright: { path: ['docDscr', 'citation', 'prodStmt', 'copyright'] },
    license: { path: ['docDscr', 'citation', 'prodStmt', 'license'] },
    studyTitle: { path: ['stdyDscr', 'citation', 'titlStmt', 'titl'] },
    studyId: { path: ['stdyDscr', 'citation', 'titlStmt', 'IDNo'] },
    studyIdAgency: { path: ['stdyDscr', 'citation', 'titlStmt', 'IDNo'], attribute: 'agency' },
    abstract: { path: ['stdyDscr', 'stdyInfo', 'abstract'] },
    dataKind: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'dataKind'] },
    universe: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'universe'] },
    timePeriod: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'timePrd'] },
    geographic: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'geogCover'] },
    nation: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'nation'] },
    geographicUnit: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'geogUnit'] },
    analysisUnit: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'anlyUnit'] },
    collectionDate: { path: ['stdyDscr', 'stdyInfo', 'sumDscr', 'collDate'] },
    collectionMode: { path: ['stdyDscr', 'method', 'dataColl', 'collMode'] },
    sampling: { path: ['stdyDscr', 'method', 'dataColl', 'sampProc'] },
    methodNotes: { path: ['stdyDscr', 'method', 'dataColl', 'actMin'] },
    timeMethod: { path: ['stdyDscr', 'method', 'dataColl', 'timeMeth'] },
    frequency: { path: ['stdyDscr', 'method', 'dataColl', 'frequenc'] },
    responseRate: { path: ['stdyDscr', 'method', 'anlyInfo', 'respRate'] },
    dataAccess: { path: ['stdyDscr', 'dataAccs', 'setAvail', 'avlStatus'] },
    accessConditions: { path: ['stdyDscr', 'dataAccs', 'useStmt', 'conditions'] },
    embargoDate: { path: ['stdyDscr', 'dataAccs', 'useStmt', 'restrctn'] },
    citationRequirement: { path: ['stdyDscr', 'dataAccs', 'useStmt', 'citReq'] },
    fileName: { path: ['fileDscr', 'fileTxt', 'fileName'] },
    fileType: { path: ['fileDscr', 'fileTxt', 'fileType'] },
    fileDescription: { path: ['fileDscr', 'fileTxt', 'fileCont'] },
    fileNotesUri: { path: ['fileDscr', 'notes', 'ExtLink'], attribute: 'URI' }
  });

  // Orders below are transcribed from the local DDI-Codebook 2.6 schema for
  // the parent elements that the existing form can create.
  const childOrder = Object.freeze({
    codeBook: ['docDscr', 'stdyDscr', 'fileDscr', 'dataDscr', 'otherMat'],
    docDscr: ['citation', 'guide', 'docStatus', 'docSrc', 'controlledVocabUsed', 'notes'],
    citation: ['titlStmt', 'rspStmt', 'prodStmt', 'distStmt', 'serStmt', 'verStmt', 'biblCit', 'holdings', 'notes'],
    titlStmt: ['titl', 'subTitl', 'altTitl', 'parTitl', 'IDNo'],
    rspStmt: ['AuthEnty', 'othId'],
    prodStmt: ['language', 'producer', 'copyright', 'license', 'prodDate', 'prodPlac', 'software', 'fundAg', 'grantNo'],
    distStmt: ['distrbtr', 'contact', 'depositr', 'depDate', 'distDate'],
    verStmt: ['version', 'verResp', 'notes'],
    stdyDscr: ['citation', 'studyAuthorization', 'stdyInfo', 'studyDevelopment', 'method', 'dataAccs', 'metadataAccs', 'othrStdyMat', 'notes'],
    stdyInfo: ['studyBudget', 'subject', 'abstract', 'sumDscr', 'qualityStatement', 'notes', 'exPostEvaluation'],
    sumDscr: ['timePrd', 'collDate', 'nation', 'geogCover', 'geogUnit', 'geoBndBox', 'boundPoly', 'anlyUnit', 'universe', 'dataKind', 'generalDataFormat'],
    method: ['dataColl', 'notes', 'anlyInfo', 'stdyClas', 'dataProcessing', 'codingInstructions'],
    dataColl: ['timeMeth', 'dataCollector', 'collectorTraining', 'frequenc', 'sampProc', 'sampleFrame', 'targetSampleSize', 'deviat', 'collMode', 'resInstru', 'instrumentDevelopment', 'sources', 'collSitu', 'actMin', 'ConOps', 'weight', 'cleanOps'],
    anlyInfo: ['respRate', 'EstSmpErr', 'dataAppr'],
    dataAccs: ['typeOfAccess', 'setAvail', 'license', 'useStmt', 'notes'],
    setAvail: ['typeOfSetAvailability', 'accsPlac', 'origArch', 'avlStatus', 'collSize', 'complete', 'fileQnty', 'notes'],
    useStmt: ['confDec', 'specPerm', 'restrctn', 'contact', 'citReq', 'deposReq', 'conditions', 'disclaimer'],
    fileDscr: ['fileTxt', 'fileDerivation', 'locMap', 'notes'],
    fileTxt: ['fileName', 'fileCitation', 'dataFingerprint', 'fileCont', 'fileStrc', 'dimensns', 'fileType', 'format', 'filePlac', 'dataChck', 'ProcStat', 'dataMsng', 'software', 'verStmt'],
    dataDscr: ['varGrp', 'nCubeGrp', 'var', 'nCube', 'notes'],
    var: ['location', 'labl', 'imputation', 'security', 'embargo', 'respUnit', 'anlysUnit', 'qstn', 'valrng', 'invalrng', 'undocCod', 'universe', 'TotlResp', 'sumStat', 'txt', 'stdCatgry', 'catgryGrp', 'catgry', 'codInstr', 'verStmt', 'concept', 'derivation', 'varFormat', 'geoMap', 'catLevel', 'notes'],
    catgry: ['catValu', 'labl', 'txt', 'catStat', 'mrow'],
    notes: ['ExtLink', 'Link']
  });

  const variableBindings = Object.freeze({
    label: { path: ['labl'] },
    description: { path: ['txt'] },
    question: { path: ['qstn'] },
    formatType: { path: ['varFormat'], attribute: 'type' },
    notesUri: { path: ['notes', 'ExtLink'], attribute: 'URI' }
  });

  const categoryBindings = Object.freeze({
    value: { path: ['catValu'] },
    label: { path: ['labl'] }
  });

  const fileBindings = Object.freeze({
    name: { path: ['fileTxt', 'fileName'] },
    type: { path: ['fileTxt', 'fileType'] },
    description: { path: ['fileTxt', 'fileCont'] },
    notesUri: { path: ['notes', 'ExtLink'], attribute: 'URI' }
  });

  const directChild = (parent, name) => parent && [...parent.children].find(node => node.localName === name);
  const directChildren = (parent, name) => parent ? [...parent.children].filter(node => node.localName === name) : [];
  const asText = value => value == null ? '' : String(value);
  const belongsToState = (state, node) => Boolean(node && state && node.ownerDocument === state.document && node.parentNode);
  const elementKey = node => node ? `{${node.namespaceURI || ''}}${node.localName}` : '';
  const parseKey = key => {
    const match = /^\{(.*)\}(.+)$/.exec(key || '');
    return match ? { namespace: match[1], localName: match[2] } : { namespace: '', localName: key || '' };
  };

  function rootFor(state) {
    return state && state.document && state.document.documentElement;
  }

  function createElement(state, name) {
    const root = rootFor(state);
    const documentXml = state.document;
    if (!root.namespaceURI) return documentXml.createElement(name);
    const qualifiedName = root.prefix ? root.prefix + ':' + name : name;
    return documentXml.createElementNS(root.namespaceURI, qualifiedName);
  }

  function createSchemaElement(state, schemaKey) {
    const { namespace, localName } = parseKey(schemaKey);
    const root = rootFor(state);
    if (!namespace) return state.document.createElement(localName);
    const prefix = (root && (root.lookupPrefix(namespace) || (root.namespaceURI === namespace ? root.prefix : ''))) || '';
    return state.document.createElementNS(namespace, prefix ? prefix + ':' + localName : localName);
  }

  function insertInOrder(state, parent, node) {
    const order = childOrder[parent.localName];
    if (!order) {
      parent.appendChild(node);
      return node;
    }
    const index = order.indexOf(node.localName);
    if (index < 0) {
      parent.appendChild(node);
      return node;
    }
    const before = [...parent.children].find(child => {
      const childIndex = order.indexOf(child.localName);
      return childIndex > index;
    });
    parent.insertBefore(node, before || null);
    return node;
  }

  function ensurePath(state, start, path) {
    let node = start;
    for (const name of path) {
      let next = directChild(node, name);
      if (!next) {
        next = createElement(state, name);
        insertInOrder(state, node, next);
      }
      node = next;
    }
    return node;
  }

  function findPath(start, path) {
    let node = start;
    for (const name of path) {
      node = directChild(node, name);
      if (!node) return null;
    }
    return node;
  }

  function setNodeValue(state, start, binding, value) {
    if (!state || !start || !binding) return false;
    const valueText = asText(value);
    let node = findPath(start, binding.path);
    if (!node && !valueText) return false;
    if (!node) node = ensurePath(state, start, binding.path);
    if (binding.dateValue) {
      if (valueText) node.setAttribute('date', valueText);
      else node.removeAttribute('date');
      node.textContent = valueText;
    } else if (binding.attribute) {
      if (binding.namespace) {
        if (valueText) node.setAttributeNS(binding.namespace, binding.attribute, valueText);
        else node.removeAttributeNS(binding.namespace, binding.attribute.split(':').pop());
      } else if (valueText) node.setAttribute(binding.attribute, valueText);
      else node.removeAttribute(binding.attribute);
    } else if (node.textContent !== valueText) {
      // Editing a displayed text field intentionally replaces that field's
      // content; untouched mixed content elsewhere stays in the DOM.
      if (binding.path[0] === 'stdyDscr' && node.children.length) {
        // Study controls edit only the direct description, retaining concepts,
        // citations and imported mixed-content children in their original order.
        [...node.childNodes].filter(child => child.nodeType === 3 || child.nodeType === 4).forEach(child => child.remove());
        if (valueText) node.insertBefore(node.ownerDocument.createTextNode(valueText), node.firstChild);
      } else node.textContent = valueText;
    }
    return true;
  }

  function parse(content) {
    const documentXml = new DOMParser().parseFromString(content, 'application/xml');
    if (documentXml.getElementsByTagName('parsererror').length) throw new Error('XML parsing failed.');
    const root = documentXml.documentElement;
    if (!root || root.localName !== 'codeBook') { const books=[...documentXml.getElementsByTagNameNS('*','codeBook')]; if(books.length) throw new Error('This OAI-PMH response contains '+books.length+' codeBook records; import a single codeBook XML file.'); throw new Error('Expected a DDI <codeBook> document.'); }
    const namespace = root.namespaceURI || '';
    const version = root.getAttribute('version') || '';
    const namespaceVersion = /^ddi:codebook:2_([0-5])$/.exec(namespace);
    const legacyVersion = namespaceVersion ? '2.' + namespaceVersion[1] : (!namespace && /^2\.[0-5]$/.test(version) ? version : '');
    const declaration = (String(content).match(/^\uFEFF?\s*(<\?xml\s[\s\S]*?\?>)/i) || [])[1] || '';
    return {
      document: documentXml,
      declaration,
      namespace,
      legacyVersion,
      isLegacyDdi: Boolean(legacyVersion),
      isDdi26: root.namespaceURI === DDI_26_NAMESPACE && root.getAttribute('version') === '2.6',
      isDdi25: root.namespaceURI === 'ddi:codebook:2_5' && root.getAttribute('version') === '2.5'
    };
  }

  function serialize(state) {
    if (!state || !state.document) return '';
    const xml = new XMLSerializer().serializeToString(state.document);
    return state.declaration && !/^\s*<\?xml\b/i.test(xml) ? state.declaration + '\n' + xml : xml;
  }

  function readField(state, key) {
    const binding = fieldBindings[key];
    const root = rootFor(state);
    const node = binding && findPath(root, binding.path);
    if (!node) return '';
    if (binding.dateValue) return node.getAttribute('date') || node.textContent.trim();
    if (!binding.attribute && binding.path[0] === 'stdyDscr' && node.children.length) {
      return [...node.childNodes].filter(child => child.nodeType === 3 || child.nodeType === 4).map(child => child.nodeValue).join('').trim();
    }
    return binding.attribute ? node.getAttribute(binding.attribute) || '' : node.textContent.trim();
  }

  function updateField(state, key, value) {
    const binding = fieldBindings[key];
    return setNodeValue(state, rootFor(state), binding, value);
  }

  function readFiles(state) {
    return directChildren(rootFor(state), 'fileDscr').map(node => {
      const read = key => {
        const binding = fileBindings[key];
        const target = findPath(node, binding.path);
        if (!target) return '';
        return binding.attribute ? target.getAttribute(binding.attribute) || '' : target.textContent.trim();
      };
      return { name: read('name'), type: read('type'), description: read('description'), notesUri: read('notesUri'), xmlNode: node };
    });
  }

  function ensureFile(state, file) {
    if (!state || !file) return null;
    if (belongsToState(state, file.xmlNode)) return file.xmlNode;
    if (!Object.keys(fileBindings).some(key => asText(file[key]).trim())) return null;
    const node = createElement(state, 'fileDscr');
    insertInOrder(state, rootFor(state), node);
    file.xmlNode = node;
    Object.keys(fileBindings).forEach(key => {
      if (asText(file[key]).trim()) setNodeValue(state, node, fileBindings[key], file[key]);
    });
    return node;
  }

  function updateFile(state, file, key) {
    const node = ensureFile(state, file);
    if (!node || !fileBindings[key]) return false;
    return setNodeValue(state, node, fileBindings[key], file[key]);
  }

  function bindVariables(state, variables) {
    if (!state || !state.document) return;
    const sourceVariables = [...state.document.getElementsByTagName('*')]
      .filter(node => node.localName === 'var' && node.getAttribute('name'));
    variables.forEach((variable, index) => {
      const varNode = sourceVariables[index];
      if (!varNode) return;
      variable.xmlNode = varNode;
      const categoryNodes = directChildren(varNode, 'catgry');
      (variable.categories || []).forEach((category, categoryIndex) => {
        category.xmlNode = categoryNodes[categoryIndex] || null;
      });
    });
  }

  function writeVariableField(state, variable, node, key) {
    if (key === 'name') {
      node.setAttribute('name', asText(variable.name));
      return;
    }
    setNodeValue(state, node, variableBindings[key], variable[key]);
  }

  function ensureVariable(state, variable) {
    if (!state || !variable) return null;
    if (belongsToState(state, variable.xmlNode)) return variable.xmlNode;
    if (!asText(variable.name).trim()) return null;
    const root = rootFor(state);
    let dataDescription = directChild(root, 'dataDscr');
    if (!dataDescription) dataDescription = ensurePath(state, root, ['dataDscr']);
    const node = createElement(state, 'var');
    node.setAttribute('name', asText(variable.name));
    insertInOrder(state, dataDescription, node);
    variable.xmlNode = node;
    Object.keys(variableBindings).forEach(key => {
      if (asText(variable[key])) writeVariableField(state, variable, node, key);
    });
    (variable.categories || []).forEach(category => {
      if (asText(category.value) || asText(category.label)) {
        updateCategory(state, variable, category, 'value');
        updateCategory(state, variable, category, 'label');
      }
    });
    return node;
  }

  function updateVariable(state, variable, key) {
    const node = ensureVariable(state, variable);
    if (!node) return false;
    writeVariableField(state, variable, node, key);
    return true;
  }

  function ensureCategory(state, variable, category) {
    if (belongsToState(state, category.xmlNode)) return category.xmlNode;
    if (!asText(category.value) && !asText(category.label)) return null;
    const varNode = ensureVariable(state, variable);
    if (!varNode) return null;
    const node = createElement(state, 'catgry');
    insertInOrder(state, varNode, node);
    category.xmlNode = node;
    return node;
  }

  function updateCategory(state, variable, category, key) {
    const node = ensureCategory(state, variable, category);
    if (!node) return false;
    setNodeValue(state, node, categoryBindings[key], category[key]);
    return true;
  }

  function removeNode(node) {
    if (node && node.parentNode) node.parentNode.removeChild(node);
  }

  function insertSchemaChild(parent, node, orderedKeys) {
    const index = orderedKeys.indexOf(elementKey(node));
    if (index < 0) {
      parent.appendChild(node);
      return node;
    }
    const before = [...parent.children].find(child => {
      const childIndex = orderedKeys.indexOf(elementKey(child));
      return childIndex > index;
    });
    parent.insertBefore(node, before || null);
    return node;
  }

  function setLeafText(node, value) {
    if (!node || node.children.length) return false;
    const next = asText(value);
    if (node.textContent !== next) node.textContent = next;
    return true;
  }

  function setSchemaAttribute(state, node, schemaKey, value, keepEmpty = false) {
    if (!node) return false;
    const { namespace, localName } = parseKey(schemaKey);
    const next = asText(value);
    if (!namespace) {
      if (next || keepEmpty) node.setAttribute(localName, next);
      else node.removeAttribute(localName);
      return true;
    }
    const root = rootFor(state);
    const prefix = namespace === XML ? 'xml' : (node.lookupPrefix(namespace) || (root && root.lookupPrefix(namespace)) || '');
    const qualifiedName = prefix ? prefix + ':' + localName : localName;
    if (next || keepEmpty) node.setAttributeNS(namespace, qualifiedName, next);
    else node.removeAttributeNS(namespace, localName);
    return true;
  }

  function cleanVariables(variables) {
    return (variables || []).map(variable => ({
      name: asText(variable.name),
      label: asText(variable.label),
      description: asText(variable.description),
      formatType: asText(variable.formatType),
      notesUri: asText(variable.notesUri),
      question: asText(variable.question),
      categories: (variable.categories || []).map(category => ({ value: asText(category.value), label: asText(category.label) }))
    }));
  }

  function cleanFiles(files) {
    return (files || []).map(file => ({
      name: asText(file.name),
      type: asText(file.type),
      description: asText(file.description),
      notesUri: asText(file.notesUri)
    }));
  }

  global.DdiXmlDocument = Object.freeze({
    DDI_26_NAMESPACE,
    fieldBindings,
    parse,
    serialize,
    readField,
    updateField,
    readFiles,
    updateFile,
    bindVariables,
    updateVariable,
    updateCategory,
    removeNode,
    elementKey,
    parseKey,
    createSchemaElement,
    insertSchemaChild,
    setLeafText,
    setSchemaAttribute,
    cleanFiles,
    cleanVariables
  });
}(window));
