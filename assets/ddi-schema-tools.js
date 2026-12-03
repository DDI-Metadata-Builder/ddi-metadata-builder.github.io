/* Browser helpers for generated DDI-Codebook 2.6 schema metadata. */
(function attachDdiSchemaTools(global) {
  'use strict';

  const scriptUrl = document.currentScript && document.currentScript.src;
  const schemaUrl = new URL('ddi-codebook-2.6-schema.json', scriptUrl || window.location.href).href;
  let schemaPromise;

  const keyForNode = node => node ? `{${node.namespaceURI || ''}}${node.localName}` : '';
  const keyForAttribute = attribute => `{${attribute.namespaceURI || ''}}${attribute.localName}`;
  const parseKey = key => {
    const match = /^\{(.*)\}(.+)$/.exec(key || '');
    return match ? { namespace: match[1], localName: match[2] } : { namespace: '', localName: key || '' };
  };
  const labelForKey = key => {
    const value = parseKey(key);
    return value.namespace ? value.localName + ' · ' + value.namespace : value.localName;
  };
  const schemaElement = (schema, nodeOrKey, localNameFallback = false) => {
    if (!schema) return null;
    const key = nodeOrKey && nodeOrKey.nodeType ? keyForNode(nodeOrKey) : nodeOrKey;
    if (schema.elements[key]) return schema.elements[key];
    if (localNameFallback && nodeOrKey && nodeOrKey.nodeType) {
      return Object.values(schema.elements).find(element => element.namespace === schema.targetNamespace && element.localName === nodeOrKey.localName) || null;
    }
    return null;
  };
  const rulesFor = definition => definition && definition.children || [];
  const ruleForChild = (definition, child, localNameFallback = false) => rulesFor(definition).find(rule => rule.element === keyForNode(child) || (localNameFallback && rule.element && parseKey(rule.element).localName === child.localName));
  const knownAttributesFor = definition => definition && definition.attributes || [];
  const attributeRule = (definition, attribute) => knownAttributesFor(definition).find(rule => rule.name === keyForAttribute(attribute));
  const countChildren = (parent, key, localNameFallback = false) => [...parent.children].filter(child => keyForNode(child) === key || (localNameFallback && parseKey(key).localName === child.localName)).length;
  const maxReached = (parent, rule) => rule.maxOccurs !== 'unbounded' && countChildren(parent, rule.element) >= rule.maxOccurs;

  function choiceMaxReached(parent, definition, candidate) {
    const rules = rulesFor(definition);
    return (candidate.groups || []).filter(group => group.kind === 'choice' && group.maxOccurs !== 'unbounded').some(group => {
      const alternatives = rules.filter(rule => (rule.groups || []).some(item => item.id === group.id)).map(rule => rule.element).filter(Boolean);
      const count = [...parent.children].filter(child => alternatives.includes(keyForNode(child))).length;
      return count >= group.maxOccurs;
    });
  }

  function load() {
    if (!schemaPromise) {
      schemaPromise = global.DdiCodebookSchemaMetadata ? Promise.resolve(global.DdiCodebookSchemaMetadata) : fetch(schemaUrl, { cache: 'no-store' }).then(response => {
        if (!response.ok) throw new Error('Generated DDI schema metadata could not be loaded.');
        return response.json();
      });
    }
    return schemaPromise;
  }

  function supportedChildRules(schema, parent) {
    const definition = schemaElement(schema, parent);
    return rulesFor(definition).filter(rule => rule.element && !maxReached(parent, rule) && !choiceMaxReached(parent, definition, rule));
  }

  function supportedAttributeRules(schema, node) {
    const definition = schemaElement(schema, node);
    return knownAttributesFor(definition).filter(rule => {
      const key = rule.name;
      return ![...node.attributes].some(attribute => keyForAttribute(attribute) === key);
    });
  }

  function orderForParent(schema, parent) {
    return rulesFor(schemaElement(schema, parent)).map(rule => rule.element).filter(Boolean);
  }

  function acceptsAny(rule, child) {
    if (!rule || !rule.any) return false;
    const namespace = child.namespaceURI || '';
    if (rule.any === '##any') return true;
    return rule.any.split(/\s+/).some(value => value === namespace || (value === '##targetNamespace' && namespace === 'ddi:codebook:2_6'));
  }

  function validate(schema, documentXml, options = {}) {
    const errors = [];
    const warnings = [];
    const localNameFallback = Boolean(options.localNameFallback);
    const root = documentXml && documentXml.documentElement;
    if (!root) return { errors: ['The XML document has no root element.'], warnings };
    if (keyForNode(root) !== schema.rootElement && !localNameFallback) errors.push('Root element must be ' + labelForKey(schema.rootElement) + '.');

    function visit(node, path) {
      const definition = schemaElement(schema, node, localNameFallback);
      if (!definition) {
        warnings.push(path + ': no declaration was found in the generated schema metadata; the node is preserved unchanged.');
        return;
      }
      const attributes = [...node.attributes];
      for (const attribute of attributes) {
        if (!attributeRule(definition, attribute) && attribute.namespaceURI !== 'http://www.w3.org/2000/xmlns/') {
          warnings.push(path + '/@' + attribute.name + ': undeclared attribute is preserved unchanged.');
        }
      }
      for (const rule of knownAttributesFor(definition)) {
        const expected = parseKey(rule.name);
        const current = expected.namespace ? node.getAttributeNS(expected.namespace, expected.localName) : node.getAttribute(expected.localName);
        if (rule.use === 'required' && !current) errors.push(path + '/@' + expected.localName + ' is required.');
        if (rule.fixed !== undefined && current && current !== rule.fixed) errors.push(path + '/@' + expected.localName + ' must be ' + JSON.stringify(rule.fixed) + '.');
        if (rule.enumeration && current && !rule.enumeration.includes(current)) errors.push(path + '/@' + expected.localName + ' is not an allowed value.');
      }
      const children = [...node.children];
      const rules = rulesFor(definition);
      const positions = new Map(rules.filter(rule => rule.element).map((rule, index) => [rule.element, index]));
      let previousPosition = -1;
      for (const child of children) {
        const childRule = ruleForChild(definition, child, localNameFallback);
        const anyRule = rules.find(rule => acceptsAny(rule, child));
        if (!childRule && !anyRule) warnings.push(path + '/' + child.localName + ': child is not represented by this generated metadata and is preserved unchanged.');
        if (childRule) {
          const position = positions.get(childRule.element);
          if (position < previousPosition) errors.push(path + ': child order is invalid near <' + child.localName + '>.');
          previousPosition = Math.max(previousPosition, position);
        }
      }
      for (const rule of rules.filter(rule => rule.element)) {
        const count = countChildren(node, rule.element, localNameFallback);
        if (count < rule.minOccurs) errors.push(path + ': ' + labelForKey(rule.element) + ' requires at least ' + rule.minOccurs + ' occurrence(s).');
        if (rule.maxOccurs !== 'unbounded' && count > rule.maxOccurs) errors.push(path + ': ' + labelForKey(rule.element) + ' permits at most ' + rule.maxOccurs + ' occurrence(s).');
      }
      const choiceGroups = new Map();
      for (const rule of rules.filter(rule => rule.element)) {
        for (const group of rule.groups || []) {
          if (group.kind !== 'choice') continue;
          const entry = choiceGroups.get(group.id) || { group, elements: [] };
          entry.elements.push(rule.element);
          choiceGroups.set(group.id, entry);
        }
      }
      for (const { group, elements } of choiceGroups.values()) {
        const count = [...node.children].filter(child => elements.includes(keyForNode(child)) || (localNameFallback && elements.some(element => parseKey(element).localName === child.localName))).length;
        if (count < group.minOccurs) errors.push(path + ': a choice group requires at least ' + group.minOccurs + ' occurrence(s).');
        if (group.maxOccurs !== 'unbounded' && count > group.maxOccurs) errors.push(path + ': a choice group permits at most ' + group.maxOccurs + ' occurrence(s).');
      }
      const simple = definition.simpleType;
      if (!children.length && simple && simple.enumeration && node.textContent.trim() && !simple.enumeration.includes(node.textContent.trim())) {
        errors.push(path + ': text value is not an allowed enumeration value.');
      }
      children.forEach((child, index) => visit(child, path + '/' + child.localName + '[' + (index + 1) + ']'));
    }

    visit(root, '/' + root.localName + '[1]');
    return { errors, warnings };
  }

  global.DdiSchemaTools = Object.freeze({
    schemaUrl,
    load,
    keyForNode,
    keyForAttribute,
    parseKey,
    labelForKey,
    schemaElement,
    ruleForChild,
    supportedChildRules,
    supportedAttributeRules,
    orderForParent,
    validate
  });
}(window));
