'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { validate } = require('./validate-release');

function tree(files = new Map()) {
  return { files, read: path => Buffer.from(files.get(path)) };
}

function addRelease({ files }, v) {
  const list = JSON.parse(files.get('releases.json') || '{"formatVersion":1,"releases":[]}');
  list.releases.push({ version: v, path: v, museum: { minimum: '1.7.1' } });
  files.set('releases.json', JSON.stringify(list));
  const manifest = { bundleVersion: v, protocolMajor: Number(v.split('.')[0]) };
  files.set(v + '/README.md', 'Release notes');
  function add(surface, path, text) {
    files.set(v + '/' + surface + '/' + path, text);
    const sha256 = createHash('sha256').update(text).digest('hex');
    (manifest[surface] ??= []).push({ path, sha256 });
  }
  add('canonical', 'VERSION', v);
  add('canonical', 'AGENTS.md', 'Minimum museum software: **1.7.1**\nworking from set **' + v + '**');
  add('canonical', 'skills/idea-museum-curator/SKILL.md', 'belongs to set **' + v + '**');
  for (const name of ['codex', 'chatgpt-chat', 'claude-code', 'cowork']) add(name, 'example', 'hello');
  files.set(v + '/bundle-manifest.json', JSON.stringify(manifest));
}

const base = tree();
base.files.set('4/legacy', 'original');
addRelease(base, '5.1.0');
function candidate(v = '5.2.0') {
  const next = tree(new Map(base.files));
  addRelease(next, v);
  return next;
}

test('unchanged catalogue and a new release both pass', () => {
  assert.match(validate(base, base), /7 hashes/);
  assert.match(validate(base, candidate()), /14 hashes/);
});
test('rejects a version older than an existing release', () => {
  assert.throws(() => validate(base, candidate('5.0.9')), /must follow/);
});

for (const [name, change, reason] of [
  ['corrupt content', f => f.set('5.2.0/codex/example', 'oops'), /SHA-256 mismatch/],
  ['missing file', f => f.delete('5.2.0/codex/example'), /Missing/],
  ['missing manifest', f => f.delete('5.2.0/bundle-manifest.json'), /Missing/],
  ['extra file', f => f.set('5.2.0/private.txt', 'oops'), /Unexpected/],
  ['old notes edited', f => f.set('5.1.0/README.md', 'changed'), /Published file/],
  ['legacy removal', f => f.delete('4/legacy'), /Published file/],
  ['legacy addition', f => f.set('4/extra', 'oops'), /Unexpected/],
  ['manifest version', f => f.set('5.2.0/bundle-manifest.json', '{}'), /Manifest version/],
  ['invalid JSON', f => f.set('releases.json', '{'), /Cannot read JSON/],
  ['duplicate version', f => addRelease(tree(f), '5.2.0'), /Duplicate/],
  ['wrong minimum', f => f.set('releases.json', f.get('releases.json').replace('1.7.1', '2.0.0')), /Expected 2.0.0/],
  ['removed entry', f => {
    const data = JSON.parse(f.get('releases.json'));
    data.releases.shift();
    f.set('releases.json', JSON.stringify(data));
  }, /Published entry/]
]) {
  test(name, () => {
    const next = candidate();
    change(next.files);
    assert.throws(() => validate(base, next), reason);
  });
}
