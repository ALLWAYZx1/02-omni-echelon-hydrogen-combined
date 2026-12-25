import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {Writable} from 'node:stream';
import {streamStaticAsset} from '../app/lib/stream-static-asset.server.mjs';

test('streams a static asset and finishes the response', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'oes-static-asset-'));
  try {
    const filePath = join(directory, 'asset.bin');
    const payload = Buffer.alloc(4096, 0x61);
    await writeFile(filePath, payload);
    const chunks = [];
    const response = new Writable({
      write(chunk, encoding, callback) {
        chunks.push(Buffer.from(chunk));
        callback();
      },
    });

    await streamStaticAsset(filePath, response);

    assert.equal(response.writableFinished, true);
    assert.deepEqual(Buffer.concat(chunks), payload);
  } finally {
    await rm(directory, {recursive: true, force: true});
  }
});

test('contains a destination error and tears down the asset stream', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'oes-static-abort-'));
  try {
    const filePath = join(directory, 'large-asset.bin');
    await writeFile(filePath, Buffer.alloc(1024 * 1024, 0x61));
    const response = new Writable({
      write(chunk, encoding, callback) {
        callback(new Error('client disconnected'));
      },
    });

    await streamStaticAsset(filePath, response);

    assert.equal(response.destroyed, true);
  } finally {
    await rm(directory, {recursive: true, force: true});
  }
});
