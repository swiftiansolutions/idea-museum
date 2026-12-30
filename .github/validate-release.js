'use strict';

// Compare committed Git objects, independent of checkout line endings.
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { isDeepStrictEqual } = require('node:util');

const surfaces = ['canonical', 'codex', 'claude-code', 'cowork', 'chatgpt-chat'];
const catalogue = 'releases.json';
const legacy = new Set(['4', '5']);

function requireValid(ok, reason) {
  if (!ok) throw new Error(reason);
}

function snapshot(commit) {
  requireValid(/^[a-f0-9]{40}$/.test(commit), 'Expected a full commit SHA');
  const git = (...args) => execFileSync('git', args, { maxBuffer: 32 * 1024 * 1024 });
  const tree = git('ls-tree', '-r', '-z', commit + ':protocols/agent').toString();
  const files = new Map();
  for (const row of tree.split('\0').filter(Boolean)) {
    const match = /^100644 blob ([a-f0-9]{40})\t([\w./-]+)$/.exec(row);
    requireValid(match, 'Unexpected file mode or path in ' + JSON.stringify(row));
    files.set(match[2], match[1]);
  }
  return { files, read: name => git('cat-file', 'blob', files.get(name)) };
}

function version(value) {
  requireValid(typeof value === 'string' && /^(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$/.test(value)
    && value.split('.').every(n => Number.isSafeInteger(Number(n))), 'Invalid version ' + value);
  return value;
}

function json(tree, name) {
  requireValid(tree.files.has(name), 'Missing ' + name);
  try { return JSON.parse(tree.read(name).toString().replace(/^\uFEFF/, '')); }
  catch { throw new Error('Cannot read JSON in ' + name); }
}

function validate(base, next) {
  const before = json(base, catalogue);
  const after = json(next, catalogue);
  requireValid(after.formatVersion === 1 && Array.isArray(after.releases) && after.releases.length,
    'Expected a nonempty format 1 release list');

  const listed = new Map();
  const expected = new Set([catalogue]);
  let count = 0;
  for (const entry of after.releases) {
    const v = version(entry.version);
    requireValid(entry.path === v && !listed.has(v), 'Duplicate version or wrong path for ' + v);
    listed.set(v, entry);
    requireValid(entry.museum && Object.keys(entry.museum).join() === 'minimum', 'Expected museum.minimum for ' + v);
    const minimum = version(entry.museum.minimum);
    const root = v + '/';
    const manifest = json(next, root + 'bundle-manifest.json');
    requireValid(manifest.bundleVersion === v && manifest.protocolMajor === Number(v.split('.')[0]),
      'Manifest version mismatch for ' + v);
    expected.add(root + 'README.md');
    expected.add(root + 'bundle-manifest.json');
    for (const surface of surfaces) {
      const rows = manifest[surface];
      requireValid(Array.isArray(rows) && rows.length, 'Missing manifest section ' + root + surface);
      for (const { path, sha256 } of rows) {
        const name = root + surface + '/' + path;
        requireValid(typeof path === 'string' && path.split('/').every(part =>
          /^[\w.-]+$/.test(part) && part !== '.' && part !== '..') && !expected.has(name),
          'Invalid or duplicate path ' + name);
        expected.add(name);
        requireValid(next.files.has(name), 'Missing ' + name);
        requireValid(createHash('sha256').update(next.read(name)).digest('hex') === sha256,
          'SHA-256 mismatch for ' + name);
        count++;
      }
    }
    function declaration(file, pattern, value) {
      const name = root + 'canonical/' + file;
      requireValid(expected.has(name), 'Missing declaration file in manifest ' + name);
      const matches = [...next.read(name).toString().matchAll(pattern)];
      requireValid(matches.length === 1 && matches[0][1] === value, 'Expected ' + value + ' in ' + name);
    }
    declaration('AGENTS.md', /Minimum museum software: \*\*([^*\n]+)\*\*/g, minimum);
    declaration('AGENTS.md', /working from set \*\*([^*\n]+)\*\*/g, v);
    declaration('skills/idea-museum-curator/SKILL.md', /belongs to set \*\*([^*\n]+)\*\*/g, v);
    declaration('VERSION', /^\s*(\S+)\s*$/g, v);
  }

  for (const old of before.releases) {
    requireValid(isDeepStrictEqual(old, listed.get(old.version)), 'Published entry changed or removed ' + old.version);
  }
  for (const v of listed.keys()) {
    if (before.releases.some(old => old.version === v)) continue;
    for (const old of before.releases) {
      const parts = old.version.split('.').map(Number);
      const diff = v.split('.').map((n, i) => Number(n) - parts[i]).find(n => n !== 0);
      requireValid(diff > 0, 'New release must follow ' + old.version);
    }
  }
  for (const [name, oid] of base.files) {
    if (name !== catalogue) requireValid(next.files.get(name) === oid, 'Published file changed or removed ' + name);
  }
  for (const name of next.files.keys()) {
    if (legacy.has(name.split('/')[0]) && base.files.has(name)) continue;
    requireValid(expected.has(name), 'Unexpected file ' + name);
  }
  for (const name of expected) requireValid(next.files.has(name), 'Missing ' + name);
  return 'Checked ' + listed.size + ' listed release(s), ' + count + ' hashes and published history.';
}

if (require.main === module) {
  try { console.log(validate(snapshot(process.argv[2]), snapshot(process.argv[3]))); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { validate, snapshot };
