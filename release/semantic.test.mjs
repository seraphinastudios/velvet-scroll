import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('release tools install neither the npm CLI nor the semantic-release wrapper', () => {
  // Either would bring back npm's bundled dependencies; see release/semantic.mjs.
  const { packages } = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
  const unwanted = Object.keys(packages).filter((path) => /(^|\/)node_modules\/(npm|semantic-release)$/.test(path));
  assert.deepEqual(unwanted, [], 'Regenerate package-lock.json with the legacy-peer-deps setting in .npmrc');
});
