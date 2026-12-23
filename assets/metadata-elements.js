/* The editor and this reference share the profile generated from profiles/*.md. */
(function () {
  'use strict';
  const profile = window.DdiUnifiedProfile.render;
  const modules = [
    ['Document description', profile.document],
    ['Study description', profile.study],
    ['File description', profile.remaining.file],
    ['Data description', profile.remaining.data],
    ['Other material', profile.remaining.material]
  ];
  const body = document.querySelector('#profile-fields');
  for (const [label, module] of modules) {
    const heading = document.createElement('tr');
    heading.className = 'group';
    const cell = document.createElement('th');
    cell.colSpan = 3;
    cell.scope = 'colgroup';
    cell.textContent = label;
    heading.append(cell);
    body.append(heading);
    for (const field of module.fields.filter(item => item.requirement && item.requirement !== 'Structural')) {
      const row = document.createElement('tr');
      const path = field.path.replace(/^\/codeBook\//, '') + (field.attribute ? '/@' + field.attribute : '');
      const attributes = field.attributes.length ? '  (' + field.attributes.map(name => '@' + name).join(', ') + ')' : '';
      const mode = field.modes.includes('simple') ? 'Simple and Comprehensive' : 'Comprehensive';
      for (const value of [field.label, path + attributes, field.requirement + ' · ' + mode]) {
        const td = document.createElement('td');
        td.textContent = value;
        row.append(td);
      }
      body.append(row);
    }
  }
}());
