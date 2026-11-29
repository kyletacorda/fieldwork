// Static release checks for the dependency-free client.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const dist = path.resolve(__dirname,'../dist');
const files = fs.readdirSync(dist);
for (const file of files) {
  const body = fs.readFileSync(path.join(dist,file),'utf8');
  assert.ok(/\.(js|html|css)$/.test(file),'Unexpected public asset: '+file);
  if (file.endsWith('.js')) new vm.Script(body,{filename:file});
  if (file.endsWith('.html')) {
    const ids = [...body.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,'Duplicate element ID in '+file);
    for (const [,ref] of body.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
      if (!ref.startsWith('https://')) assert.ok(files.includes(ref),'Missing '+ref);
    }
  }
}
console.log('Public asset allowlist, local links, HTML IDs and JavaScript syntax passed.');

