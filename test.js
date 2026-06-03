import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';

import asyncFileReader, { asyncFileReader as namedAsyncFileReader } from './index.js';

const originalFileReader = globalThis.FileReader;

afterEach(() => {
  if (originalFileReader === undefined) {
    delete globalThis.FileReader;
  } else {
    globalThis.FileReader = originalFileReader;
  }
});

test('reads Blob text in Node and modern browsers', async () => {
  const file = new Blob(['hello from a blob'], { type: 'text/plain' });

  await assert.doesNotReject(async () => {
    assert.equal(await asyncFileReader(file), 'hello from a blob');
  });
});

test('exposes a named export', async () => {
  const file = new Blob(['named export'], { type: 'text/plain' });

  assert.equal(await namedAsyncFileReader(file), 'named export');
});

test('falls back to FileReader when text() is unavailable', async () => {
  class MockFileReader {
    readAsText(file) {
      this.result = file.contents;
      this.onload();
    }
  }

  globalThis.FileReader = MockFileReader;

  assert.equal(await asyncFileReader({ contents: 'legacy browser path' }), 'legacy browser path');
});

test('rejects FileReader errors', async () => {
  class MockFileReader {
    constructor() {
      this.error = new Error('read failed');
      this.aborted = false;
    }

    abort() {
      this.aborted = true;
    }

    readAsText() {
      this.onerror();
    }
  }

  globalThis.FileReader = MockFileReader;

  await assert.rejects(asyncFileReader({ contents: 'bad file' }), /read failed/);
});

test('throws for invalid input', () => {
  assert.throws(() => asyncFileReader(null), /Expected a Blob or File/);
});
