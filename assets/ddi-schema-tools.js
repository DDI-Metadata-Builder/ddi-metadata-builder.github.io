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
  const ruleForChild = (definition, child) => rulesFor(definition).find(rule => rule.element === keyForNode(child));
  const knownAttributesFor = definition => definition && definition.attributes || [];
  const attributeRule = (definition, attribute) => knownAttributesFor(definition).find(rule => rule.name === keyForAttribute(attribute));
  const countChildren = (parent, key) => [...parent.children].filter(child => keyForNode(child) === key).length;
  // A leaf's occurrence is multiplied by enclosing particles. In particular,
  // concept/citation inside a repeated choice is repeatable despite leaf max=1.
  const effectiveMaximum = rule => (rule.groups || []).reduce((max, group) =>
    max === 'unbounded' || group.maxOccurs === 'unbounded' ? 'unbounded' : max * group.maxOccurs, rule.maxOccurs);
  const maxReached = (parent, rule) => effectiveMaximum(rule) !== 'unbounded' && countChildren(parent, rule.element) >= effectiveMaximum(rule);

  function choiceMaxReached(parent, definition, candidate) {
    const rules = rulesFor(definition);
    return (candidate.groups || []).filter(group => group.kind === 'choice' && group.maxOccurs !== 'unbounded').some(group => {
      const alternatives = rules.filter(rule => (rule.groups || []).some(item => item.id === group.id)).map(rule => rule.element).filter(Boolean);
      const count = [...parent.children].filter(child => alternatives.includes(keyForNode(child))).length;
      const ancestors = (candidate.groups || []).slice(0, candidate.groups.indexOf(group));
      return ancestors.every(ancestor => ancestor.maxOccurs === 1) && count >= group.maxOccurs;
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

  function acceptsNamespace(constraint, namespace, targetNamespace) {
    return constraint.split(/\s+/).some(value => value === namespace ||
      value === '##any' ||
      (value === '##targetNamespace' && namespace === targetNamespace) ||
      (value === '##local' && !namespace) ||
      (value === '##other' && namespace && namespace !== targetNamespace));
  }

  function matchesContent(content, children, targetNamespace) {
    const memo = new Map();
    const length = children.length;

    function matchOnce(particle, start) {
      if (particle.kind === 'element' || particle.kind === 'any') {
        const child = children[start];
        const matches = child && (particle.kind === 'element' ? child.key === particle.element :
          acceptsNamespace(particle.namespace, child.namespace, targetNamespace));
        return matches ? [start + 1] : [];
      }
      if (particle.kind === 'choice') {
        return particle.children.flatMap(branch => [...match(branch, start)]);
      }
      let positions = new Set([start]);
      for (const member of particle.children) {
        positions = new Set([...positions].flatMap(position => [...match(member, position)]));
        if (!positions.size) break;
      }
      return positions;
    }

    // Each position records how many children a valid occurrence can consume.
    // Keep alternative paths until the surrounding sequence or choice resolves them.
    function match(particle, start) {
      if (!memo.has(particle)) memo.set(particle, new Map());
      const byStart = memo.get(particle);
      if (byStart.has(start)) return byStart.get(start);
      const { minOccurs, maxOccurs } = particle;
      const accepted = new Set(minOccurs === 0 ? [start] : []);
      let positions = new Set([start]);
      for (let count = 1; positions.size && (maxOccurs === 'unbounded' || count <= maxOccurs); count++) {
        const next = new Set([...positions].flatMap(position => [...matchOnce(particle, position)]));
        const stable = next.size === positions.size && [...next].every(position => positions.has(position));
        if (count >= minOccurs || stable) for (const position of next) accepted.add(position);
        if (stable) break; // A nullable particle can repeat without consuming children.
        positions = next;
      }
      byStart.set(start, accepted);
      return accepted;
    }

    return match(content, 0).has(length);
  }

  function validate(schema, documentXml, options = {}) {
    const errors = [];
    const warnings = [];
    const localNameFallback = Boolean(options.localNameFallback);
    const root = documentXml && documentXml.documentElement;
    if (!root) return { errors: ['The XML document has no root element.'], warnings };
    if (keyForNode(root) !== schema.rootElement && !localNameFallback) errors.push('Root element must be ' + labelForKey(schema.rootElement) + '.');
    const documentNamespace = root.namespaceURI || '';
    const validationKey = node => localNameFallback && (node.namespaceURI || '') === documentNamespace
      ? `{${schema.targetNamespace}}${node.localName}` : keyForNode(node);

    function visit(node, path, localDefinition = null) {
      const definition = localDefinition || schemaElement(schema, validationKey(node));
      if (!definition) {
        warnings.push(path + ': no declaration was found in the generated schema metadata; the node is preserved unchanged.');
        return;
      }
      const attributes = [...node.attributes];
      for (const attribute of attributes) {
        if (!attributeRule(definition, attribute) && attribute.namespaceURI !== 'http://www.w3.org/2000/xmlns/' && !(attribute.namespaceURI === 'http://www.w3.org/2001/XMLSchema-instance' && attribute.localName === 'schemaLocation')) {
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
      const rules = rulesFor(definition);
      const targetNamespace = parseKey(validationKey(node)).namespace;
      const byKey = new Map(rules.filter(rule => rule.element).map(rule => [rule.element, rule]));
      const wildcards = rules.filter(rule => rule.any);
      const children = [...node.children].map(child => {
        const key = validationKey(child);
        const namespace = parseKey(key).namespace;
        const rule = byKey.get(key);
        if (!rule && !wildcards.some(wildcard => acceptsNamespace(wildcard.any, namespace, targetNamespace))) {
          warnings.push(path + '/' + child.localName + ': child is not represented by this generated metadata and is preserved unchanged.');
          return { node: child, key, namespace, known: false };
        }
        return { node: child, key, namespace, known: true, rule };
      });
      if (definition.content && rules.some(rule => rule.groups?.some(group => group.kind === 'group'))) {
        if (!matchesContent(definition.content, children.filter(child => child.known), targetNamespace)) {
          errors.push(path + ': child elements do not match the permitted order or occurrence counts.');
        }
      } else {
        checkDirectChildren(rules, children, path);
      }
      const simple = definition.simpleType;
      if (!children.length && simple && simple.enumeration && node.textContent.trim() && !simple.enumeration.includes(node.textContent.trim())) {
        errors.push(path + ': text value is not an allowed enumeration value.');
      }
      children.forEach(({ node: child, rule }, index) => visit(child, path + '/' + child.localName + '[' + (index + 1) + ']', rule?.localDefinition));
    }

    function checkDirectChildren(rules, children, path) {
      const positions = new Map(rules.filter(rule => rule.element).map((rule, index) => [rule.element, index]));
      let previousPosition = -1, previousRule = null;
      for (const { node: child, rule: childRule } of children) {
        if (childRule) {
          const position = positions.get(childRule.element);
          const repeatedChoice = previousRule && (childRule.groups || []).some(group => group.kind === 'choice' && group.maxOccurs === 'unbounded' && (previousRule.groups || []).some(other => other.id === group.id));
          if (position < previousPosition && !repeatedChoice) errors.push(path + ': child order is invalid near <' + child.localName + '>.');
          previousPosition = position;
          previousRule = childRule;
        }
      }
      for (const rule of rules.filter(rule => rule.element)) {
        const count = children.filter(child => child.key === rule.element).length;
        if (count < rule.minOccurs) errors.push(path + ': ' + labelForKey(rule.element) + ' requires at least ' + rule.minOccurs + ' occurrence(s).');
        if (effectiveMaximum(rule) !== 'unbounded' && count > effectiveMaximum(rule)) errors.push(path + ': ' + labelForKey(rule.element) + ' permits at most ' + effectiveMaximum(rule) + ' occurrence(s).');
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
        // Counting child elements only models a choice whose alternatives are
        // direct elements and which is not inside an optional/repeating group.
        // Nested sequences and repeated ancestors represent occurrences of a
        // particle, not individual child elements; guessing here produces
        // false errors (for example, optional inline links and otherMat).
        const members = rules.filter(rule => (rule.groups || []).some(item => item.id === group.id));
        const canCount = members.every(rule => {
          const groups = rule.groups || [], index = groups.findIndex(item => item.id === group.id);
          return index === groups.length - 1 && groups.slice(0, index).every(parent => parent.minOccurs > 0 && parent.maxOccurs === 1);
        });
        if (!canCount) continue;
        const count = children.filter(child => elements.includes(child.key)).length;
        if (count < group.minOccurs) errors.push(path + ': a choice group requires at least ' + group.minOccurs + ' occurrence(s).');
        if (group.maxOccurs !== 'unbounded' && count > group.maxOccurs) errors.push(path + ': a choice group permits at most ' + group.maxOccurs + ' occurrence(s).');
      }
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
