const fs = require('fs');
const file = 'testing/test-cases.md';
let text = fs.readFileSync(file, 'utf8');

// Read each "## TC-xxx" section
const results = {};
for (const part of text.split(/\n(?=## TC-\d+:)/)) {
  const id = (part.match(/^## (TC-\d+):/) || [])[1];
  if (!id) continue;
  const r = part.match(/\*\*Result:\*\*[ \t]*(Pass|Fail)/i);
  const b = part.match(/\*\*Bug:\*\*[ \t]*(\S+)/);
  results[id] = {
    result: r ? r[1][0].toUpperCase() + r[1].slice(1).toLowerCase() : '',
    bug: b ? b[1] : ''
  };
}

// Update the summary table rows
text = text.replace(/^\| (TC-\d+) \| ([^|]*?) \|[^|]*\|[^|]*\|$/gm, (line, id, name) => {
  const r = results[id];
  return r ? `| ${id} | ${name} | ${r.result} | ${r.bug} |` : line;
});

// Update the counts
const all = Object.values(results);
const passed = all.filter(v => v.result === 'Pass').length;
const failed = all.filter(v => v.result === 'Fail').length;
text = text
  .replace(/- Total: \d+/, `- Total: ${all.length}`)
  .replace(/- Passed: \d+/, `- Passed: ${passed}`)
  .replace(/- Failed: \d+/, `- Failed: ${failed}`);

fs.writeFileSync(file, text);
console.log(`Summary updated: ${passed} passed, ${failed} failed, ${all.length - passed - failed} not run`);